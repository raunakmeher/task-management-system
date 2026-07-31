package com.example.taskmanager.service;

import com.example.taskmanager.dto.changerequest.ChangeRequestResponse;
import com.example.taskmanager.dto.changerequest.CreateTaskRequestDto;
import com.example.taskmanager.entity.ChangeRequest;
import com.example.taskmanager.entity.User;
import com.example.taskmanager.enums.ApprovalStatus;
import com.example.taskmanager.enums.RequestType;
import com.example.taskmanager.repository.ChangeRequestRepository;
import com.example.taskmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.enums.Status;
import java.time.LocalDateTime;
import java.time.LocalDateTime;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.security.SecurityUtil;
import com.example.taskmanager.dto.changerequest.AssignTaskRequestDto;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.dto.changerequest.UpdateStatusRequestDto;
import java.util.Comparator;
import com.example.taskmanager.enums.HistoryAction;
import java.util.List;
@Service
@RequiredArgsConstructor
public class ChangeRequestService {
    private final TaskHistoryService taskHistoryService;
    private final ChangeRequestRepository changeRequestRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;
    public String createTaskRequest(CreateTaskRequestDto request) {

        String email = SecurityUtil.getLoggedInEmail();

        User requestedBy = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ChangeRequest changeRequest = ChangeRequest.builder()
                .requestType(RequestType.CREATE_TASK)
                .requestedBy(requestedBy)
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .dueDate(request.getDueDate())
                .approvalStatus(ApprovalStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        changeRequestRepository.save(changeRequest);

        return "Task request submitted successfully. Waiting for admin approval.";
    }
    public String assignTaskRequest(AssignTaskRequestDto request) {

        String email = SecurityUtil.getLoggedInEmail();

        User requestedBy = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        User assignee = userRepository.findById(request.getAssigneeId())
                .orElseThrow(() -> new RuntimeException("Assignee not found"));

        Task task = taskRepository.findById(request.getTaskId())
                .orElseThrow(() -> new RuntimeException("Task not found"));

        ChangeRequest changeRequest = ChangeRequest.builder()
                .requestType(RequestType.ASSIGN_TASK)
                .task(task)
                .requestedBy(requestedBy)
                .requestedAssignee(assignee)
                .previousAssignee(task.getAssignedTo())
                .approvalStatus(ApprovalStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        changeRequestRepository.save(changeRequest);

        return "Assignment request submitted successfully.";
    }
    public String approveRequest(Long requestId) {

        ChangeRequest request = changeRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (request.getApprovalStatus() != ApprovalStatus.PENDING) {
            throw new RuntimeException("Request already processed");
        }

        String email = SecurityUtil.getLoggedInEmail();

        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!admin.getRole().equalsIgnoreCase("ADMIN")) {
            throw new RuntimeException("Only admins can approve requests.");
        }

        switch (request.getRequestType()) {

            case CREATE_TASK -> createTask(request);

            case ASSIGN_TASK -> assignTask(request);

            case UPDATE_STATUS -> updateTaskStatus(request);

            default -> throw new RuntimeException("Unsupported request type");

        }

        request.setApprovalStatus(ApprovalStatus.APPROVED);
        request.setApprovedBy(admin);
        request.setApprovedAt(LocalDateTime.now());

        changeRequestRepository.save(request);
        if (request.getTask() != null) {

            taskHistoryService.log(
                    request.getTask().getId(),
                    HistoryAction.REQUEST_APPROVED,
                    request.getRequestType() + " request approved"
            );

        }
        return "Request approved successfully.";
    }
    private void createTask(ChangeRequest request) {

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .status(Status.PENDING)
                .dueDate(request.getDueDate())
                .createdAt(LocalDateTime.now())
                .build();

        Task savedTask = taskRepository.save(task);

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.TASK_CREATED,
                "Task '" + savedTask.getTitle() + "' was created."
        );

    }
    private void assignTask(ChangeRequest request) {

        Task task = request.getTask();

        task.setAssignedTo(request.getRequestedAssignee());

        Task savedTask = taskRepository.save(task);

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.TASK_ASSIGNED,
                "Task assigned to " + request.getRequestedAssignee().getName()
        );

    }
    private void updateTaskStatus(ChangeRequest request) {

        Task task = request.getTask();

        Status oldStatus = task.getStatus();

        task.setStatus(request.getRequestedStatus());

        Task savedTask = taskRepository.save(task);

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.STATUS_UPDATED,
                "Status changed from " + oldStatus + " to " + request.getRequestedStatus()
        );

    }
    public String updateStatusRequest(UpdateStatusRequestDto request) {

        String email = SecurityUtil.getLoggedInEmail();

        User requestedBy = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task = taskRepository.findById(request.getTaskId())
                .orElseThrow(() -> new RuntimeException("Task not found"));

        ChangeRequest changeRequest = ChangeRequest.builder()
                .requestType(RequestType.UPDATE_STATUS)
                .task(task)
                .requestedBy(requestedBy)
                .requestedStatus(request.getStatus())
                .previousStatus(task.getStatus())
                .approvalStatus(ApprovalStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        changeRequestRepository.save(changeRequest);

        return "Status update request submitted successfully.";

    }
    public String rejectRequest(Long requestId, String remarks) {

        String email = SecurityUtil.getLoggedInEmail();

        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!admin.getRole().equalsIgnoreCase("ADMIN")) {
            throw new RuntimeException("Only admins can reject requests.");
        }

        ChangeRequest request = changeRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (request.getApprovalStatus() != ApprovalStatus.PENDING) {
            throw new RuntimeException("Request already processed.");
        }

        request.setApprovalStatus(ApprovalStatus.REJECTED);
        request.setApprovedBy(admin);
        request.setApprovedAt(LocalDateTime.now());
        request.setRemarks(remarks);

        changeRequestRepository.save(request);
        if (request.getTask() != null) {

            taskHistoryService.log(
                    request.getTask().getId(),
                    HistoryAction.REQUEST_REJECTED,
                    request.getRequestType() + " request rejected. Reason: " + remarks
            );

        }
        return "Request rejected successfully.";

    }

    public List<ChangeRequestResponse> getPendingRequests() {

        String email = SecurityUtil.getLoggedInEmail();

        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!admin.getRole().equalsIgnoreCase("ADMIN")) {
            throw new RuntimeException("Only admins can view pending requests.");
        }

        return changeRequestRepository.findByApprovalStatus(ApprovalStatus.PENDING)
                .stream()
                .sorted(Comparator.comparing(ChangeRequest::getCreatedAt).reversed())
                .map(this::mapToResponse)
                .toList();
    }

    public List<ChangeRequestResponse> getMyRequests() {

        String email = SecurityUtil.getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return changeRequestRepository.findByRequestedById(user.getId())
                .stream()
                .sorted(Comparator.comparing(ChangeRequest::getCreatedAt).reversed())
                .map(this::mapToResponse)
                .toList();
    }

    private ChangeRequestResponse mapToResponse(ChangeRequest request) {
        Task task = request.getTask();
        String currentAssigneeName = null;
        if (request.getPreviousAssignee() != null) {
            currentAssigneeName = request.getPreviousAssignee().getName();
        } else if (task != null && task.getAssignedTo() != null) {
            currentAssigneeName = task.getAssignedTo().getName();
        }

        return ChangeRequestResponse.builder()
                .id(request.getId())
                .requestType(request.getRequestType())
                .approvalStatus(request.getApprovalStatus())
                .requestedByName(request.getRequestedBy().getName())
                .requestedByEmail(request.getRequestedBy().getEmail())
                .taskId(task != null ? task.getId() : null)
                .taskTitle(task != null ? task.getTitle() : null)
                .taskDescription(task != null ? task.getDescription() : null)
                .taskPriority(task != null ? task.getPriority() : null)
                .taskStatus(task != null ? task.getStatus() : null)
                .taskDueDate(task != null ? task.getDueDate() : null)
                .currentAssigneeName(currentAssigneeName)
                .requestedAssigneeName(
                        request.getRequestedAssignee() != null
                                ? request.getRequestedAssignee().getName()
                                : null)
                .requestedStatus(request.getRequestedStatus())
                .previousStatus(request.getPreviousStatus())
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .dueDate(request.getDueDate())
                .createdAt(request.getCreatedAt())
                .remarks(request.getRemarks())
                .approvedByName(request.getApprovedBy() != null ? request.getApprovedBy().getName() : null)
                .approvedAt(request.getApprovedAt())
                .build();
    }

}