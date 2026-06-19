package com.example.taskmanager.controller;
import jakarta.validation.Valid;
import com.example.taskmanager.dto.TaskRequest;
import com.example.taskmanager.dto.TaskResponse;
import com.example.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.taskmanager.enums.Status;
import com.example.taskmanager.dto.DashboardResponse;
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public TaskResponse createTask(@Valid @RequestBody TaskRequest request) {
        return taskService.createTask(request);
    }
    @GetMapping
    public List<TaskResponse> getAllTasks() {
        return taskService.getAllTasks();
    }
    @GetMapping("/{id}")
    public TaskResponse getTaskById(@PathVariable Long id) {
        return taskService.getTaskById(id);
    }
    @GetMapping("/user/{userId}")
    public List<TaskResponse> getTasksByUser(@PathVariable Long userId) {
        return taskService.getTasksByUser(userId);
    }
    @PutMapping("/{taskId}/assign/{userId}")
    public TaskResponse assignTask(
            @PathVariable Long taskId,
            @PathVariable Long userId) {

        return taskService.assignTask(taskId, userId);
    }
    @PutMapping("/{taskId}/status")
    public TaskResponse updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam Status status) {

        return taskService.updateTaskStatus(taskId, status);
    }
    @GetMapping("/dashboard")
    public DashboardResponse getDashboardStats() {
        return taskService.getDashboardStats();
    }
}