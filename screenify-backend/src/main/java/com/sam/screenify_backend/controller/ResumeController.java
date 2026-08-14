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

            // ==========================================
            // 1. LOAD UPLOADED PDF
            // ==========================================

            PDDocument document =
                    Loader.loadPDF(file.getBytes());

            // ==========================================
            // 2. EXTRACT RESUME TEXT
            // ==========================================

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

            // ==========================================
            // 3. NLP RESUME CATEGORY
            // ==========================================

            System.out.println("🔥 NLP CALL STARTED");

            String category;

            try {

                // Call NLP service
                category =
                        nlpService.predictCategory(resumeText);

                System.out.println(
                        "========== NLP CATEGORY =========="
                );

                System.out.println(category);

                System.out.println(
                        "=================================="
                );

            } catch (Exception e) {

                // NLP service failed
                System.out.println(
                        "⚠️ NLP SERVICE UNAVAILABLE"
                );

                System.out.println(
                        "NLP Error: " + e.getMessage()
                );

                // Fallback category
                category =
                        "Temporarily Unavailable";
            }

            // ==========================================
            // 4. GEMINI AI ANALYSIS
            // ==========================================

            System.out.println(
                    "🤖 GEMINI ANALYSIS STARTED"
            );

            String analysis =
                    geminiService.analyzeResume(
                            resumeText,
                            jobDescription
                    );

            System.out.println(
                    "🤖 GEMINI ANALYSIS COMPLETED"
            );

            // ==========================================
            // 5. RETURN FINAL RESULT
            // ==========================================

            return "Resume Category: " + category
                    + "\n\n"
                    + analysis;

        } catch (Exception e) {

            // ==========================================
            // MAIN ERROR HANDLING
            // ==========================================

            e.printStackTrace();

            return "Error: " + e.getMessage();
        }
    }
}