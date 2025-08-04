const roasts = [
    "Ngapain sih?",
    "Gabut? yaudah pencet",
    "Butuh bantuan?",
    "sehat-sehat orang baik",
    "gatau dah ngapain buat ginian",
    "Terhibur? nggak? yaudah buka link ini: https://www.youtube.com/watch?v=sgLkVgJxBY8",
    "bang udah bang",
    "Yaudah terserah",
    "🗿👍",
    "Website paling penting di dunia."
];

const soundIds = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 's12', 's13'];

function triggerChaos() {
    const text = roasts[Math.floor(Math.random() * roasts.length)];
    document.getElementById('roast').textContent = text;

    const soundId = soundIds[Math.floor(Math.random() * soundIds.length)];
    const sound = document.getElementById(soundId);
    sound.currentTime = 0;
    sound.play();
}