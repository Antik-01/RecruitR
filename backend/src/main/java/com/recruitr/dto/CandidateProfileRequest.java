package com.recruitr.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateProfileRequest {

    private String phone;
    private String address;
    private String skills;
    private String education;
    private String experience;
}
