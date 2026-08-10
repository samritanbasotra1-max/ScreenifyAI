document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("resumeForm");
    const fileInput = document.getElementById("resumeFile");
    const jobDescription = document.getElementById("jobDescription");
    const status = document.getElementById("status");

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const file = fileInput.files[0];
        const jobText = jobDescription.value.trim();

        if (!file) {
            status.textContent = "Please select a PDF resume.";
            return;
        }

        if (!jobText) {
            status.textContent = "Please enter the job description.";
            return;
        }

        if (file.type !== "application/pdf") {
            status.textContent = "Please upload a PDF file.";
            return;
        }

        status.textContent = "🤖 Analyzing your resume... Please wait.";

        const formData = new FormData();

        formData.append("resume", file);
        formData.append("jobDescription", jobText);

        try {

            const response = await fetch(
                "https://screenifyai-b7i5.onrender.com/upload",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Server returned status " + response.status
                );
            }

            const result = await response.text();

            console.log("Gemini Analysis:");
            console.log(result);

            // Save analysis for result page
            localStorage.setItem("analysis", result);

            // Go to result page
            window.location.href = "result.html";

        } catch (error) {

            console.error(error);

            status.textContent =
                "❌ Something went wrong. Make sure the backend is running.";

        }

    });

});