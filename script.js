console.log("JavaScript is linked and ready to go!");
// PRELOAD CHARACTER IMAGES
const characterImages = [
  "images/HAM_Background.jpg",
  "images/Angelica22.png",
  "images/Hamilton.png",
  "images/AaronBurr.png",
  "images/King2.png",
  "images/lafayette222.png",
  "images/HerculesMulligan2.png",
  "images/Philipfirst.img",
  "images/Eliza2.png",
];

characterImages.forEach((src) => {
  const img = new Image();
  img.src = src;
});

//variables to make my code shorter
var hamilton = document.getElementById("hamilton");
var angelica = document.getElementById("angelica");
var arronBurr = document.getElementById("arronBurr");
var eliza = document.getElementById("eliza");
var king = document.getElementById("king");
var lafayette = document.getElementById("lafayette");
var herculesmulligan = document.getElementById("herculesmulligan");
var phillip = document.getElementById("phillip");
var leftbox2 = document.getElementById("leftbox2");
var rightbox2 = document.getElementById("rightbox2");
var rightbox = document.getElementById("rightbox");

function angelicaActions() {
  pauseAll();
  angelica.src = "images/Angelica22.png";
  document.getElementById("satisfiedSong").play();
  document.getElementById("angelicatext").classList.remove("hidename");
  // WRITE CODE HERE THAT WILL ALSO REVEAL THE <p> TAG CODE
}

function hamiltonActions() {
  pauseAll();
  hamilton.src = "images/Hamilton.png";
  document.getElementById("myshotSong").play();
  document.getElementById("hamiltontext").classList.remove("hidename");
}

function arronburrActions() {
  pauseAll();
  arronBurr.src = "images/AaronBurr.png";
  document.getElementById("WaitforItSong").play();
  document.getElementById("burrtext").classList.remove("hidename");
}

function kingActions() {
  pauseAll();
  king.src = "images/King2.png";
  document.getElementById("YoullBeBackSong").play();
  document.getElementById("kingtext").classList.remove("hidename");
}

function lafayetteActions() {
  pauseAll();
  lafayette.src = "images/lafayette222.png";
  document.getElementById("WhatIdMissSong").play();
  document.getElementById("lafayettetext").classList.remove("hidename");
}

function herculesMulliganActions() {
  pauseAll();
  herculesmulligan.src = "images/HerculesMulligan2.png";
  document.getElementById("YorktownSong").play();
  document.getElementById("mulligantext").classList.remove("hidename");
}

function phillipActions() {
  pauseAll();
  phillip.src = "images/Philipfirst.img";
  document.getElementById("TakeaBreakSong").play();
  document.getElementById("philliptext").classList.remove("hidename");
}
function elizaActions() {
  pauseAll();
  eliza.src = "images/Eliza2.png";
  document.getElementById("HelplessSong").play();
  document.getElementById("elizatext").classList.remove("hidename");
}

function resetEverything() {
  pauseAll();
  angelica.src = "images/AngelicaS.png";
  hamilton.src = "images/Hamilton2.png";
  arronBurr.src = "images/ArronBurr.jpg.png";
  king.src = "images/King.jpg.png";
  lafayette.src = "images/lafayette.jpeg.png";
  herculesmulligan.src = "images/newMulligan.png";
  phillip.src = "images/philip.png";
  eliza.src = "images/ElizaS.png";
  document.getElementById("angelicatext").classList.add("hidename");
  document.getElementById("elizatext").classList.add("hidename");
  document.getElementById("philliptext").classList.add("hidename");
  document.getElementById("hamiltontext").classList.add("hidename");
  document.getElementById("mulligantext").classList.add("hidename");
  document.getElementById("burrtext").classList.add("hidename");
  document.getElementById("kingtext").classList.add("hidename");
  document.getElementById("lafayettetext").classList.add("hidename");
}

function closeModalHamilton() {
  document.getElementById("modalHamilton").style.display = "none";
  console.log("close pop up");
  document.getElementById("rightbox2").style.visibility = "visible";
  document.getElementById("leftbox2").style.visibility = "visible";
  document.getElementById("rightbox").style.visibility = "visible";
}
function pauseAll() {
  document.getElementById("satisfiedSong").pause();
  document.getElementById("myshotSong").pause();
  document.getElementById("WaitforItSong").pause();
  document.getElementById("YoullBeBackSong").pause();
  document.getElementById("WhatIdMissSong").pause();
  document.getElementById("YorktownSong").pause();
  document.getElementById("TakeaBreakSong").pause();
  document.getElementById("HelplessSong").pause();
}
