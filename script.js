let player;
const lyricText = document.getElementById('lyric-line');
const letter = document.getElementById('letter');
const heartContainer = document.getElementById('heartContainer');

// Lyrics Timing (relative to the song start)
const lyricsTimeline = [
    { time: 25, text: "Tu baat kare ya na mujhse..." },
    { time: 29, text: "Chahe aankhon ka pegaam na le..." },
    { time: 33, text: "Par ye mat kehna are o pagle..." },
    { time: 37, text: "Mujhe dekh na tu, mera naam na le..." },
    { time: 42, text: "Tujhse mera deen dharam hai, mujhse teri khudai" },
    { time: 49, text: "Tu bole toh ban jaaun main Bulleh Shah saudai" },
    { time: 57, text: "Main bhi naachun manau sohne yaar ko..." },
    { time: 64, text: "Chalun main teri raah Bulleya..." },
    { time: 70, text: "Karun na parwah Bulleya..." },
    { time: 75, text: "" }
];

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0', width: '0',
        videoId: '89_3xjS_6m8', // Official Bulleya Song ID
        events: { 'onStateChange': onPlayerStateChange }
    });
}

function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        setInterval(updateLyrics, 500);
        setInterval(createHeart, 400);
    }
}

function updateLyrics() {
    const currTime = player.getCurrentTime();
    lyricsTimeline.forEach(line => {
        if (currTime >= line.time) {
            lyricText.innerText = line.text;
        }
    });
    if (currTime > 76) letter.classList.add('visible');
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '🌸';
    heart.style.left = Math.random() * 100 + 'vw';
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('main-content').classList.remove('hidden');
    player.seekTo(25); // Starts exactly at "Tu baat kare..."
    player.playVideo();
});