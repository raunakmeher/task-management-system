package com.example.taskmanager.controller;

import com.example.taskmanager.dto.AddCommentRequest;
import com.example.taskmanager.dto.CommentResponse;
import com.example.taskmanager.service.TaskCommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
public class TaskCommentController {

    private final TaskCommentService taskCommentService;

    @PostMapping
    public ResponseEntity<CommentResponse> addComment(
            @RequestBody AddCommentRequest request) {

        return ResponseEntity.ok(taskCommentService.addComment(request));
    }

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<CommentResponse>> getComments(
            @PathVariable Long taskId) {

        return ResponseEntity.ok(taskCommentService.getComments(taskId));
    }
}