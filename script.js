const letterContainer =
document.getElementById("letterContainer");

const letter =
document.getElementById("letter");

const parchment =
document.getElementById("parchment");

const spellInput =
document.getElementById("spellInput");

const hiddenText =
document.getElementById("hiddenText");

const bgMusic =
document.getElementById("bgMusic");

const owlSound =
document.getElementById("owlSound");

const magicSound =
document.getElementById("magicSound");

const revealSound =
document.getElementById("revealSound");

const startBtn =
document.getElementById("startBtn");

const startScreen =
document.getElementById("startScreen");

const wand =
document.getElementById("wand");

const owl =
document.getElementById("owl");

const carriedLetter =
document.getElementById("carriedLetter");

let wandSelected = false;
let wandEquipped = false;

/* =========================
   START ADVENTURE
========================= */

startBtn.addEventListener("click",()=>{

    bgMusic.volume = 0.3;

    bgMusic.play();

    startScreen.style.display="none";

});

/* =========================
   WAND EQUIP
========================= */

wand.addEventListener("click",()=>{
  
    if(wandEquipped) return;

    wandSelected = true;

    wandEquipped = true;

    alert("🪄 Wand Equipped!");

    wand.style.pointerEvents = "none";

});

/* =========================
   OWL ARRIVES
========================= */

setTimeout(()=>{

    owlSound.play();

    carriedLetter.style.display="none";

    letterContainer.style.display="block";

    owl.classList.add("flyAway");

},8000);

/* =========================
   SPELL SYSTEM
========================= */

spellInput.addEventListener(
"keydown",
(e)=>{

    if(e.key !== "Enter") return;

    const spell =
    spellInput.value
    .toLowerCase()
    .trim();

    /* Alohomora */

    if(
        spell === "alohomora"
        &&
        wandSelected
    ){

        magicSound.play();

        letter.style.display="none";

        parchment.style.display="block";

    }

    /* Lumos */

    if(
        spell === "lumos"
        &&
        wandSelected
    ){

        revealSound.play();

        hiddenText.style.opacity="1";

        wand.style.filter =
        `
        drop-shadow(0 0 20px white)
        drop-shadow(0 0 50px cyan)
        drop-shadow(0 0 80px cyan)
        `;

    }

    spellInput.value="";

});

/* =========================
   WAND FOLLOWS CURSOR
========================= */

document.addEventListener(
"mousemove",
(e)=>{

    if(!wandEquipped)
    return;

    wand.style.left =
    (e.clientX - 30)
    + "px";

    wand.style.top =
    (e.clientY - 30)
    + "px";

});