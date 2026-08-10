package com.sam.screenify_backend.controller;

import com.sam.screenify_backend.service.GeminiService;
import com.sam.screenify_backend.service.NlpService;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@CrossOrigin("*")
public class ResumeController {

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private NlpService nlpService;

    @PostMapping("/upload")
    public String uploadResume(
            @RequestParam("resume") MultipartFile file,
            @RequestParam("jobDescription") String jobDescription) {

        try {

            // Load uploaded PDF
            PDDocument document =
                    Loader.loadPDF(file.getBytes());

            // Extract resume text
            PDFTextStripper stripper =
                    new PDFTextStripper();

            String resumeText =
                    stripper.getText(document);

            document.close();

            System.out.println(
                    "========== RESUME TEXT =========="
            );

            System.out.println(resumeText);

            System.out.println(
                    "========== JOB DESCRIPTION =========="
            );

            System.out.println(jobDescription);

            System.out.println(
                    "===================================="
            );
            System.out.println("🔥 NLP CALL STARTED");
            // NLP: Predict resume category
            String category =
                    nlpService.predictCategory(resumeText);

            System.out.println(
                    "========== NLP CATEGORY =========="
            );

            System.out.println(category);

            System.out.println(
                    "=================================="
            );

            // Send resume + job description to Gemini
            String analysis =
                    geminiService.analyzeResume(
                            resumeText,
                            jobDescription
                    );

            // Add NLP category to Gemini analysis
            return "Resume Category: " + category
                    + "\n\n"
                    + analysis;

        } catch (Exception e) {

            e.printStackTrace();

            return "Error: " + e.getMessage();
        }
    }
}