// EIRA AI - Personal Assistant

console.log("EIRA AI berhasil diaktifkan!");

function greetUser() {
    const hour = new Date().getHours();

    if (hour < 11) {
        return "Selamat pagi!";
    } else if (hour < 15) {
        return "Selamat siang!";
    } else if (hour < 18) {
        return "Selamat sore!";
    } else {
        return "Selamat malam!";
    }
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chat = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") return;

    const userMessage = document.createElement("p");
    userMessage.textContent = "Kamu: " + message;

    chat.appendChild(userMessage);

    const aiMessage = document.createElement("p");
    aiMessage.textContent =
        "EIRA: Halo! Saya menerima pesanmu. Otak AI sedang dipersiapkan.";

    chat.appendChild(aiMessage);

    input.value = "";
}
