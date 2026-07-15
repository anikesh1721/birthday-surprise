function showMemories() {

    app.innerHTML = `
    <div class="memory-page">

        <h1>🕰️ Beautiful Memories ❤️</h1>

        <div class="memory-card">
            <h2>😊 First Meeting</h2>
            <p>The day everything started...</p>
        </div>

        <div class="memory-card">
            <h2>💬 First Chat</h2>
            <p>The first conversation we'll always remember.</p>
        </div>

        <div class="memory-card">
            <h2>📸 Best Moment</h2>
            <p>Every memory with you is special.</p>
        </div>

        <button id="nextGift">
            Continue 🎁
        </button>

    </div>
    `;

    document.getElementById("nextGift").onclick = () => {
        showGift();
    };

}