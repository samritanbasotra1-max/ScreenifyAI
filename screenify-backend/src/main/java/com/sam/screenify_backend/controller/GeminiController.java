package com.sam.screenify_backend.controller;

import com.sam.screenify_backend.service.GeminiService;
import com.sam.screenify_backend.service.PdfService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class GeminiController {

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private PdfService pdfService;

    @PostMapping("/analyze")
    public String analyze(
            @RequestParam("file") MultipartFile file,
            @RequestParam("jobDescription") String jobDescription
    ) throws Exception {

        // Extract text from PDF
        String resumeText = pdfService.extractText(file);

        System.out.println("========== RESUME TEXT ==========");
        System.out.println(resumeText);

        System.out.println("========== JOB DESCRIPTION ==========");
        System.out.println(jobDescription);

        // Send both resume and job description to Gemini
        return geminiService.analyzeResume(
                resumeText,
                jobDescription
        );
    }
}