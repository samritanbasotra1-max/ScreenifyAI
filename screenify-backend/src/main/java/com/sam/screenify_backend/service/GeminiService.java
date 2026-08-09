package com.sam.screenify_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Autowired
    private RestTemplate restTemplate;

    public String analyzeResume(String resumeText, String jobDescription) {

        System.out.println("========== RESUME TEXT ==========");
        System.out.println(resumeText);

        System.out.println("========== JOB DESCRIPTION ==========");
        System.out.println(jobDescription);

        String url =
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="
                        + apiKey;

        String prompt = """
                You are an advanced ATS Resume Analyzer.

                Analyze the candidate's resume against the provided job description.

                Return ONLY the following format:

                # ATS Score

                Give an overall score out of 100.

                # Score Breakdown

                Skill Match: X/40
                Keyword Match: X/25
                Experience: X/15
                Education: X/10
                Resume Quality: X/10

                # Strengths

                - Bullet points

                # Weaknesses

                - Bullet points

                # Matched Skills

                - List skills that appear in both the resume and job description.

                # Missing Skills

                - List important skills from the job description that are missing from the resume.

                # Suggestions

                - Give practical suggestions to improve the resume for this specific job.

                # Interview Questions

                Generate 5 interview questions based on the candidate's resume
                and the job description.

                IMPORTANT:
                - Do not invent skills that are not present.
                - Base the comparison only on the resume and job description.
                - Make the ATS score consistent with the score breakdown.
                - Return ONLY the requested sections.

                ==============================
                RESUME
                ==============================

                """ + resumeText + """

                ==============================
                JOB DESCRIPTION
                ==============================

                """ + jobDescription;

        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of(
                                "parts",
                                List.of(
                                        Map.of("text", prompt)
                                )
                        )
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity =
                new HttpEntity<>(body, headers);

        ResponseEntity<Map> response =
                restTemplate.exchange(
                        url,
                        HttpMethod.POST,
                        entity,
                        Map.class
                );

        Map<String, Object> responseBody =
                response.getBody();

        if (responseBody == null) {
            return "No response received from Gemini.";
        }

        List<Map<String, Object>> candidates =
                (List<Map<String, Object>>) responseBody.get("candidates");

        if (candidates == null || candidates.isEmpty()) {
            return "No candidates found in Gemini response.";
        }

        Map<String, Object> content =
                (Map<String, Object>) candidates
                        .get(0)
                        .get("content");

        List<Map<String, Object>> parts =
                (List<Map<String, Object>>) content
                        .get("parts");

        if (parts == null || parts.isEmpty()) {
            return "No text returned by Gemini.";
        }

        return (String) parts.get(0).get("text");
    }
}