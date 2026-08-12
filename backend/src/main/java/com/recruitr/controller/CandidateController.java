package com.recruitr.controller;

import com.recruitr.dto.*;
import com.recruitr.service.ApplicationService;
import com.recruitr.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/candidate")
@RequiredArgsConstructor
public class CandidateController {

    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<CandidateProfileResponse> getProfile(Authentication authentication) {
        return ResponseEntity.ok(userService.getCandidateProfile(authentication.getName()));
    }

    @PutMapping("/profile")
    public ResponseEntity<CandidateProfileResponse> updateProfile(
            Authentication authentication,
            @RequestBody CandidateProfileRequest request) {
        return ResponseEntity.ok(userService.updateCandidateProfile(authentication.getName(), request));
    }

    @PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CandidateProfileResponse> uploadResume(
            Authentication authentication,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(userService.uploadResume(authentication.getName(), file));
    }
}
