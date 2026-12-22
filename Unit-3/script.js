const copyEmailBtn = document.getElementById("copyEmailBtn");
const studentEmail = document.getElementById("studentEmail");
const copyMessage = document.getElementById("copyMessage");

function copyEmail() {
    const emailText = studentEmail.textContent.trim();

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(function () {
            showCopyStatus("Email copied: " + emailText);
        }).catch(function () {
            fallbackCopy(emailText);
        });
    } else {
        fallbackCopy(emailText);
    }
}

function fallbackCopy(text) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand("copy");
        showCopyStatus("Email copied: " + text);
    } catch (err) {
        showCopyStatus("Copy failed. Email: " + text);
    }
    document.body.removeChild(tempInput);
}

function showCopyStatus(message) {
    copyMessage.textContent = message;
    setTimeout(function () {
        copyMessage.textContent = "";
    }, 2500);
}

copyEmailBtn.addEventListener("click", copyEmail); 