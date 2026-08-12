package com.recruitr.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationResponse {

    private Long id;
    private Long jobId;
    private String jobTitle;
    private String companyName;
    private String location;
    private String status;
    private LocalDateTime appliedDate;

    // For recruiter view
    private Long candidateId;
    private String candidateName;
    private String candidateEmail;
    private String resumePath;
}
