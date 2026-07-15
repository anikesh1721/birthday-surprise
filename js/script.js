const app = document.getElementById("app");

// Loading Screen
app.innerHTML = `
<div class="loading-box">
    <h1>🎂 Happy Birthday ❤️</h1>
    <p>Preparing Your Surprise...</p>

    <div class="loader">
        <div class="progress"></div>
    </div>
</div>
`;

// Loading ke baad Welcome Page
setTimeout(() => {

    app.innerHTML = `
    <div class="welcome">

        <h1>🎉 Happy Birthday 🎉</h1>

        <h2>Shubhi ❤️</h2>

        <p>
            Today is your special day 💖<br>
            I have prepared a little surprise just for you.
        </p>

        <button id="startSurprise">
            Start Surprise 🎁
        </button>

    </div>
    `;

    document.getElementById("startSurprise").onclick = () => {

        playMusic();

        // Direct Gallery se start hoga
        showGallery();

    };

}, 4000);