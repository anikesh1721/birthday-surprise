function showBalloonGame() {

    app.innerHTML = `
    <div class="balloon-game">

        <h1>🎈 Pop All Balloons 🎈</h1>

        <p>Pop: <span id="score">0</span>/6</p>

        <div class="balloons">

            <div class="balloon">🎈</div>
            <div class="balloon">🎈</div>
            <div class="balloon">🎈</div>
            <div class="balloon">🎈</div>
            <div class="balloon">🎈</div>
            <div class="balloon">🎈</div>

        </div>

    </div>
    `;

    let score = 0;

    document.querySelectorAll(".balloon").forEach(balloon => {

        balloon.onclick = function () {

            if (this.style.visibility !== "hidden") {

                this.style.visibility = "hidden";

                score++;

                document.getElementById("score").innerText = score;

                if (score === 6) {

                    app.innerHTML = `
                    <div class="gift-scene">

                        <h1>🎉 Great Job! 🎉</h1>

                        <p style="margin:20px;font-size:22px;">
                            You popped all balloons ❤️
                        </p>

                        <button id="nextBtn">
                            Continue ➜
                        </button>

                    </div>
                    `;

                    document.getElementById("nextBtn").onclick = () => {
                        showBouquet();
                    };

                }

            }

        };

    });

}