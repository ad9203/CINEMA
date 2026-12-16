
package com.cinema.backend.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class EmailService {

    private final RestClient restClient;

    @Value("${BREVO_API_KEY}")
    private String brevoApiKey;

    @Value("${app.mail.from}")
    private String senderEmail;

    public EmailService() {
        this.restClient = RestClient.create();
    }

    public void sendEmail(String recipient, String subject, String body) {

        Map<String, Object> requestBody = Map.of(
            "sender", Map.of(
                "name", "CINEMA",
                "email", senderEmail
            ),
            "to", List.of(
                Map.of("email", recipient)
            ),
            "subject", subject,
            "textContent", body
        );

        restClient.post()
            .uri("https://api.brevo.com/v3/smtp/email")
            .header("api-key", brevoApiKey)
            .contentType(MediaType.APPLICATION_JSON)
            .body(requestBody)
            .retrieve()
            .toBodilessEntity();
    }
}
