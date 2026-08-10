package com.sam.screenify_backend.service;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class NlpService {

    private final RestTemplate restTemplate;

    public NlpService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public String predictCategory(String resumeText) {

        String url = "https://screenify-nlp.onrender.com/predict";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, String> requestBody = Map.of(
                "resume_text", resumeText
        );

        HttpEntity<Map<String, String>> request =
                new HttpEntity<>(requestBody, headers);

        Map response = restTemplate.postForObject(
                url,
                request,
                Map.class
        );

        if (response == null || !response.containsKey("category")) {
            return "Unknown";
        }

        return response.get("category").toString();
    }
}