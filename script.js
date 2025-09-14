console.log("Welcome to spotify")

//Initialize the variables
let songindex=1;
let audioelement= new Audio('songs/1.m4a');
let masterplay=document.getElementById('masterplay');
let myprogressbar=document.getElementById('myprogressbar')
let gif=document.getElementById('gif')
let mastersongname=document.getElementById('mastersongname')
let songitems=Array.from(document.getElementsByClassName('songitem'))


let songs=[
    {songname:"Apna Bana Le - Bhediya ",filepath:"songs/1.m4a", coverPath:"covers/1.jpg"},
    {songname:"Manike Thank God  ",filepath:"songs/2.m4a", coverPath:"covers/2.jpg"},
    {songname:"Naatu Naatu ",filepath:"songs/3.m4a", coverPath:"covers/3.jpg"},
    {songname:"Nadiyon Paar",filepath:"songs/4.mp3", coverPath:"covers/4.jpg"},
    {songname:"Oh Ho Ho Ho ",filepath:"songs/5.m4a", coverPath:"covers/5.jpg"},
    {songname:"Shayad",filepath:"songs/6.mp3", coverPath:"covers/6.jpg"},
    {songname:"Zara Zara - Jalraj",filepath:"songs/7.m4a", coverPath:"covers/7.jpg"},
    {songname:"Zingaat - Ajay - Atul",filepath:"songs/8.m4a", coverPath:"covers/8.webp"},
]

songitems.forEach((elements,i)=>{
    console.log(elements,i)
    elements.getElementsByTagName('img')[0].src= songs[i].coverPath;
    elements.getElementsByClassName('songname')[0].innerText=songs[i].songname;

})

// audioelement.play()

//Handle play/pause click
masterplay.addEventListener('click',()=>{
    if(audioelement.paused || audioelement.currentTime<=0){
        audioelement.play();
        masterplay.classList.remove('fa-circle-play')
        masterplay.classList.add('fa-circle-pause')
        gif.style.opacity=1;
    }
    else{
        audioelement.pause();
        masterplay.classList.remove('fa-circle-pause')
        masterplay.classList.add('fa-circle-play')
        gif.style.opacity=0;
    }
})

//Listen to Events
audioelement.addEventListener('timeupdate',()=>{
    //update seekbar
    progress= parseInt((audioelement.currentTime/audioelement.duration)*100);
    myprogressbar.value = progress;
})

myprogressbar.addEventListener('input',()=>{
    audioelement.currentTime= myprogressbar.value * audioelement.duration/100;
})

const makeallplays = ()=>{
    
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
        element.classList.remove('fa-circle-pause')
        element.classList.add('fa-circle-play')

    })
}

Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        songindex=parseInt(e.target.id)
        console.log(e.target)
        makeallplays();
        e.target.classList.remove('fa-circle-play')
        e.target.classList.add('fa-circle-pause')
        if(songindex==4 || songindex==6){
            audioelement.src=`songs/${songindex}.mp3`
        }else{
            audioelement.src=`songs/${songindex}.m4a`
        }
        mastersongname.innerText=songs[songindex-1].songname
        audioelement.currentTime=0
        audioelement.play()
        gif.style.opacity=1;
        masterplay.classList.remove('fa-circle-play')
        masterplay.classList.add('fa-circle-pause')
    })
});

document.getElementById('next').addEventListener('click',()=>{
    if(songindex>=8){
        songindex=1;
    }else{
        songindex+=1;
    }
    if(songindex==4 || songindex==6){
        audioelement.src=`songs/${songindex}.mp3`
    }else{
        audioelement.src=`songs/${songindex}.m4a`
    }
    mastersongname.innerText=songs[songindex-1].songname
    audioelement.currentTime=0
    audioelement.play()
    gif.style.opacity=1;
    masterplay.classList.remove('fa-circle-play')
    masterplay.classList.add('fa-circle-pause')
})

document.getElementById('previous').addEventListener('click',()=>{
    if(songindex<=1){
        songindex=8;
    }else{
        songindex-=1;
    }
    if(songindex==4 || songindex==6){
        audioelement.src=`songs/${songindex}.mp3`
    }else{
        audioelement.src=`songs/${songindex}.m4a`
    }
    mastersongname.innerText=songs[songindex-1].songname
    audioelement.currentTime=0
    audioelement.play()
    gif.style.opacity=1;
    masterplay.classList.remove('fa-circle-play')
    masterplay.classList.add('fa-circle-pause')
})