function showGallery() {

    app.innerHTML = `
    <div class="gallery-page">

        <h1>📸 Beautiful Memories ❤️</h1>

        <div class="gallery">
            <img src="img/1.jpeg">
            <img src="img/2.jpeg">
            <img src="img/3.jpeg">
            <img src="img/4.jpeg">
            <img src="img/5.jpeg">
        </div>

        <button id="nextCake">
            Next Surprise 🎂
        </button>

    </div>
    `;

    document.getElementById("nextCake").onclick = () => {
        showCake();
    };

}