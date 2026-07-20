package com.example.taskmanager.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddCommentRequest {

    private Long taskId;

    private String comment;

}