let generatedHTML = "";

async function generateWebsite() {
    const prompt = document.getElementById("prompt").value.trim();

    if (!prompt) {
        alert("Please describe your website first!");
        return;
    }

    const status = document.getElementById("status");
    const preview = document.getElementById("preview");
    const generateBtn = document.getElementById("generateBtn");

    status.textContent = "AI is building your website...";
    preview.innerHTML = "<h3>Creating your website... ✨</h3>";
    generateBtn.disabled = true;

    try {
        const response = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Generation failed");
        }

        generatedHTML = data.html;

        preview.innerHTML = "";

        const frame = document.createElement("iframe");
        frame.style.width = "100%";
        frame.style.height = "550px";
        frame.style.border = "none";
        frame.srcdoc = generatedHTML;

        preview.appendChild(frame);

        status.textContent = "Your AI website is ready!";

        document.getElementById("downloadBtn").style.display = "inline-block";

    } catch (error) {
        status.textContent = "Something went wrong.";
        preview.innerHTML = "<h3>" + error.message + "</h3>";
    } finally {
        generateBtn.disabled = false;
    }
}

function downloadWebsite() {
    if (!generatedHTML) return;

    const blob = new Blob([generatedHTML], {
        type: "text/html"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "my-website.html";
    link.click();

    URL.revokeObjectURL(url);
}