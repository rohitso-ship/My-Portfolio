// Typing Effect
const typingText = ["Developer", "Engineer", "Creator"];
let index = 0;
let charIndex = 0;

function type() {
    if (charIndex < typingText[index].length) {
        document.getElementById("typing").innerHTML += typingText[index].charAt(charIndex);
        charIndex++;
        setTimeout(type, 120);
    } else {
        setTimeout(erase, 1000);
    }
}

function erase() {
    if (charIndex > 0) {
        document.getElementById("typing").innerHTML =
            typingText[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 80);
    } else {
        index = (index + 1) % typingText.length;
        setTimeout(type, 200);
    }
}

document.addEventListener("DOMContentLoaded", type);

// Scroll Animation
const hiddenElements = document.querySelectorAll(".hidden");

function reveal() {
    hiddenElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();
