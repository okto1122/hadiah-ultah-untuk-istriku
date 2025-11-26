// --- Fungsi untuk Membuat Hati yang Jatuh ---
function createHeart() {
    const rainContainer = document.getElementById('loveRain');
    if (!rainContainer) return; 

    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    heart.innerHTML = '❤️'; 

    heart.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 1.5 + 0.8; 
    const duration = Math.random() * 8 + 6; 
    
    heart.style.fontSize = size + 'em';
    heart.style.animationDuration = duration + 's';
    heart.style.opacity = Math.random() * 0.8 + 0.3;
    
    rainContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

let heartInterval;


// --- Fungsi Animasi Reveal (On-Scroll) ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; 

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } 
    }
}

// --- Fungsi Pindah Halaman (Screen Transition) ---
function switchScreen(fromId, toId) {
    const fromScreen = document.getElementById(fromId);
    const toScreen = document.getElementById(toId);
    const audio = document.getElementById('romanticMusic');

    // Fade out
    fromScreen.style.opacity = '0';
    
    setTimeout(() => {
        fromScreen.classList.remove('active'); 
        toScreen.classList.add('active'); 
        toScreen.style.opacity = '1';
        
        if (toId === 'mainContent') {
            // Mulai hujan hati & reveal saat ke halaman utama
            heartInterval = setInterval(createHeart, 300); 
            reveal();
            // Pastikan video berhenti jika kembali dari Proposal Screen
            const videoPlayer = document.getElementById('proposalVideo');
            if (videoPlayer) {
                videoPlayer.pause();
                videoPlayer.currentTime = 0; 
            }
            // Kembalikan volume musik ke normal (1.0)
            audio.volume = 1.0; 
        } else if (toId === 'proposalScreen') {
            // Hentikan hujan hati saat ke halaman lamaran
            clearInterval(heartInterval); 
            
            // --- ANIMASI PROPOSAL LANGSUNG (Fade In & Bounce) ---
            const handOpen = document.getElementById('handOpen');
            const text = document.getElementById('proposalText');
            const videoButton = document.getElementById('playVideoButton');
            const backButton = document.getElementById('backToMain'); 

            // Atur posisi awal (transform) agar animasi masuk terlihat jelas
            handOpen.style.transform = 'scale(0.8)';
            text.style.transform = 'scale(0.8)';
            videoButton.style.transform = 'translateY(20px)';
            backButton.style.transform = 'translateY(20px)';

            // Animasi untuk gambar (handOpen)
            setTimeout(() => {
                handOpen.style.transition = 'opacity 1s ease-out, transform 1s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                handOpen.style.opacity = '1';
                handOpen.style.transform = 'scale(1)';
            }, 100); 

            // Animasi untuk teks (Will you marry me?)
            setTimeout(() => {
                text.style.transition = 'opacity 1s ease-out, transform 1s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                text.style.opacity = '1';
                text.style.transform = 'scale(1)';
                text.classList.add('opened'); 
            }, 300); 

            // Animasi untuk tombol video & tombol kembali
            setTimeout(() => {
                videoButton.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                videoButton.style.opacity = '1';
                videoButton.style.transform = 'translateY(0)'; 
                
                backButton.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                backButton.style.opacity = '1';
                backButton.style.transform = 'translateY(0)';
            }, 1500); 
        }
        
    }, 1500); 
}

// --- Bagian Baru: Audio Ducking ---
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('romanticMusic');
    const videoPlayer = document.getElementById('proposalVideo');

    // Cek apakah elemen audio dan video tersedia
    if (audio && videoPlayer) {
        
        // Atur volume musik latar agar tidak terlalu mengganggu di awal
        audio.volume = 1.0; 
        
        // Event 1: Ketika video mulai diputar (atau dilanjutkan)
        videoPlayer.addEventListener('play', () => {
            // Kecilkan volume musik latar menjadi 5% (0.05) - DIBUAT LEBIH KECIL
            audio.volume = 0.05; 
            console.log("Video diputar, volume musik dikecilkan menjadi 0.05.");
        });

        // Event 2: Ketika video dijeda atau selesai
        videoPlayer.addEventListener('pause', () => {
            // Kembalikan volume musik latar ke normal (1.0)
            audio.volume = 1.0;
            console.log("Video dijeda, volume musik dikembalikan.");
        });

        videoPlayer.addEventListener('ended', () => {
            // Pastikan volume kembali normal setelah selesai
            audio.volume = 1.0; 
            console.log("Video selesai, volume musik dikembalikan.");
        });
    }
});
// --- Akhir Bagian Baru: Audio Ducking ---


// --- Event Listener Tombol Buka (Screen 1 ke 2) ---
document.getElementById('openButton').addEventListener('click', function() {
    const audio = document.getElementById('romanticMusic');

    // 1. Putar Musik
    audio.play()
        .then(() => {
            console.log("Musik berhasil diputar.");
        })
        .catch(error => {
            console.error("Gagal memutar musik secara otomatis:", error);
        });

    // 2. Transisi Halaman
    switchScreen('splashScreen', 'mainContent');
});


// --- Event Listener Tombol Lanjut ke Lamaran (Screen 2 ke 3) ---
document.getElementById('continueToProposal').addEventListener('click', function() {
    switchScreen('mainContent', 'proposalScreen');
});

// --- Event Listener Tombol KEMBALI (Proposal Screen ke Main Content) ---
document.addEventListener('DOMContentLoaded', () => {
    const backButton = document.getElementById('backToMain');
    const audio = document.getElementById('romanticMusic');
    if (backButton) {
        backButton.addEventListener('click', function() {
            switchScreen('proposalScreen', 'mainContent');
            
            // Reset Proposal Screen ke kondisi awal
            document.getElementById('handOpen').style.opacity = '0';
            document.getElementById('handOpen').style.transform = 'scale(0.8)';
            document.getElementById('proposalText').style.opacity = '0';
            document.getElementById('proposalText').style.transform = 'scale(0.8)';
            document.getElementById('proposalText').classList.remove('opened'); 
            document.getElementById('playVideoButton').style.opacity = '0';
            document.getElementById('playVideoButton').style.transform = 'translateY(20px)';
            backButton.style.opacity = '0';
            backButton.style.transform = 'translateY(20px)';
            document.getElementById('proposalVideo').style.display = 'none';

            // Pastikan volume kembali normal saat kembali ke main content
            audio.volume = 1.0; 
        });
    }
});


// --- Event Listener Tombol Video (Screen 3) ---
document.getElementById('playVideoButton').addEventListener('click', function() {
    const videoPlayer = document.getElementById('proposalVideo');
    const videoButton = document.getElementById('playVideoButton');
    const ringBoxContainer = document.querySelector('.ring-box-container'); 
    const handOpen = document.getElementById('handOpen'); 
    const proposalText = document.getElementById('proposalText');
    const backButton = document.getElementById('backToMain'); 

    // 1. Sembunyikan Elemen Lamaran
    ringBoxContainer.style.display = 'none'; 
    handOpen.style.display = 'none'; 
    proposalText.style.display = 'none';
    videoButton.style.display = 'none';
    backButton.style.display = 'none'; 

    // 2. Tampilkan Video Player
    videoPlayer.style.display = 'block';
    
    // 3. Putar Video (Video akan memicu event 'play' untuk mengecilkan volume musik)
    videoPlayer.play()
        .then(() => {
            console.log("Video berhasil diputar.");
        })
        .catch(error => {
            console.error("Gagal memutar video:", error);
            alert("Maaf, video tidak dapat diputar. Pastikan file video_lamaran.mp4 ada di folder assets.");
        });
});


// --- Event Listener Global ---
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);