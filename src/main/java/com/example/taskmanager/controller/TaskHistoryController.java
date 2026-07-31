package com.example.taskmanager.controller;

import com.example.taskmanager.dto.TaskHistoryResponse;
import com.example.taskmanager.service.TaskHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
@RequiredArgsConstructor
public class TaskHistoryController {

    private final TaskHistoryService taskHistoryService;

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<TaskHistoryResponse>> getHistory(
            @PathVariable Long taskId) {

        return ResponseEntity.ok(taskHistoryService.getHistory(taskId));
    }
}