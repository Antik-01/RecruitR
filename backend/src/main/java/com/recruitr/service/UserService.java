package com.recruitr.service;

import com.recruitr.dto.*;
import com.recruitr.entity.*;
import com.recruitr.exception.ResourceNotFoundException;
import com.recruitr.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final FileStorageService fileStorageService;

    // ---- Admin Operations ----

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToUserResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        userRepository.delete(user);
    }

    // ---- Candidate Profile Operations ----

    public CandidateProfileResponse getCandidateProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        CandidateProfile profile = candidateProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("CandidateProfile", "userId", user.getId()));

        return mapToCandidateProfileResponse(user, profile);
    }

    @Transactional
    public CandidateProfileResponse updateCandidateProfile(String email, CandidateProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        CandidateProfile profile = candidateProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("CandidateProfile", "userId", user.getId()));

        if (request.getPhone() != null) profile.setPhone(request.getPhone());
        if (request.getAddress() != null) profile.setAddress(request.getAddress());
        if (request.getSkills() != null) profile.setSkills(request.getSkills());
        if (request.getEducation() != null) profile.setEducation(request.getEducation());
        if (request.getExperience() != null) profile.setExperience(request.getExperience());

        profile = candidateProfileRepository.save(profile);
        return mapToCandidateProfileResponse(user, profile);
    }

    @Transactional
    public CandidateProfileResponse uploadResume(String email, MultipartFile file) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        CandidateProfile profile = candidateProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("CandidateProfile", "userId", user.getId()));

        String filename = fileStorageService.storeFile(file);
        profile.setResumePath(filename);
        profile = candidateProfileRepository.save(profile);

        return mapToCandidateProfileResponse(user, profile);
    }

    // ---- Mappers ----

    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    private CandidateProfileResponse mapToCandidateProfileResponse(User user, CandidateProfile profile) {
        return CandidateProfileResponse.builder()
                .id(profile.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(profile.getPhone())
                .address(profile.getAddress())
                .skills(profile.getSkills())
                .education(profile.getEducation())
                .experience(profile.getExperience())
                .resumePath(profile.getResumePath())
                .build();
    }
}
