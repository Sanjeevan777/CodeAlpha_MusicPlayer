const songs = [
{
title:"Aathi",
artist:"Anirudh",
image:"images/Aathi.jpg",
file:"songs/Aathi.mp3"
},
{
title:"Ava-Enna-Enna",
artist:"Harris jayaraj",
image:"images/vaaranam.jpg",
file:"songs/Ava-Enna-Enna.mp3"
},
{
title:"Valaiyosai",
artist:"ilaiyaraja",
image:"images/Valaiyosai.jpg",
file:"songs/Valaiyosai.mp3"
}
];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const picture = document.getElementById("picture");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

loadSong();

function loadSong(){
    audio.src = songs[currentSong].file;
    title.textContent = songs[currentSong].title;
    artist.textContent = songs[currentSong].artist;
    picture.src = songs[currentSong].image;
}

function playSong(){
    audio.play();
}

function pauseSong(){
    audio.pause();
}

function nextSong(){
    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong();
    playSong();
}

function prevSong(){
    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong();
    playSong();
}

volume.addEventListener("input", function(){
    audio.volume = volume.value;
});

audio.addEventListener("timeupdate", function(){

    progress.max = audio.duration;

    progress.value = audio.currentTime;
});

progress.addEventListener("input", function(){
    audio.currentTime = progress.value;
});

audio.addEventListener("ended", nextSong);