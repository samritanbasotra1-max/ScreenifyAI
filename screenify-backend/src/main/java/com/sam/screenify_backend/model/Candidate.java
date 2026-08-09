package com.sam.screenify_backend.model;

public class Candidate {

    private String name;
    private int atsScore;
    private String[] matchedSkills;
    private String[] missingSkills;

    public Candidate() {
    }

    public Candidate(String name, int atsScore, String[] matchedSkills, String[] missingSkills) {
        this.name = name;
        this.atsScore = atsScore;
        this.matchedSkills = matchedSkills;
        this.missingSkills = missingSkills;
    }

    public String getName() {
        return name;
    }

    public int getAtsScore() {
        return atsScore;
    }

    public String[] getMatchedSkills() {
        return matchedSkills;
    }

    public String[] getMissingSkills() {
        return missingSkills;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setAtsScore(int atsScore) {
        this.atsScore = atsScore;
    }

    public void setMatchedSkills(String[] matchedSkills) {
        this.matchedSkills = matchedSkills;
    }

    public void setMissingSkills(String[] missingSkills) {
        this.missingSkills = missingSkills;
    }
}