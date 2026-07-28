package com.example.taskmanager.service;

import com.example.taskmanager.dto.TaskHistoryResponse;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskHistory;
import com.example.taskmanager.entity.User;
import com.example.taskmanager.repository.TaskHistoryRepository;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.UserRepository;
import com.example.taskmanager.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.taskmanager.enums.HistoryAction;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskHistoryService {

    private final TaskHistoryRepository taskHistoryRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    public void log(Long taskId,
                    HistoryAction action,
                    String description) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        String email = SecurityUtil.getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TaskHistory history = TaskHistory.builder()
                .task(task)
                .user(user)
                .action(action.name())
                .description(description)
                .createdAt(LocalDateTime.now())
                .build();

        taskHistoryRepository.save(history);
    }

    public List<TaskHistoryResponse> getHistory(Long taskId) {

        return taskHistoryRepository
                .findByTaskIdOrderByCreatedAtDesc(taskId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private TaskHistoryResponse mapToResponse(TaskHistory history) {

        return TaskHistoryResponse.builder()
                .id(history.getId())
                .action(history.getAction())
                .description(history.getDescription())
                .userName(history.getUser().getName())
                .createdAt(history.getCreatedAt())
                .build();
    }
}