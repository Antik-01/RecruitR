package com.recruitr.service;

import com.recruitr.dto.ApplicationResponse;
import com.recruitr.entity.*;
import com.recruitr.entity.enums.ApplicationStatus;
import com.recruitr.exception.*;
import com.recruitr.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    @Transactional
    public ApplicationResponse applyForJob(Long jobId, String email) {
        User candidate = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        if (applicationRepository.existsByCandidateIdAndJobId(candidate.getId(), jobId)) {
            throw new ValidationException("You have already applied for this job");
        }

        Application application = Application.builder()
                .candidate(candidate)
                .job(job)
                .status(ApplicationStatus.APPLIED)
                .appliedDate(LocalDateTime.now())
                .build();

        application = applicationRepository.save(application);
        return mapToResponse(application);
    }

    public List<ApplicationResponse> getMyApplications(String email) {
        User candidate = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        return applicationRepository.findByCandidateId(candidate.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void withdrawApplication(Long applicationId, String email) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));

        if (!application.getCandidate().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only withdraw your own applications");
        }

        applicationRepository.delete(application);
    }

    public List<ApplicationResponse> getApplicationsForJob(Long jobId, String email) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        if (!job.getRecruiter().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only view applicants for your own jobs");
        }

        return applicationRepository.findByJobId(jobId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ApplicationResponse updateApplicationStatus(Long applicationId, String status, String email) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));

        // Verify the recruiter owns the job
        if (!application.getJob().getRecruiter().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only update status for your own job applications");
        }

        ApplicationStatus newStatus;
        try {
            newStatus = ApplicationStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ValidationException("Invalid status. Must be one of: APPLIED, UNDER_REVIEW, SHORTLISTED, REJECTED, HIRED");
        }

        application.setStatus(newStatus);
        application = applicationRepository.save(application);
        return mapToResponse(application);
    }

    private ApplicationResponse mapToResponse(Application application) {
        String companyName = "";
        RecruiterProfile recruiterProfile = recruiterProfileRepository
                .findByUserId(application.getJob().getRecruiter().getId()).orElse(null);
        if (recruiterProfile != null) {
            companyName = recruiterProfile.getCompanyName();
        }

        CandidateProfile candidateProfile = candidateProfileRepository
                .findByUserId(application.getCandidate().getId()).orElse(null);
        String resumePath = candidateProfile != null ? candidateProfile.getResumePath() : null;

        return ApplicationResponse.builder()
                .id(application.getId())
                .jobId(application.getJob().getId())
                .jobTitle(application.getJob().getTitle())
                .companyName(companyName)
                .location(application.getJob().getLocation())
                .status(application.getStatus().name())
                .appliedDate(application.getAppliedDate())
                .candidateId(application.getCandidate().getId())
                .candidateName(application.getCandidate().getFullName())
                .candidateEmail(application.getCandidate().getEmail())
                .resumePath(resumePath)
                .build();
    }
}
