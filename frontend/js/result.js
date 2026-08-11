document.addEventListener("DOMContentLoaded", function () {

    const output = document.getElementById("output");
    const analysis = localStorage.getItem("analysis");

    // ==========================================
    // NO ANALYSIS FOUND
    // ==========================================

    if (!analysis) {

        output.innerHTML = `
            <div class="result-card no-analysis">
                <h2>⚠️ No Analysis Found</h2>
                <p>Please upload a resume first to generate an AI analysis.</p>
            </div>
        `;

        return;
    }


    // ==========================================
    // EXTRACT RESUME CATEGORY
    // ==========================================

    const categoryMatch = analysis.match(
        /Resume Category\s*:\s*(.+)/i
    );

    const resumeCategory = categoryMatch
        ? categoryMatch[1].trim()
        : "Unknown";


    // ==========================================
    // CLEAN GEMINI RESPONSE
    // ==========================================

    let text = analysis
        .replace(/\r/g, "")
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/^###\s*/gm, "")
        .replace(/^##\s*/gm, "")
        .replace(/^#\s*/gm, "");


    // Remove Resume Category from the text
    // because we display it separately above.

    text = text.replace(
        /^Resume Category\s*:\s*.+$/im,
        ""
    ).trim();


    // ==========================================
    // SECTION NAMES
    // ==========================================

    const sectionNames = [
        "ATS Score",
        "Score Breakdown",
        "Strengths",
        "Weaknesses",
        "Matched Skills",
        "Missing Skills",
        "Suggestions",
        "Interview Questions"
    ];


    // ==========================================
    // SECTION REGEX
    // ==========================================

    const sectionRegex = new RegExp(
        `(?:^|\\n)(${sectionNames.join("|")})\\s*:?\\s*\\n?`,
        "gi"
    );


    const matches = [...text.matchAll(sectionRegex)];

    let sections = [];


    // ==========================================
    // FIND SECTIONS
    // ==========================================

    if (matches.length > 0) {

        for (let i = 0; i < matches.length; i++) {

            const title = matches[i][1];

            const start =
                matches[i].index + matches[i][0].length;

            const end =
                i + 1 < matches.length
                    ? matches[i + 1].index
                    : text.length;


            sections.push({
                title: title,
                content: text.substring(start, end).trim()
            });
        }

    } else {

        sections.push({
            title: "Analysis",
            content: text
        });

    }


    // ==========================================
    // START HTML
    // ==========================================

    let html = `

        <!-- RESUME CATEGORY -->

        <div class="result-card category-card">

            <div class="section-heading">

                <span>📂</span>

                <h2>Resume Category</h2>

            </div>


            <div class="category-value">

                ${escapeHTML(resumeCategory)}

            </div>


            <p class="category-description">

                AI-predicted category based on the content of your resume.

            </p>

        </div>

    `;


    // ==========================================
    // BUILD EACH SECTION
    // ==========================================

    sections.forEach(section => {

        const title = section.title.trim();

        const content = section.content.trim();


        // ======================================
        // ATS SCORE
        // ======================================

        if (title.toLowerCase().includes("ats score")) {

            const scoreMatch =
                content.match(/\b(\d{1,3})\s*\/\s*100\b/) ||
                analysis.match(/\b(\d{1,3})\s*\/\s*100\b/);


            let score =
                scoreMatch
                    ? parseInt(scoreMatch[1])
                    : 0;


            score = Math.max(
                0,
                Math.min(100, score)
            );


            // ==================================
            // SCORE BREAKDOWN
            // ==================================

            const skillMatch =
                analysis.match(
                    /Skill Match:\s*(\d+)\s*\/\s*40/i
                );

            const keywordMatch =
                analysis.match(
                    /Keyword Match:\s*(\d+)\s*\/\s*25/i
                );

            const experienceMatch =
                analysis.match(
                    /Experience:\s*(\d+)\s*\/\s*15/i
                );

            const educationMatch =
                analysis.match(
                    /Education:\s*(\d+)\s*\/\s*10/i
                );

            const qualityMatch =
                analysis.match(
                    /Resume Quality:\s*(\d+)\s*\/\s*10/i
                );


            const skillScore =
                skillMatch ? skillMatch[1] : "0";

            const keywordScore =
                keywordMatch ? keywordMatch[1] : "0";

            const experienceScore =
                experienceMatch ? experienceMatch[1] : "0";

            const educationScore =
                educationMatch ? educationMatch[1] : "0";

            const qualityScore =
                qualityMatch ? qualityMatch[1] : "0";


            // ==================================
            // SCORE STATUS
            // ==================================

            let status = "";

            let statusClass = "";


            if (score >= 80) {

                status = "Excellent Match";

                statusClass = "excellent";

            }

            else if (score >= 60) {

                status = "Good Match";

                statusClass = "good";

            }

            else if (score >= 40) {

                status = "Moderate Match";

                statusClass = "moderate";

            }

            else {

                status = "Needs Improvement";

                statusClass = "poor";

            }


            // ==================================
            // ATS HTML
            // ==================================

            html += `

                <div class="result-card ats-card">


                    <div class="section-heading">

                        <span>🎯</span>

                        <h2>ATS Score</h2>

                    </div>


                    <div
                        class="ats-ring ${statusClass}"
                        style="--score: ${score * 3.6}deg;"
                    >

                        <div class="ats-score-inner">

                            <span class="ats-number">
                                ${score}
                            </span>

                            <span class="ats-total">
                                / 100
                            </span>

                        </div>

                    </div>


                    <h3 class="score-status ${statusClass}">

                        ${status}

                    </h3>


                    <div class="score-description">

                        Resume compatibility score based on
                        the provided job description.

                    </div>


                    <!-- SCORE BREAKDOWN -->

                    <div class="score-breakdown">

                        <h3>📊 Score Breakdown</h3>


                        <!-- SKILL MATCH -->

                        <div class="score-row">

                            <div class="score-info">

                                <span>Skill Match</span>

                                <strong>
                                    ${skillScore}/40
                                </strong>

                            </div>


                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="width:${(skillScore / 40) * 100}%"
                                ></div>

                            </div>

                        </div>


                        <!-- KEYWORD MATCH -->

                        <div class="score-row">

                            <div class="score-info">

                                <span>Keyword Match</span>

                                <strong>
                                    ${keywordScore}/25
                                </strong>

                            </div>


                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="width:${(keywordScore / 25) * 100}%"
                                ></div>

                            </div>

                        </div>


                        <!-- EXPERIENCE -->

                        <div class="score-row">

                            <div class="score-info">

                                <span>Experience</span>

                                <strong>
                                    ${experienceScore}/15
                                </strong>

                            </div>


                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="width:${(experienceScore / 15) * 100}%"
                                ></div>

                            </div>

                        </div>


                        <!-- EDUCATION -->

                        <div class="score-row">

                            <div class="score-info">

                                <span>Education</span>

                                <strong>
                                    ${educationScore}/10
                                </strong>

                            </div>


                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="width:${(educationScore / 10) * 100}%"
                                ></div>

                            </div>

                        </div>


                        <!-- RESUME QUALITY -->

                        <div class="score-row">

                            <div class="score-info">

                                <span>Resume Quality</span>

                                <strong>
                                    ${qualityScore}/10
                                </strong>

                            </div>


                            <div class="progress-bar">

                                <div
                                    class="progress-fill"
                                    style="width:${(qualityScore / 10) * 100}%"
                                ></div>

                            </div>

                        </div>


                    </div>


                    <!-- SCORE EXPLANATION -->

                    <div class="score-explanation">

                        <h3>
                            💡 How is this score calculated?
                        </h3>


                        <div class="explanation-item">

                            <strong>
                                🎯 Skill Match — 40%
                            </strong>

                            <p>
                                Measures how well the candidate's
                                skills match the job requirements.
                            </p>

                        </div>


                        <div class="explanation-item">

                            <strong>
                                🔑 Keyword Match — 25%
                            </strong>

                            <p>
                                Measures important keywords shared
                                between the resume and job description.
                            </p>

                        </div>


                        <div class="explanation-item">

                            <strong>
                                💼 Experience — 15%
                            </strong>

                            <p>
                                Evaluates how closely the candidate's
                                experience matches the role.
                            </p>

                        </div>


                        <div class="explanation-item">

                            <strong>
                                🎓 Education — 10%
                            </strong>

                            <p>
                                Checks whether the educational
                                background matches the role.
                            </p>

                        </div>


                        <div class="explanation-item">

                            <strong>
                                📄 Resume Quality — 10%
                            </strong>

                            <p>
                                Evaluates structure, clarity,
                                completeness and ATS-friendly formatting.
                            </p>

                        </div>


                    </div>


                </div>

            `;


            return;

        }


        // ======================================
        // SKIP SCORE BREAKDOWN
        // ======================================

        if (
            title.toLowerCase().includes("score breakdown")
        ) {

            return;

        }


        // ======================================
        // CLEAN TITLE
        // ======================================

        const cleanTitle =
            title.replace(/:$/, "").trim();


        // ======================================
        // SPLIT CONTENT INTO LINES
        // ======================================

        const lines = content
            .split("\n")
            .map(line => line.trim())
            .filter(line => line.length > 0);


        // ======================================
        // FIND LIST ITEMS
        // ======================================

        const listItems = lines.filter(line =>

            line.startsWith("-") ||
            line.startsWith("•") ||
            line.startsWith("*")

        );


        let contentHtml = "";


        // ======================================
        // CREATE LIST
        // ======================================

        if (listItems.length > 0) {

            contentHtml = `

                <div class="result-list">

                    ${listItems.map(item => `

                        <div class="result-item">

                            <span class="result-bullet">

                                ${getBulletIcon(cleanTitle)}

                            </span>


                            <span>

                                ${escapeHTML(
                                    item.replace(/^[-•*]\s*/, "")
                                )}

                            </span>

                        </div>

                    `).join("")}

                </div>

            `;

        }


        // ======================================
        // NORMAL TEXT
        // ======================================

        else {

            contentHtml = `

                <div class="result-text">

                    ${lines
                        .map(line => escapeHTML(line))
                        .join("<br>")}

                </div>

            `;

        }


        // ======================================
        // ADD RESULT CARD
        // ======================================

        html += `

            <div class="result-card ${getSectionClass(cleanTitle)}">

                <h2>

                    <span class="section-icon">

                        ${getIcon(cleanTitle)}

                    </span>

                    ${escapeHTML(cleanTitle)}

                </h2>


                ${contentHtml}

            </div>

        `;

    });


    // ==========================================
    // DISPLAY RESULTS
    // ==========================================

    output.innerHTML = html;


    // ==========================================
    // ANALYZE ANOTHER BUTTON
    // ==========================================

    const analyzeAnother =
        document.getElementById("analyzeAnotherBtn");


    if (analyzeAnother) {

        analyzeAnother.addEventListener(
            "click",
            function () {

                localStorage.removeItem("analysis");

                window.location.href = "index.html";

            }
        );

    }


    // ==========================================
    // DOWNLOAD BUTTON
    // ==========================================

    const downloadBtn =
        document.getElementById("downloadBtn");


    if (downloadBtn) {

        downloadBtn.addEventListener(
            "click",
            function () {

                const report =
                    localStorage.getItem("analysis");


                if (!report) {

                    alert("No analysis available.");

                    return;

                }


                const blob = new Blob(
                    [report],
                    {
                        type: "text/plain"
                    }
                );


                const url =
                    URL.createObjectURL(blob);


                const a =
                    document.createElement("a");


                a.href = url;

                a.download =
                    "Screenify-AI-Resume-Analysis.txt";


                document.body.appendChild(a);

                a.click();

                document.body.removeChild(a);


                URL.revokeObjectURL(url);

            }
        );

    }

});


// ==========================================
// GET ICON
// ==========================================

function getIcon(title) {

    const name =
        title.toLowerCase();


    if (name.includes("strength"))
        return "💪";


    if (name.includes("weakness"))
        return "⚠️";


    if (name.includes("missing"))
        return "🧩";


    if (name.includes("matched"))
        return "✅";


    if (name.includes("suggest"))
        return "💡";


    if (name.includes("interview"))
        return "🎤";


    return "📋";
}


// ==========================================
// GET SECTION CLASS
// ==========================================

function getSectionClass(title) {

    const name =
        title.toLowerCase();


    if (name.includes("strength"))
        return "strength-card";


    if (name.includes("weakness"))
        return "weakness-card";


    if (name.includes("missing"))
        return "missing-card";


    if (name.includes("matched"))
        return "matched-card";


    if (name.includes("suggest"))
        return "suggestion-card";


    if (name.includes("interview"))
        return "interview-card";


    return "";
}


// ==========================================
// GET BULLET ICON
// ==========================================

function getBulletIcon(title) {

    const name =
        title.toLowerCase();


    if (name.includes("strength"))
        return "✓";


    if (name.includes("weakness"))
        return "!";


    if (name.includes("missing"))
        return "×";


    if (name.includes("matched"))
        return "✓";


    if (name.includes("suggest"))
        return "→";


    if (name.includes("interview"))
        return "Q";


    return "•";
}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(text) {

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}