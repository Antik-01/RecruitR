package com.recruitr.controller;

import com.recruitr.dto.*;
import com.recruitr.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    // Candidate - apply for a job
    @PostMapping
    public ResponseEntity<ApplicationResponse> apply(@RequestParam Long jobId,
                                                      Authentication authentication) {
        return ResponseEntity.ok(applicationService.applyForJob(jobId, authentication.getName()));
    }

    // Candidate - view my applications
    @GetMapping("/my")
    public ResponseEntity<List<ApplicationResponse>> getMyApplications(Authentication authentication) {
        return ResponseEntity.ok(applicationService.getMyApplications(authentication.getName()));
    }

    // Candidate - withdraw application
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> withdrawApplication(@PathVariable Long id,
                                                      Authentication authentication) {
        applicationService.withdrawApplication(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    // Recruiter - update application status
    @PutMapping("/{id}/status")
    public ResponseEntity<ApplicationResponse> updateStatus(@PathVariable Long id,
                                                             @Valid @RequestBody StatusUpdateRequest request,
                                                             Authentication authentication) {
        return ResponseEntity.ok(applicationService.updateApplicationStatus(id, request.getStatus(), authentication.getName()));
    }
}
