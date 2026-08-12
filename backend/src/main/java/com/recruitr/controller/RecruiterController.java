package com.recruitr.controller;

import com.recruitr.dto.ApplicationResponse;
import com.recruitr.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class RecruiterController {

    private final ApplicationService applicationService;

    // Recruiter - view applicants for a specific job
    @GetMapping("/api/jobs/{jobId}/applications")
    public ResponseEntity<List<ApplicationResponse>> getApplicants(
            @PathVariable Long jobId,
            Authentication authentication) {
        return ResponseEntity.ok(applicationService.getApplicationsForJob(jobId, authentication.getName()));
    }
}
