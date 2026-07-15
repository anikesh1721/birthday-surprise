function showBouquet() {

    app.innerHTML = `
    <div class="gift-scene">

        <h1 style="font-size:90px;">🌹</h1>

        <h2>These Roses Are Just For You ❤️</h2>

        <p style="margin:20px;font-size:20px;">
            Every flower represents a wish for your happiness.
        </p>

        <button id="nextGallery">
            Next Surprise 📸
        </button>

    </div>
    `;

    document.getElementById("nextGallery").onclick = () => {
        showGallery();
    };

}