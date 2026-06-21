package com.vehiclerental.dto.request;

import lombok.Data;

@Data
public class PaymentRequest {
    private String paymentMethod;
    private String cardLastFour;
    private String upiId;
    private String bankName;
}
