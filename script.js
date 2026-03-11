const tips = [
    "Tip: If you are away, use /afk mode to earn a bonus while being away from keyboard.",
    "Tip: You can holster or unholster your weapon at any time using the K key.",
    "Reminder: Respecting Fear RP is mandatory. Your life is your most valuable asset!",
    "Info: Red zones are lawless areas. Enter at your own risk and stay alert!",
    "Tip: Your inventory is limited by weight. Manage your items carefully to stay mobile.",
    "Did you know? Falling from heights won't hurt you, and you'll always land on your feet!",
    "Tip: Keep an eye on your food and water bars; a healthy survivor is a strong survivor.",
    "Need assistance? Use the /report command to contact the staff team in-game."
];

let progress = 0;
const progressBar = document.getElementById('progress-bar');
const percentText = document.getElementById('percent');
const tipsText = document.getElementById('tips');

setInterval(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipsText.innerText = randomTip;
}, 5000);

window.addEventListener('message', function (e) {
    if (e.data.eventName === 'loadProgress') {
        progress = Math.round(e.data.loadFraction * 100);
        progressBar.style.width = progress + '%';
        percentText.innerText = progress + '%';
    }
});