const message = `Dear Leonora,

My dearest Leonora, I believe this isn't late haha! I just couldn't let it pass without telling you something. I couldn't afford an expensive letters but instead of doing nothing, I made something unique and of course I made this with pure Love and Sincerity :) Btw, are you wondering what music is playing right now? It's "Nothing by bruno major" I chose it because this song reminds me of you, like literally. >_<

I don’t even know if I tell you this enough, but… there’s just something about your smile, your laugh, and even the little things you do that stick with me. I catch myself thinking about them when I’m alone, and they make me smile without me even noticing, Haha! What I love the most is how we tease and joke around that only us get it, you know?.

Valentine’s Day feels like the perfect reason to be honest with you. For now, I may not have flowers that could show how much I care, and words can’t really explain it either… but I do have my heart, and it’s telling me I want to share it with you. I want to make you laugh, make you feel as special as you are to me, and of course, make a memories that we’ll both remember.

I hope this letter makes you smile, and I hope… maybe, just maybe… you’ll let me be your Valentine this year.

So… will you be my Valentine?`;

// Get elements
const heartButton = document.getElementById('heartButton');
const heartButtonContainer = document.getElementById('heartButtonContainer');
const flyingHeart = document.getElementById('flyingHeart');
const letterEnvelope = document.getElementById('letterEnvelope');
const heartSlot = document.getElementById('heartSlot');
const letterContainer = document.getElementById('letterContainer');
const letterBody = document.getElementById('letterBody');
const bgMusic = document.getElementById('bgMusic');


// Step 1: Show closed envelope
setTimeout(() => {
    letterEnvelope.style.display = 'block';
    setTimeout(() => {
        letterEnvelope.style.opacity = '1';
        letterEnvelope.style.transition = 'opacity 0.8s ease';
    }, 100);
}, 1000);

// Step 2: Heart button click - throw heart into envelope
heartButton.addEventListener('click', function() {
  bgMusic.volume = 1;
 bgMusic.play();
    const buttonRect = heartButton.getBoundingClientRect();
    const slotRect = heartSlot.getBoundingClientRect();
    
    // Position flying heart at button location
    flyingHeart.style.left = buttonRect.left + 'px';
    flyingHeart.style.top = buttonRect.top + 'px';
    flyingHeart.style.display = 'block';
    
    // Hide original button
    heartButtonContainer.style.opacity = '0';
    heartButtonContainer.style.transform = 'scale(0.8)';
    
    // Calculate trajectory
    const deltaX = slotRect.left + slotRect.width / 2 - buttonRect.left - buttonRect.width / 2;
    const deltaY = slotRect.top + slotRect.height / 2 - buttonRect.top - buttonRect.height / 2;
    
    // Animate heart flying to envelope
    setTimeout(() => {
        flyingHeart.style.transition = 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        flyingHeart.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.8) rotate(360deg)`;
        flyingHeart.style.opacity = '1';
    }, 50);
    
    // After heart reaches envelope
    setTimeout(() => {
        // Heart disappears into slot
        flyingHeart.style.transition = 'all 0.3s ease';
        flyingHeart.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0)`;
        flyingHeart.style.opacity = '0';
        
        // Envelope glows
        heartSlot.style.background = 'radial-gradient(circle, rgba(255, 77, 109, 0.3), transparent)';
        heartSlot.style.borderColor = '#ff4d6d';
        heartSlot.style.boxShadow = '0 0 50px rgba(255, 77, 109, 0.6)';
        
        // Open envelope after a moment
        setTimeout(() => {
            openEnvelope();
        }, 800);
    }, 1250);
});

// Step 3: Open envelope and show letter
function openEnvelope() {
    // Envelope opens/fades
    letterEnvelope.style.transition = 'all 1s ease';
    letterEnvelope.style.transform = 'translate(-50%, -50%) scale(1.2)';
    letterEnvelope.style.opacity = '0';
    
    setTimeout(() => {
        letterEnvelope.style.display = 'none';
        heartButtonContainer.style.display = 'none';
        
        // Show letter
        letterContainer.style.display = 'block';
        letterContainer.style.animation = 'letterUnfold 1.2s ease forwards';
        
        // Start typing after letter appears
        setTimeout(() => {
            typeWriter();
        }, 800);
    }, 1000);
}

// Typing effect
let i = 0;
function typeWriter() {
    if (i < message.length) {
        letterBody.textContent += message.charAt(i);
        i++;
        
        const char = message.charAt(i - 1);
        let delay = 40;
        
        if (char === '\n') {
            delay = 200;
        } else if (char === '.' || char === '?' || char === '!') {
            delay = 300;
        } else if (char === ',') {
            delay = 150;
        } else if (char === '…') {
            delay = 400;
        }
        
        setTimeout(typeWriter, delay);
    } else {
        letterBody.classList.add('typing-complete');
    }
}

// Add keyframe for letter unfold
const style = document.createElement('style');
style.innerHTML = `
    @keyframes letterUnfold {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3) rotateX(-90deg);
        }
        50% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(0.7) rotateX(-20deg);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotateX(0);
        }
    }
`;
document.head.appendChild(style);

// Ambient falling petals
function createFloatingPetal() {
    const petal = document.createElement('div');
    petal.style.position = 'fixed';
    petal.style.width = '10px';
    petal.style.height = '15px';
    petal.style.background = 'linear-gradient(to bottom, #ffb3ba, #ff8fa3)';
    petal.style.borderRadius = '50% 50% 0 0';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.top = '-20px';
    petal.style.opacity = '0.6';
    petal.style.pointerEvents = 'none';
    petal.style.zIndex = '5';
    petal.style.animation = `fallPetal ${5 + Math.random() * 5}s linear forwards`;
    
    document.body.appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, 10000);
}

const petalStyle = document.createElement('style');
petalStyle.innerHTML = `
    @keyframes fallPetal {
        0% {
            transform: translateY(0) rotate(0deg) translateX(0);
        }
        100% {
            transform: translateY(100vh) rotate(360deg) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(petalStyle);

setInterval(() => {
    if (Math.random() > 0.7) {
        createFloatingPetal();
    }
}, 2000);

for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        createFloatingPetal();
    }, i * 1000);
}