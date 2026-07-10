package com.example.taskmanager.entity;

import com.example.taskmanager.enums.ApprovalStatus;
import com.example.taskmanager.enums.Priority;
import com.example.taskmanager.enums.RequestType;
import com.example.taskmanager.enums.Status;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "change_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChangeRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RequestType requestType;

    @ManyToOne
    @JoinColumn(name = "task_id")
    private Task task;

    @ManyToOne
    @JoinColumn(name = "requested_by", nullable = false)
    private User requestedBy;

    @ManyToOne
    @JoinColumn(name = "requested_assignee")
    private User requestedAssignee;

    private String title;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    @Enumerated(EnumType.STRING)
    private Status requestedStatus;

    @Enumerated(EnumType.STRING)
    private Status previousStatus;

    @ManyToOne
    @JoinColumn(name = "previous_assignee")
    private User previousAssignee;

    private LocalDate dueDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApprovalStatus approvalStatus;

    @ManyToOne
    @JoinColumn(name = "approved_by")
    private User approvedBy;

    private LocalDateTime createdAt;

    private LocalDateTime approvedAt;

    @Column(length = 500)
    private String remarks;
}