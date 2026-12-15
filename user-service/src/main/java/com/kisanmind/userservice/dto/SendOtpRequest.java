package com.kisanmind.userservice.dto;

import jakarta.validation.constraints.NotBlank;

public class SendOtpRequest {
    @NotBlank
    private String mobile;
    private String purpose;

    public SendOtpRequest() {}

    public SendOtpRequest(String mobile, String purpose) {
        this.mobile = mobile;
        this.purpose = purpose;
    }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getPurpose() { return purpose; }
    public void setPurpose(String purpose) { this.purpose = purpose; }
}
