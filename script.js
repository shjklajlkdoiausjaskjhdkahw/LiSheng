// DOM元素
const loadingScreen = document.getElementById('loading-screen');
const mainPage = document.getElementById('main-page');
const countdown = document.getElementById('countdown');
const backgroundMusic = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');
const currentSong = document.querySelector('.current-song');
const trickButton = document.getElementById('trick-button');
const trickPopup = document.getElementById('trick-popup');
const closePopup = document.getElementById('close-popup');
const friendshipButton = document.getElementById('friendship-button');
const friendshipPopup = document.getElementById('friendship-popup');
const confettiContainer = document.getElementById('confetti-container');

// 音乐URL
const funnyMusicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
const sweetMusicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';
let isFunnyMusic = true;

// 加载页倒计时
function startCountdown() {
    let count = 3;
    countdown.textContent = count;
    
    const timer = setInterval(() => {
        count--;
        countdown.textContent = count;
        
        if (count <= 0) {
            clearInterval(timer);
            // 切换到主页面
            loadingScreen.classList.add('hidden');
            mainPage.classList.remove('hidden');
        }
    }, 1000);
}

// 音乐切换
function toggleMusic() {
    if (isFunnyMusic) {
        // 切换到温情音乐
        backgroundMusic.src = sweetMusicUrl;
        currentSong.textContent = '正在播放：《祝你生日快乐》钢琴版';
        musicToggle.textContent = '点击打开噪音（切换到魔性BGM）';
        isFunnyMusic = false;
    } else {
        // 切换到搞怪音乐
        backgroundMusic.src = funnyMusicUrl;
        currentSong.textContent = '正在播放：《小星星》魔性版';
        musicToggle.textContent = '点击关闭噪音（切换到感人BGM）';
        isFunnyMusic = true;
    }
    backgroundMusic.play();
}

// 页面抖动效果
function shakePage() {
    document.body.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

// 创建彩带效果
function createConfetti() {
    const colors = ['#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#FF00FF', '#FFFF'];
    const confettiCount = 200;
    
    confettiContainer.classList.remove('hidden');
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // 随机颜色
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机位置
        confetti.style.left = Math.random() * 100 + 'vw';
        
        // 随机大小
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        // 随机动画持续时间
        const duration = Math.random() * 5 + 3;
        confetti.style.animationDuration = duration + 's';
        
        // 随机动画延迟
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        confettiContainer.appendChild(confetti);
    }
    
    // 3秒后清除彩带
    setTimeout(() => {
        confettiContainer.innerHTML = '';
        confettiContainer.classList.add('hidden');
    }, 3000);
}

// 故障文字效果增强
function enhanceGlitchEffect() {
    const glitchTexts = document.querySelectorAll('.glitch-text');
    
    glitchTexts.forEach(text => {
        text.addEventListener('mouseenter', () => {
            text.style.animation = 'glitch 0.3s infinite';
        });
        
        text.addEventListener('mouseleave', () => {
            text.style.animation = 'glitch 1s infinite';
        });
    });
}

// 弹出音效（模拟）
function playPopupSound() {
    // 创建一个简单的蜂鸣音效
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(400, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// 放屁音效（模拟）
function playFartSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// 初始化事件监听器
function initEventListeners() {
    // 音乐切换按钮
    musicToggle.addEventListener('click', toggleMusic);
    
    // 搞怪按钮
    trickButton.addEventListener('click', () => {
        shakePage();
        playFartSound();
        trickPopup.classList.remove('hidden');
    });
    
    // 关闭弹窗按钮
    closePopup.addEventListener('click', () => {
        trickPopup.classList.add('hidden');
    });
    
    // 友谊按钮
    friendshipButton.addEventListener('click', () => {
        createConfetti();
        playPopupSound();
        friendshipPopup.classList.remove('hidden');
        
        // 3秒后关闭友谊弹窗
        setTimeout(() => {
            friendshipPopup.classList.add('hidden');
        }, 3000);
    });
    
    // 点击弹窗外部关闭弹窗
    window.addEventListener('click', (e) => {
        if (e.target === trickPopup) {
            trickPopup.classList.add('hidden');
        }
        if (e.target === friendshipPopup) {
            friendshipPopup.classList.add('hidden');
        }
    });
}

// 页面加载完成后初始化
window.addEventListener('load', () => {
    startCountdown();
    initEventListeners();
    enhanceGlitchEffect();
    
    // 添加CSS关键帧动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            50% { transform: translateX(5px); }
            75% { transform: translateX(-5px); }
        }
    `;
    document.head.appendChild(style);
});

// 防止背景音乐被自动暂停
window.addEventListener('click', () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play().catch(error => {
            console.log('音乐播放被阻止:', error);
        });
    }
});