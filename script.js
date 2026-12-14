// EIRA AI - BRAIN VERSION 2

const input = document.getElementById("userInput");
const chat = document.getElementById("chatBox");

// Memuat riwayat percakapan
let history = JSON.parse(
    localStorage.getItem("eiraHistory") || "[]"
);

function showMessage(sender, message) {
    const p = document.createElement("p");

    p.textContent = sender + ": " + message;

    chat.appendChild(p);
}

function getTime() {
    return new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function getDate() {
    return new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function eiraBrain(message) {

    const text = message.toLowerCase();

    if (text.includes("halo") ||
        text.includes("hai") ||
        text.includes("hello")) {
        return "Halo! Senang bertemu denganmu. Ada yang bisa EIRA bantu?";
    }

    if (
    text.includes("nama kamu") ||
    text.includes("namamu") ||
    text.includes("siapa nama")
) {
    return "Nama saya EIRA, Personal AI Assistant. Senang berkenalan denganmu!";
}

    if (text.includes("apa kabar")) {
        return "Saya siap membantu! Bagaimana kabarmu hari ini?";
    }

    if (text.includes("jam berapa")) {
        return "Sekarang pukul " + getTime();
    }

    if (text.includes("tanggal berapa")) {
        return "Hari ini " + getDate();
    }

    if (text.includes("terima kasih")) {
        return "Sama-sama! Senang bisa membantu.";
    }

    if (text.includes("siapa pembuatmu")) {
        return "Saya dikembangkan oleh Efraim.";
    }

    return "Menarik! Ceritakan lebih banyak supaya EIRA bisa memahami maksudmu.";
}

function sendMessage() {

    const message = input.value.trim();

    if (!message) return;

    showMessage("Kamu", message);

    const reply = eiraBrain(message);

    showMessage("EIRA", reply);

    history.push({
        user: message,
        eira: reply
    });

    localStorage.setItem(
        "eiraHistory",
        JSON.stringify(history)
    );

    input.value = "";
}

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
