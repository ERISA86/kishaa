// ---- floating hearts on the gate ----
const heartsField = document.getElementById('heartsField');
const heartChars = ['♥','❤','♡'];
const heartColors = ['#E8637E','#D8B26E','#FFD3DE','#c94f6a'];

function spawnHeart(){
  const h = document.createElement('span');
  h.className = 'heart';
  h.textContent = heartChars[Math.floor(Math.random()*heartChars.length)];
  const left = Math.random()*100;
  const size = 12 + Math.random()*20;
  const duration = 7 + Math.random()*6;
  const drift = (Math.random()*80 - 40) + 'px';
  h.style.left = left + 'vw';
  h.style.fontSize = size + 'px';
  h.style.color = heartColors[Math.floor(Math.random()*heartColors.length)];
  h.style.setProperty('--drift', drift);
  h.style.animationDuration = duration + 's';
  heartsField.appendChild(h);
  setTimeout(() => h.remove(), duration*1000 + 500);
}

for(let i=0;i<12;i++){ setTimeout(spawnHeart, i*350); }
setInterval(spawnHeart, 700);

// ---- password gate logic ----
const CORRECT = "10022025";
const pwInput = document.getElementById('pw');
const unlockBtn = document.getElementById('unlock-btn');
const hint = document.getElementById('hint');
const gateCard = document.getElementById('gateCard');
const gate = document.getElementById('gate');
const letter = document.getElementById('letter');
const seal = document.getElementById('seal');

function tryUnlock(){
  if(pwInput.value.trim() === CORRECT){
    seal.style.transform = 'scale(1.15) rotate(8deg)';
    hint.classList.remove('show');
    unlockBtn.disabled = true;
    setTimeout(() => {
      gate.classList.add('leaving');
      setTimeout(() => {
        gate.style.display = 'none';
        letter.classList.add('visible');
        requestAnimationFrame(() => letter.classList.add('enter'));
        window.scrollTo(0,0);
      }, 1100);
    }, 350);
  } else {
    hint.classList.add('show');
    gateCard.classList.remove('shake');
    void gateCard.offsetWidth;
    gateCard.classList.add('shake');
  }
}

unlockBtn.addEventListener('click', tryUnlock);
pwInput.addEventListener('keydown', (e) => { if(e.key === 'Enter') tryUnlock(); });

// ---- song player ----
const playBtn = document.getElementById('play-btn');
const playerWrap = document.getElementById('playerWrap');
const ytFrame = document.getElementById('ytFrame');
const record = document.getElementById('record');
let playing = false;

playBtn.addEventListener('click', () => {
  if(!playing){
    ytFrame.src = "https://www.youtube.com/embed/0put0_a--Ng?autoplay=1";
    playerWrap.classList.add('show');
    record.classList.add('playing');
    playBtn.textContent = '♥ Playing for you';
    playing = true;
  } else {
    ytFrame.src = "";
    playerWrap.classList.remove('show');
    record.classList.remove('playing');
    playBtn.textContent = '▶ Play our song';
    playing = false;
  }
});

const surpriseBtn = document.getElementById("surpriseBtn");
const videoContainer = document.getElementById("videoContainer");

surpriseBtn.addEventListener("click", () => {
    videoContainer.style.display = "block";
    surpriseBtn.style.display = "none";
});
