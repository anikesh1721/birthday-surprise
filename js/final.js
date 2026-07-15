function showFinal() {

    app.innerHTML = `
    <div class="final-page">

        <h1>🎉 Happy Birthday Shubhi ❤️</h1>

        <h2>🎂 Wishing You Endless Happiness 🎂</h2>

        <p>
            May your life always be filled with love,
            smiles and beautiful memories. ❤️
        </p>

        <div class="emoji">
            🎈 🎂 ❤️ 🌹 ✨ 🎁 🎉
        </div>

        <button id="readLetter">
            💌 Read My Letter
        </button>

    </div>
    `;

    document.getElementById("readLetter").onclick = () => {
        showLetter();
    };

}