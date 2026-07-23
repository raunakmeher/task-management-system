package com.example.taskmanager.config;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class FileStorageConfig {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @PostConstruct
    public void init() throws IOException {

        Path path = Paths.get(uploadDir);

        System.out.println("=== FileStorageConfig Loaded ===");
        System.out.println("Upload directory: " + uploadDir);
        System.out.println("Absolute path: " + path.toAbsolutePath());

        if (!Files.exists(path)) {
            Files.createDirectories(path);
            System.out.println("Created uploads folder");
        } else {
            System.out.println("Uploads folder already exists");
        }
    }
}