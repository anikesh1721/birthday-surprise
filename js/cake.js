function showCake() {

    app.innerHTML = `
    <div class="cake-page">

        <h1>🎂 Happy Birthday 🎂</h1>

        <div class="cake">🎂</div>

        <p>Make a wish and blow the candle 🕯️</p>

        <button id="blowCandle">
            Blow Candle 💨
        </button>

    </div>
    `;

    document.getElementById("blowCandle").onclick = () => {

        app.innerHTML = `
        <div class="cake-page">

            <h1>🕯️ Wish Granted ✨</h1>

            <h2>Your Wish is on the Way ❤️</h2>

            <p>
                May every dream of yours come true.
            </p>

            <button id="celebrate">
                Celebrate 🎆
            </button>

        </div>
        `;

        document.getElementById("celebrate").onclick = () => {
            showFinal();
        };

    };

}