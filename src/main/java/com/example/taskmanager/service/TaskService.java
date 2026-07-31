package com.example.taskmanager.service;

import com.example.taskmanager.dto.DashboardResponse;
import com.example.taskmanager.dto.TaskRequest;
import com.example.taskmanager.dto.TaskResponse;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.User;
import com.example.taskmanager.enums.Status;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.taskmanager.enums.HistoryAction;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final TaskHistoryService taskHistoryService;
    public TaskResponse createTask(TaskRequest request) {

        User assignedUser = userRepository.findById(request.getAssignedUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .status(request.getStatus())
                .dueDate(request.getDueDate())
                .assignedTo(assignedUser)
                .build();

        Task savedTask = taskRepository.save(task);

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.TASK_CREATED,
                "Task '" + savedTask.getTitle() + "' created directly by admin"
        );

        return mapToResponse(savedTask);
    }

    public List<TaskResponse> getAllTasks() {

        return taskRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public TaskResponse getTaskById(Long id) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        return mapToResponse(task);
    }

    public List<TaskResponse> getTasksByUser(Long userId) {

        return taskRepository.findByAssignedToId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public TaskResponse assignTask(Long taskId, Long userId) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        User previousAssignee = task.getAssignedTo();

        task.setAssignedTo(user);

        Task savedTask = taskRepository.save(task);

        String previousName = previousAssignee != null
                ? previousAssignee.getName()
                : "Unassigned";

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.TASK_ASSIGNED,
                "Assignment changed from " + previousName +
                        " to " + user.getName()
        );

        return mapToResponse(savedTask);
    }

    public TaskResponse updateTaskStatus(Long taskId, Status status) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        Status oldStatus = task.getStatus();

        task.setStatus(status);

        Task savedTask = taskRepository.save(task);

        taskHistoryService.log(
                savedTask.getId(),
                HistoryAction.STATUS_UPDATED,
                "Status changed from " + oldStatus +
                        " to " + status
        );

        return mapToResponse(savedTask);
    }

    public DashboardResponse getDashboardStats() {

        long totalTasks = taskRepository.count();

        long pendingTasks = taskRepository.countByStatus(Status.PENDING);

        long inProgressTasks = taskRepository.countByStatus(Status.IN_PROGRESS);

        long completedTasks = taskRepository.countByStatus(Status.COMPLETED);

        double completionPercentage = totalTasks == 0
                ? 0
                : ((double) completedTasks / totalTasks) * 100;

        return DashboardResponse.builder()
                .totalTasks(totalTasks)
                .pendingTasks(pendingTasks)
                .inProgressTasks(inProgressTasks)
                .completedTasks(completedTasks)
                .completionPercentage(completionPercentage)
                .build();
    }

    private TaskResponse mapToResponse(Task task) {

        return TaskResponse.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .priority(task.getPriority())
                .status(task.getStatus())
                .dueDate(task.getDueDate())
                .createdAt(task.getCreatedAt())
                .assignedUserId(
                        task.getAssignedTo() != null
                                ? task.getAssignedTo().getId()
                                : null
                )
                .assignedUserName(
                        task.getAssignedTo() != null
                                ? task.getAssignedTo().getName()
                                : null
                )
                .build();
    }
}