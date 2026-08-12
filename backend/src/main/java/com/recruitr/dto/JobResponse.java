package com.recruitr.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobResponse {

    private Long id;
    private String title;
    private String description;
    private String location;
    private Double salary;
    private String experience;
    private String jobType;
    private String recruiterName;
    private String companyName;
    private Long recruiterId;
    private int applicationCount;
}
