const audioElement = document.getElementById('my-audio');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const progressSlider = document.getElementById('progress-slider');
const volumeSlider = document.getElementById('volume-slider');

let playlist = [
    {
        audioPath: './songs/am_i_dreaming.mp3',
        title: 'Am I Dreaming?',
        artistName: 'Asap Rocky',
        imagePath: './images/album-cover.jpg',
    },
    {
        audioPath: './songs/cinammon-girl.mp3',
        title: 'Cinammon girl',
        artistName: 'Lana del rey',
        imagePath: './images/album-cover.jpg',
    },
    {
        audioPath: './songs/everyday.mp3',
        title: 'Everyday',
        artistName: 'Asap Rocky',
        imagePath: './images/album-cover.jpg',
    },
    {
        audioPath: './songs/mocking-bird.mp3',
        title: 'Mocking bird',
        artistName: 'Eminnem',
        imagePath: './images/album-cover.jpg',
    },
    {
        audioPath: './songs/you-cant-tell-me-nothing.mp3',
        title: 'You can\'t tell me nothing',
        artistName: 'Kanye West',
        imagePath: './images/album-cover.jpg',
    }
];

let currentSongIndex = 0;

function formatTime(seconds){
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' + secs : secs}`;
}

function loadSong(){
    const song = playlist[currentSongIndex];
    const albumArt = document.getElementById('album-art');
    const songName = document.querySelector('.header h2');
    const artistName = document.querySelector('.header p');
    const inputRange = document.getElementById('progress-slider');

    albumArt.src = song.imagePath;
    songName.textContent = song.title;
    artistName.textContent = song.artistName;

    audioElement.src = song.audioPath;
    audioElement.onloadedmetadata = function() {
        progressSlider.value = 0;
        progressSlider.max = audioElement.duration;
        totalTimeEl.textContent = formatTime(audioElement.duration)
    }

    audioElement.load();
    audioElement.play();
}

function  moveSlider(){
    progressSlider.value = audioElement.currentTime;
    currentTimeEl.textContent = formatTime(audioElement.currentTime);
}

setInterval(moveSlider, 1000);

function pausePlay(){
    if(audioElement.paused){
        audioElement.play();
        playBtn.textContent = '⏸';
    }else{
        audioElement.pause();
        playBtn.textContent = '▶';
    }
}

playBtn.addEventListener('click', pausePlay);

progressSlider.addEventListener('change', () => {
    audioElement.currentTime = progressSlider.value;
});

audioElement.addEventListener('ended', () => {
    if(currentSongIndex === playlist.length - 1){
        currentSongIndex = 0;
    }else{
        currentSongIndex++;
    }
    loadSong();
    audioElement.play();
})

prevBtn.addEventListener('click', () => {
    if(currentSongIndex === 0){
        return;
    }
    currentSongIndex--;
    loadSong();
    audioElement.play();
})

nextBtn.addEventListener('click', () => {
    if(currentSongIndex == playlist.length - 1){
        return;
    }
    currentSongIndex++;
    loadSong();
    audioElement.play();
});

volumeSlider.addEventListener('input',() => {
    audioElement.volume = volumeSlider.value / 100
})

loadSong();