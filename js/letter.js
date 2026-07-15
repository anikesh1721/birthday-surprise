function showLetter() {

    app.innerHTML = `
    <div class="letter-page">

        <div class="letter-box">

            <h1>💌 A Letter For You ❤️</h1>

            <p>
                Dear Shubhi,<br><br>

                Today is your special day. 🌸<br><br>

                I just want to say that you deserve all the happiness in the world.
                May your smile always shine brighter than the stars. ✨<br><br>

                Happy Birthday ❤️🎂<br><br>

                Stay happy, keep smiling and always remember
                you are special. ❤️
            </p>

            <button id="restart">
                🔄 Replay Surprise
            </button>

        </div>

    </div>
    `;

    document.getElementById("restart").onclick = () => {
        location.reload();
    };

}