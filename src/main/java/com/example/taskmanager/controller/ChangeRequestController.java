package com.example.taskmanager.controller;

import com.example.taskmanager.dto.changerequest.CreateTaskRequestDto;
import com.example.taskmanager.service.ChangeRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/change-requests")
@RequiredArgsConstructor
public class ChangeRequestController {

    private final ChangeRequestService changeRequestService;

    @PostMapping("/task")
    public String createTaskRequest(
            @Valid @RequestBody CreateTaskRequestDto request) {

        return changeRequestService.createTaskRequest(request);

    }
    @PutMapping("/{requestId}/approve")
    public String approveRequest(
            @PathVariable Long requestId,
            @RequestParam Long adminId) {

        return changeRequestService.approveCreateTask(requestId, adminId);

    }

}