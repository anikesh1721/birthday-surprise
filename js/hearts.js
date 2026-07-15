const heartsContainer = document.querySelector(".hearts");

setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },6000);

},400);