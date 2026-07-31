package com.example.taskmanager.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class TaskHistoryResponse {

    private Long id;

    private String action;

    private String description;

    private String userName;

    private LocalDateTime createdAt;
}