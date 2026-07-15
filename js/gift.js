function showGift() {

    app.innerHTML = `
    <div class="gift-page">

        <h1>🎁 A Special Gift For You 🎁</h1>

        <div id="giftBox" class="gift-box">
            🎁
        </div>

        <p>Click the Gift Box ❤️</p>

    </div>
    `;

    document.getElementById("giftBox").onclick = () => {

        app.innerHTML = `
        <div class="gift-page">

            <h1>✨ Surprise ✨</h1>

            <h2>Happy Birthday Shubhi ❤️</h2>

            <p>
                May all your dreams come true 🌸
            </p>

            <button id="nextCake">
                Birthday Cake 🎂
            </button>

        </div>
        `;

        document.getElementById("nextCake").onclick = () => {
            showCake();
        };

    };

}