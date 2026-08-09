package com.sam.screenify_backend.controller;

import com.sam.screenify_backend.model.Candidate;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CandidateController {

    @GetMapping("/candidate")
    public Candidate getCandidate() {

        String[] matchedSkills = {
                "Java",
                "Spring Boot",
                "SQL",
                "REST API"
        };

        String[] missingSkills = {
                "Docker",
                "Kubernetes",
                "AWS"
        };

        Candidate candidate = new Candidate(
                "Rahul Sharma",
                91,
                matchedSkills,
                missingSkills
        );

        return candidate;
    }
}