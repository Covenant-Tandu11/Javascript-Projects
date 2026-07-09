let myAudio = document.getElementById('my-audio');
let playBtn = document.getElementById('play-btn');

let playlist = [
    {
        audioPath: './songs/am_i_dreaming.mp3',
        title: 'Am I Dreaming?',
        artistName: 'Asap Rocky',
        imagePath: './images/album-cover.jpg',
    }
];

let currentSongIndex = 0;
function loadSong(){
    const song = playlist[currentSongIndex];
    const albumArt = document.getElementById('album-art');
    const songName = document.querySelector('.header h2');
    const artistName = document.querySelector('.header p');
    const audioElement = document.getElementById('my-audio');
    audioElement.loadSong();
    const inputRange = document.getElementById('progress-slider');
    albumArt.src = song.imagePath;
    songName.textContent = song.title;
    artistName.textContent = song.artistName;
    audioElement.src = song.audioPath;
    inputRange.value =0;
}

playBtn.addEventListener('click', function() {
    if (myAudio.paused) {
        myAudio.play();
        playBtn.textContent = '⏸';
    } else {
        myAudio.pause();
        playBtn.textContent = '▶';
    }
},
loadSong());

loadSong();
