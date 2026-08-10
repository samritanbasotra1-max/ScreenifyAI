package com.sam.screenify_backend.controller;

import com.sam.screenify_backend.service.NlpService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/nlp")
public class NlpController {

    private final NlpService nlpService;

    public NlpController(NlpService nlpService) {
        this.nlpService = nlpService;
    }

    @PostMapping("/predict")
    public Map<String, String> predictCategory(
            @RequestBody Map<String, String> request) {

        String resumeText = request.get("resume_text");

        String category = nlpService.predictCategory(resumeText);

        return Map.of(
                "category", category
        );
    }
}