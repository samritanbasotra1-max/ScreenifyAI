package com.sam.screenify_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to Screenify AI!";
    }

    @GetMapping("/about")
    public String about() {
        return "Screenify AI is an AI-powered Resume Screening Tool.";
    }
}