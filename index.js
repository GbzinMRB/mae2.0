const listaFrases = [
    "Mãe, você é a luz que ilumina meu caminho, o amor que aquece meu coração e a força que me impulsiona a ser melhor a cada dia. Feliz Dia das Mães! 🌸",
    "Mãe, obrigado por cada abraço, cada conselho e cada sorriso. Você é meu maior tesouro! 💕✨",
    "Nenhuma palavra é suficiente para descrever o quanto você é especial para mim. Te amo eternamente, mãe! 💖🌟"
];

const listaImagens = [
    "imagem.jpg",
    "imagem2.jpg",
    "imagem3.jpg",
    "imagem4.jpg",
    "imagem5.jpg"

];

const frase = document.getElementById("frase");
const imagem = document.getElementById("imagem");

let indiceAtual = 0;
let ultimoIndice = listaFrases.length - 1;

// Inicialização
frase.textContent = listaFrases[0];
imagem.src = listaImagens[0];

// Partículas de fundo
particlesJS("particles-canvas", {
    particles: {
        number: { value: 80 },
        color: { value: ["#ff6b9d", "#ff9a9e", "#fecfef"] },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 4, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ff9a9e",
            opacity: 0.3,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true
        }
    }
});

// Função principal
function proximafoto() {
    // Animação de transição
    imagem.style.transform = 'scale(0.9) rotate(-5deg)';
    frase.style.opacity = '0';

    const myAudio = new Audio('musica.mp3'); 
    myAudio.play();
    
    setTimeout(() => {
        if (indiceAtual < ultimoIndice) {
            indiceAtual++;
        } else {
            indiceAtual = 0;
        }
        
        frase.textContent = listaFrases[indiceAtual];
        imagem.src = listaImagens[indiceAtual];
        
        // Reset animações
        imagem.style.transform = 'scale(1)';
        frase.style.opacity = '1';
        
        // Efeito confetti
        createConfetti();
        
        // Som (se navegador permitir)
        playClickSound();
    }, 200);
}

// Mensagem especial
function showLoveMessage() {
    document.getElementById('love-message').classList.remove('hidden');
    createHeartRain();
}

function hideLoveMessage() {
    document.getElementById('love-message').classList.add('hidden');
}

// Efeitos visuais
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createParticle(Math.random() * window.innerWidth, -20);
        }, i * 50);
    }
}

function createHeartRain() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createHeartParticle(Math.random() * window.innerWidth, -50);
        }, i * 30);
    }
}

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.innerHTML = '✨';
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = '20px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '100';
    particle.style.animation = 'fall 3s linear forwards';
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 3000);
}

function createHeartParticle(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
    heart.style.animation = 'heartFall 4s ease-in forwards';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
}

function playClickSound() {
    // Som suave de clique
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAo');
    audio.volume = 0.3;
    audio.play().catch(() => {});
}

// Auto-next após 5 segundos
setInterval(() => {
    proximafoto();
}, 7000);

// Adicionar CSS para animações de partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    @keyframes heartFall {
        to {
            transform: translateY(100vh) rotate(180deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);