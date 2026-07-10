package com.example.taskmanager.controller;

import com.example.taskmanager.dto.changerequest.ChangeRequestResponse;
import com.example.taskmanager.dto.changerequest.CreateTaskRequestDto;
import com.example.taskmanager.service.ChangeRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.example.taskmanager.dto.changerequest.AssignTaskRequestDto;
import com.example.taskmanager.dto.changerequest.UpdateStatusRequestDto;
import com.example.taskmanager.dto.changerequest.RejectRequestDto;
import java.util.List;
@RestController
@RequestMapping("/api/change-requests")
@RequiredArgsConstructor
public class ChangeRequestController {

    private final ChangeRequestService changeRequestService;

    @GetMapping("/pending")
    public List<ChangeRequestResponse> getPendingRequests() {
        return changeRequestService.getPendingRequests();
    }

    @GetMapping("/my")
    public List<ChangeRequestResponse> getMyRequests() {
        return changeRequestService.getMyRequests();
    }

    @PostMapping("/task")
    public String createTaskRequest(
            @Valid @RequestBody CreateTaskRequestDto request) {

        return changeRequestService.createTaskRequest(request);

    }
    @PostMapping("/assign")
    public String assignTaskRequest(
            @Valid @RequestBody AssignTaskRequestDto request) {
        System.out.println("Assign endpoint hit");
        return changeRequestService.assignTaskRequest(request);

    }
    @PutMapping("/{requestId}/approve")
    public String approveRequest(@PathVariable Long requestId) {

        return changeRequestService.approveRequest(requestId);

    }
    @PostMapping("/status")
    public String updateStatusRequest(
            @Valid @RequestBody UpdateStatusRequestDto request){

        return changeRequestService.updateStatusRequest(request);

    }
    @PutMapping("/{requestId}/reject")
    public String rejectRequest(
            @PathVariable Long requestId,
            @RequestBody RejectRequestDto request) {

        return changeRequestService.rejectRequest(
                requestId,
                request.getRemarks());

    }

}