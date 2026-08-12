package com.recruitr.service;

import com.recruitr.dto.*;
import com.recruitr.entity.Job;
import com.recruitr.entity.User;
import com.recruitr.entity.RecruiterProfile;
import com.recruitr.entity.enums.JobType;
import com.recruitr.exception.*;
import com.recruitr.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    public List<JobResponse> getAllJobs() {
        return jobRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public JobResponse getJobById(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", id));
        return mapToResponse(job);
    }

    public List<JobResponse> searchJobs(String title, String location) {
        List<Job> jobs;

        if (title != null && !title.isBlank() && location != null && !location.isBlank()) {
            jobs = jobRepository.findByTitleContainingIgnoreCaseAndLocationContainingIgnoreCase(title, location);
        } else if (title != null && !title.isBlank()) {
            jobs = jobRepository.findByTitleContainingIgnoreCase(title);
        } else if (location != null && !location.isBlank()) {
            jobs = jobRepository.findByLocationContainingIgnoreCase(location);
        } else {
            jobs = jobRepository.findAll();
        }

        return jobs.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<JobResponse> getJobsByRecruiter(String email) {
        User recruiter = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return jobRepository.findByRecruiterId(recruiter.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public JobResponse createJob(JobRequest request, String email) {
        User recruiter = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        JobType jobType;
        try {
            jobType = JobType.valueOf(request.getJobType().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ValidationException("Invalid job type");
        }

        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .salary(request.getSalary())
                .experience(request.getExperience())
                .jobType(jobType)
                .recruiter(recruiter)
                .build();

        job = jobRepository.save(job);
        return mapToResponse(job);
    }

    @Transactional
    public JobResponse updateJob(Long id, JobRequest request, String email) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", id));

        if (!job.getRecruiter().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only edit your own jobs");
        }

        JobType jobType;
        try {
            jobType = JobType.valueOf(request.getJobType().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ValidationException("Invalid job type");
        }

        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setExperience(request.getExperience());
        job.setJobType(jobType);

        job = jobRepository.save(job);
        return mapToResponse(job);
    }

    @Transactional
    public void deleteJob(Long id, String email) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", id));

        if (!job.getRecruiter().getEmail().equals(email)) {
            throw new UnauthorizedException("You can only delete your own jobs");
        }

        jobRepository.delete(job);
    }

    @Transactional
    public void deleteJobAdmin(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", id));
        jobRepository.delete(job);
    }

    private JobResponse mapToResponse(Job job) {
        String companyName = "";
        RecruiterProfile profile = recruiterProfileRepository.findByUserId(job.getRecruiter().getId()).orElse(null);
        if (profile != null) {
            companyName = profile.getCompanyName();
        }

        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .location(job.getLocation())
                .salary(job.getSalary())
                .experience(job.getExperience())
                .jobType(job.getJobType().name())
                .recruiterName(job.getRecruiter().getFullName())
                .companyName(companyName)
                .recruiterId(job.getRecruiter().getId())
                .applicationCount(job.getApplications() != null ? job.getApplications().size() : 0)
                .build();
    }
}
