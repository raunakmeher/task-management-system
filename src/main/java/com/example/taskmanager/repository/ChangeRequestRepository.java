package com.example.taskmanager.repository;

import com.example.taskmanager.entity.ChangeRequest;
import com.example.taskmanager.enums.ApprovalStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChangeRequestRepository extends JpaRepository<ChangeRequest, Long> {

    List<ChangeRequest> findByApprovalStatus(ApprovalStatus approvalStatus);

    List<ChangeRequest> findByRequestedById(Long userId);

}