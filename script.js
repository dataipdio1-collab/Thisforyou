const openBtn = document.getElementById("openBtn");
const noBtn = document.getElementById("noBtn");
const envelope = document.getElementById("envelope");
const openSound = document.getElementById("openSound");
const question = document.querySelector(".question");
const buttons = document.querySelector(".buttons");
const sakuraContainer = document.querySelector(".sakura");

setInterval(createPetal, 400);

let step = 0;

function createPetal(){
  const el = document.createElement("span");

  const items = ["🌸","💖","💕"];
  el.innerHTML = items[Math.floor(Math.random()*items.length)];

  el.style.left = Math.random()*100 + "vw";
  el.style.animationDuration = (Math.random()*5+5)+"s";
  el.style.fontSize = (Math.random()*10+12)+"px";

  sakuraContainer.appendChild(el);

  setTimeout(()=>el.remove(),10000);
}

function createSparkle(){
  const sparkle = document.createElement("div");
  sparkle.innerHTML = "✨";
  sparkle.style.position = "absolute";
  sparkle.style.left = "50%";
  sparkle.style.top = "50%";
  sparkle.style.fontSize = "20px";
  sparkle.style.animation = "spark 1s ease forwards";

  document.body.appendChild(sparkle);

  setTimeout(()=>sparkle.remove(),1000);
}

function autoScale(){
  const scene = document.querySelector(".scene");

  const baseWidth = 800;  // ukuran desain kamu
  const baseHeight = 800;

  const scaleX = window.innerWidth / baseWidth;
  const scaleY = window.innerHeight / baseHeight;

  const scale = Math.min(scaleX, scaleY);

  scene.style.transform = `scale(${scale})`;
  scene.style.transformOrigin = "center";
}

window.addEventListener("resize", autoScale);
window.addEventListener("load", autoScale);

/* === CLICK OK === */
openBtn.addEventListener("click", () => {

  // kalau dari awal langsung OK
  if (step === 0) {
    question.innerHTML = "🥺 Makasih nak mau langsung buka suratnya, gak pikir 2x... 🥰";
  }

  // buka amplop
  envelope.classList.add("open");
  openSound.play();

  // ganti jadi 1 tombol setelah buka
  setTimeout(() => {
    buttons.innerHTML = `<button id="finalBtn">Makasih udah baca suratnya</button>`;

    const finalBtn = document.getElementById("finalBtn");

    finalBtn.style.marginTop = "80px";
    finalBtn.style.transform = "scale(1)";

    finalBtn.addEventListener("click", () => {
      window.close();
    });

  }, 1200);
});


/* === CLICK GAK MAU === */
noBtn.addEventListener("click", () => {

  step++;

  if (step === 1) {
    question.innerHTML = "Kenapa??? Please buka suratnya!!";

    openBtn.textContent = "Ok dehh";
    noBtn.textContent = "Gak Mauuuu";

    openBtn.style.transform = "scale(1.4)";
    noBtn.style.transform = "scale(0.7)";
  }

  else if (step === 2) {
    question.innerHTML = "Ok, nanti aku kasih hadiah tambahan 🎁";

    openBtn.textContent = "Okeee";
    noBtn.textContent = "Gak Mauuu 😏";

    openBtn.style.transform = "scale(1.7)";
    noBtn.style.transform = "scale(0.5)";
  }

  else if (step === 3) {
    question.innerHTML = "Pleaseeee dibuka lahhh 😭";

    openBtn.textContent = "Baiklah aku buka 😩";
    noBtn.textContent = "Bodo amat";

    openBtn.style.transform = "scale(2)";
    noBtn.style.transform = "scale(0.4)";
  }

  else if (step === 4) {
    question.innerHTML = "Kamu jahat banget sekarang... udah gak peduliin aku 😢💔";

    openBtn.textContent = "Iya iya, aku masih peduli kok";
    
    noBtn.style.display = "none";

    openBtn.style.transform = "scale(2.5)";
  }
});

/* === GIF LOOP === */

window.addEventListener("load", () => {

  const gifElement = document.getElementById("letterGif");

  const gifs = [
    "gif.gif",
    "gif2.gif",
    "gif3.gif",
    "gif4.gif",
    "gif5.gif"
  ];

  function changeGif(){

    // random
    const randomIndex = Math.floor(Math.random()*gifs.length);

    gifElement.style.transform = "scale(0.7)";
    gifElement.style.opacity = 0;

    setTimeout(()=>{
      gifElement.src = gifs[randomIndex];

      gifElement.style.transform = "scale(1.2)";
      gifElement.style.opacity = 1;

      createSparkle();

      setTimeout(()=>{
        gifElement.style.transform = "scale(1)";
      },200);

    },200);
  }

  setInterval(changeGif, 2000);
});
