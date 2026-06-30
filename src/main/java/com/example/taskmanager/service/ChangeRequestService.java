package com.example.taskmanager.service;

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
@Service
@RequiredArgsConstructor
public class ChangeRequestService {

    private final ChangeRequestRepository changeRequestRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;
    public String createTaskRequest(CreateTaskRequestDto request) {

        User requestedBy = userRepository.findById(request.getRequestedById())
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
    public String approveCreateTask(Long requestId, Long adminId) {

        ChangeRequest request = changeRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (request.getApprovalStatus() != ApprovalStatus.PENDING) {
            throw new RuntimeException("Request already processed");
        }

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .status(Status.PENDING)
                .dueDate(request.getDueDate())
                .createdAt(LocalDateTime.now())
                .build();

        taskRepository.save(task);

        request.setApprovalStatus(ApprovalStatus.APPROVED);
        request.setApprovedBy(admin);
        request.setApprovedAt(LocalDateTime.now());

        changeRequestRepository.save(request);

        return "Request approved successfully.";

    }

}