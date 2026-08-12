package com.recruitr.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateProfileResponse {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String address;
    private String skills;
    private String education;
    private String experience;
    private String resumePath;
}
