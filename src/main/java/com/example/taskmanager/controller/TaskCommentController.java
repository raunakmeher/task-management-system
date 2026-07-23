package com.example.taskmanager.controller;

import com.example.taskmanager.dto.AddCommentRequest;
import com.example.taskmanager.dto.CommentResponse;
import com.example.taskmanager.service.TaskCommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
public class TaskCommentController {

    private final TaskCommentService taskCommentService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CommentResponse> addComment(
            @RequestParam Long taskId,
            @RequestParam String comment,
            @RequestPart(value = "file", required = false) MultipartFile file)
            throws IOException {

        return ResponseEntity.ok(
                taskCommentService.addComment(taskId, comment, file)
        );
    }

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<CommentResponse>> getComments(
            @PathVariable Long taskId) {

        return ResponseEntity.ok(taskCommentService.getComments(taskId));
    }
}