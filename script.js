// Personalize aqui
const toName = 'mudinha';
const letterText = `eu amo suas loucuras, amo te amar... minha eterna mudinha`;

function typeWriter(element, text, speed=30){
  element.textContent = '';
  let i=0;
  return new Promise(resolve => {
    function step(){
      if(i<text.length){
        element.textContent += text.charAt(i);
        i++;
        setTimeout(step, speed);
      } else resolve();
    }
    step();
  });
}

const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('openBtn');
const replayBtn = document.getElementById('replayBtn');
const letter = document.getElementById('letter');
const toNameEl = document.getElementById('toName');
const todayEl = document.getElementById('today');
const surprise = document.getElementById('surprise');
const photo = document.getElementById('photo');
const toggleMusic = document.getElementById('toggleMusic');
const toggleTheme = document.getElementById('toggleTheme');
const music = document.getElementById('music');

toNameEl.textContent = `Para ${toName}`;
todayEl.textContent = new Date().toLocaleDateString();

let opened = false;
async function openLetter(){
  if(opened) return;
  opened = true;
  envelope.classList.add('open');
  openBtn.textContent = 'Abrindo...';
  await new Promise(r=>setTimeout(r,450));
  letter.classList.add('visible');
  await typeWriter(letter, letterText, 18);
  openBtn.textContent = 'Carta aberta';
}

function resetLetter(){
  opened = false;
  envelope.classList.remove('open');
  letter.classList.remove('visible');
  letter.textContent='';
  openBtn.textContent = 'Abrir carta';
}

envelope.addEventListener('click', openLetter);
openBtn.addEventListener('click', openLetter);
replayBtn.addEventListener('click', resetLetter);

surprise.addEventListener('click', ()=>{
  const fotos = [ 'fote.jpg' ];
  const escolhida = fotos[Math.floor(Math.random() * fotos.length)];
  photo.innerHTML = `<img src="${escolhida}" alt="Surpresa" class="surprise-img">`;
  photo.animate(
    [
      { transform: 'scale(1)' },
      { transform: 'scale(1.08)' },
      { transform: 'scale(1)' }
    ],
    { duration: 700 }
  );
});

toggleMusic.addEventListener('click', ()=>{
  if(!music.src){
    alert('Adicione um arquivo de música no <audio> do index.html.');
    return;
  }
  if(music.paused){ 
    music.play(); 
    toggleMusic.textContent='Som: Ligado'; 
  }
  else{ 
    music.pause(); 
    toggleMusic.textContent='Som: Desligado'; 
  }
});

// Alternar tema
toggleTheme.addEventListener('click', ()=>{
  if(document.body.classList.contains('light')){
    document.body.classList.replace('light','dark');
    toggleTheme.textContent = '🌞 Modo Claro';
  } else {
    document.body.classList.replace('dark','light');
    toggleTheme.textContent = '🌙 Modo Escuro';
  }
});
