function playMusic() {
    const music = document.getElementById("music");

    if (music) {
        music.volume = 0.5;
        music.play().catch(() => {
            console.log("Music autoplay blocked.");
        });
    }
}

function pauseMusic() {
    const music = document.getElementById("music");

    if (music) {
        music.pause();
    }
}