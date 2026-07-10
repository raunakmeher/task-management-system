package com.example.taskmanager.dto.changerequest;

import com.example.taskmanager.enums.ApprovalStatus;
import com.example.taskmanager.enums.Priority;
import com.example.taskmanager.enums.RequestType;
import com.example.taskmanager.enums.Status;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChangeRequestResponse {

    private Long id;
    private RequestType requestType;
    private ApprovalStatus approvalStatus;
    private String requestedByName;
    private String requestedByEmail;
    private Long taskId;
    private String taskTitle;
    private String taskDescription;
    private Priority taskPriority;
    private Status taskStatus;
    private LocalDate taskDueDate;
    private String currentAssigneeName;
    private String requestedAssigneeName;
    private Status requestedStatus;
    private Status previousStatus;
    private String title;
    private String description;
    private Priority priority;
    private LocalDate dueDate;
    private LocalDateTime createdAt;
    private String remarks;
    private String approvedByName;
    private LocalDateTime approvedAt;
}
