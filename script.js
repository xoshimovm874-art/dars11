"use strict";

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

const letterSection = document.getElementById("letterSection");
const envelope = document.getElementById("envelope");
const clickText = document.getElementById("clickText");

const message = document.getElementById("message");
const typingText = document.getElementById("typingText");
const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseSection = document.getElementById("surpriseSection");
const againBtn = document.getElementById("againBtn");
const hearts = document.getElementById("hearts");

const letter = `Bilasanmi...

Bu sahifani yaratishim uchun
bir nechta kod yozishim kerak bo'ldi.

Lekin har bir kod ortida
bitta kichik maqsad bor edi:

Senga tabassum ulashish.

Balki bu dunyodagi eng ajoyib sovg'a emasdir,
lekin u aynan sen uchun yaratildi.

Chunki ba'zi insonlar
alohida e'tiborga loyiq bo'ladi...

Va sen ham shunday insonlardan birisan. ❤️`;

startBtn.addEventListener("click", function () {
    intro.classList.add("hidden");
    letterSection.classList.remove("hidden");
});

envelope.addEventListener("click", function () {
    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");
    clickText.textContent = "Senga atalgan maktub ochilmoqda...";

    setTimeout(function () {
        message.classList.remove("hidden");
        clickText.classList.add("hidden");
        typeLetter();
    }, 1000);
});

let index = 0;

function typeLetter() {
    if (index < letter.length) {
        typingText.textContent += letter[index];
        index++;

        const delay = letter[index - 1] === "\n" ? 250 : 45;
        setTimeout(typeLetter, delay);
    } else {
        surpriseBtn.classList.remove("hidden");
    }
}

surpriseBtn.addEventListener("click", function () {
    letterSection.classList.add("hidden");
    surpriseSection.classList.remove("hidden");
    createHearts(30);
});

function createHearts(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(function () {
            const heart = document.createElement("div");
            heart.classList.add("floating-heart");
            heart.textContent = ["♥", "♡", "❤", "💕"][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = (15 + Math.random() * 25) + "px";
            heart.style.animationDuration = (4 + Math.random() * 4) + "s";

            hearts.appendChild(heart);

            setTimeout(function () {
                heart.remove();
            }, 8000);
        }, i * 150);
    }
}

setInterval(function () {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.textContent = "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "18px";

    hearts.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 6000);
}, 1800);

againBtn.addEventListener("click", function () {
    surpriseSection.classList.add("hidden");
    intro.classList.remove("hidden");

    envelope.classList.remove("open");
    message.classList.add("hidden");
    surpriseBtn.classList.add("hidden");
    clickText.classList.remove("hidden");

    typingText.textContent = "";
    index = 0;
});
