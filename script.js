// ===========================
// MODEL PATH (local folder)
// ===========================
const MODEL_PATH = "https://teachablemachine.withgoogle.com/models/QjvbevPMC/";

let model;

// Load model on start
async function loadModel() {
    try {
        model = await tmImage.load(
            MODEL_PATH + "model.json",
            MODEL_PATH + "metadata.json"
        );
        console.log("✔ Model loaded successfully!");
    } catch (err) {
        console.error("❌ Model failed to load:", err);
    }
}

loadModel();

// ===========================
// IMAGE UPLOAD
// ===========================
document.getElementById("imageUpload").addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const img = document.getElementById("previewImg");
    img.src = URL.createObjectURL(file);

    document.getElementById("previewContainer").classList.remove("hidden");
    document.getElementById("detectBtn").classList.remove("hidden");
});

// ===========================
// DETECT BUTTON CLICK
// ===========================
document.getElementById("detectBtn").addEventListener("click", async () => {
    const img = document.getElementById("previewImg");
    const resultBox = document.getElementById("resultBox");

    if (!model) {
        resultBox.innerText = "❌ Model not loaded yet!";
        return;
    }

    resultBox.innerText = "⏳ Detecting...";

    const predictions = await model.predict(img);

    // Get highest probability
    let best = predictions[0];
    predictions.forEach(p => {
        if (p.probability > best.probability) best = p;
    });

    // Show result
    resultBox.innerHTML = `
        Result: <span class="text-blue-700">${best.className}</span><br>
        Confidence: ${(best.probability * 100).toFixed(2)}%
    `;

    console.log(best);
});
