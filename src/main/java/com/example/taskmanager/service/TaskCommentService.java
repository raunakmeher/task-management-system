package com.example.taskmanager.service;

import com.example.taskmanager.dto.AddCommentRequest;
import com.example.taskmanager.dto.CommentResponse;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskComment;
import com.example.taskmanager.entity.User;
import com.example.taskmanager.repository.TaskCommentRepository;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.UserRepository;
import com.example.taskmanager.security.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.example.taskmanager.enums.HistoryAction;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskCommentService {
    private final FileStorageService fileStorageService;
    private final TaskCommentRepository taskCommentRepository;
    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final TaskHistoryService taskHistoryService;
    public CommentResponse addComment(Long taskId,
                                      String commentText,
                                      MultipartFile file) throws IOException {
        String attachmentName = null;
        String attachmentUrl = null;
        String attachmentType = null;
        if (file != null && !file.isEmpty()) {

            attachmentName = file.getOriginalFilename();

            attachmentType = file.getContentType();

            attachmentUrl = fileStorageService.storeFile(file);

        }
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        String email = SecurityUtil.getLoggedInEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TaskComment comment = TaskComment.builder()
                .comment(commentText)
                .task(task)
                .user(user)
                .createdAt(LocalDateTime.now())
                .attachmentName(attachmentName)
                .attachmentType(attachmentType)
                .attachmentUrl(attachmentUrl)
                .build();

        TaskComment saved = taskCommentRepository.save(comment);
        taskHistoryService.log(
                task.getId(),
                HistoryAction.COMMENT_ADDED,
                "Added a comment"
        );
        if (file != null && !file.isEmpty()) {

            taskHistoryService.log(
                    task.getId(),
                    HistoryAction.FILE_ATTACHED,
                    "Attached file '" + file.getOriginalFilename() + "'"
            );

        }
        return mapToResponse(saved);
    }

    public List<CommentResponse> getComments(Long taskId) {

        return taskCommentRepository
                .findByTaskIdOrderByCreatedAtAsc(taskId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private CommentResponse mapToResponse(TaskComment comment) {

        return CommentResponse.builder()
                .id(comment.getId())
                .comment(comment.getComment())
                .userName(comment.getUser().getName())
                .createdAt(comment.getCreatedAt())
                .attachmentName(comment.getAttachmentName())
                .attachmentUrl(comment.getAttachmentUrl())
                .attachmentType(comment.getAttachmentType())
                .build();
    }
}