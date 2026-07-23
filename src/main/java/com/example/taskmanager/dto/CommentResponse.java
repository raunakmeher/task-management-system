package com.example.taskmanager.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CommentResponse {

    private Long id;

    private String comment;

    private String userName;

    private LocalDateTime createdAt;

    private String attachmentName;

    private String attachmentUrl;

    private String attachmentType;

}