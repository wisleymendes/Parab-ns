// ========== ANIMAÇÃO NETFLIX ENTRADA ==========
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('netflix-intro').style.display = 'none';
        document.querySelector('.container').classList.remove('hidden');
    }, 4100);
});

// ========== BALÕES ==========
const cores = ["azul", "verde", "amarelo", "rosa", "roxo", "laranja"];
function soltarBalao() {
    const balloons = document.getElementById('balloons');
    const balao = document.createElement('div');
    balao.className = 'balao ' + cores[Math.floor(Math.random()*cores.length)];
    balao.style.left = (Math.random()*92+2) + 'vw';
    balao.style.animationDuration = (Math.random()*2+6.5) + 's';
    balloons.appendChild(balao);
    setTimeout(()=>balao.remove(), 9000);
}
setInterval(soltarBalao, 900);

// ========== CONTADOR REGRESSIVO E IDADE ==========
function atualizaInfo() {
    const nascimento = new Date(2004, 8, 25); // 25 setembro 2004
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    if (
        hoje.getMonth() < nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate())
    ) idade--;
    document.getElementById('idade').innerHTML = `Hoje Kalianne completa <b>${idade} anos</b>!`;
    let prox = new Date(hoje.getFullYear(), 8, 25);
    if (hoje > prox) prox.setFullYear(hoje.getFullYear()+1);
    let diff = prox - hoje;
    let dias = Math.floor(diff / (1000*60*60*24));
    let horas = Math.floor((diff / (1000*60*60)) % 24);
    let minutos = Math.floor((diff / (1000*60)) % 60);
    let segundos = Math.floor((diff / 1000) % 60);
    let txt = hoje.getDate() === 25 && hoje.getMonth() === 8 ?
        "Hoje é o grande dia! 🎉" :
        `Faltam <b>${dias}</b> dias, <b>${horas}</b>h <b>${minutos}</b>min <b>${segundos}</b>s para o próximo aniversário!`;
    document.getElementById('contador').innerHTML = txt;
}
setInterval(atualizaInfo, 1000);
atualizaInfo();

// ========== PLAYER DE MÚSICA ==========
const btnMusic = document.getElementById('play-music');
const audio = document.getElementById('audio-parabens');
btnMusic.addEventListener('click', () => {
    audio.currentTime = 0;
    audio.play();
    btnMusic.classList.add('tocado');
    btnMusic.querySelector('span').textContent = "🎉 Parabéns tocando!";
    setTimeout(()=>btnMusic.querySelector('span').textContent="🎶 Tocar Parabéns 🎶", 7000);
    setTimeout(()=>btnMusic.classList.remove('tocado'), 7000);
});

// ========== PLANETAS CARROSSEL ==========
const planetas = document.querySelectorAll('.planet');
const msgDiv = document.getElementById('planet-message');
let idx = 2; // Começa na Terra

function mostrarPlaneta(i) {
    planetas.forEach((p, n) => {
        p.classList.remove('center');
        if (n === i) p.classList.add('center');
    });
    msgDiv.classList.add('escondido');
}
mostrarPlaneta(idx);

document.getElementById('planet-anterior').onclick = () => {
    idx = (idx - 1 + planetas.length) % planetas.length;
    mostrarPlaneta(idx);
};
document.getElementById('planet-proximo').onclick = () => {
    idx = (idx + 1) % planetas.length;
    mostrarPlaneta(idx);
};
planetas.forEach((planet, i) => {
    planet.addEventListener('click', () => {
        msgDiv.innerHTML = `<b>${planet.dataset.nome}:</b> ${planet.dataset.msg}`;
        msgDiv.classList.remove('escondido');
    });
});

// ========== ESTRELAS DE FUNDO (Canvas) ==========
(function desenharEstrelas() {
    const bg = document.querySelector('.background-stars');
    if (!bg) return;
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.left = '0'; canvas.style.top = '0';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    bg.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    for(let i=0;i<140;i++){
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let r = Math.random() * 1.25 + 0.5;
        ctx.beginPath();
        ctx.arc(x,y,r,0,2*Math.PI);
        ctx.fillStyle = `rgba(255,255,255,${Math.random()*0.4+0.5})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = "#fff";
        ctx.fill();
    }
})();