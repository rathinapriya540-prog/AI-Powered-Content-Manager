function generateContent() {
    let input = document.getElementById("contentInput").value;
    let output = document.getElementById("output");

    if(input.trim() === ""){
        output.innerHTML = "Please enter some content.";
        return;
    }

    output.innerHTML =
    "<strong>AI Generated Content:</strong><br><br>" +
    input +
    "<br><br>Suggested Improvement: Make the content more engaging and informative.";
}