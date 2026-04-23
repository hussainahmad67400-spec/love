let musicPlaying = false

window.addEventListener('load', () => {
    launchConfetti()
    spawnPetalsBackground()

    const music = document.getElementById('bg-music')
    music.volume = 0.3
    music.play().catch(() => {})
    musicPlaying = true
    document.getElementById('music-toggle').textContent = '🎵'
})

// ======================================================
//  MUSIC
// ======================================================
function toggleMusic() {
    const music = document.getElementById('bg-music')
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🎵'
    }
}

// ======================================================
//  CONFETTI — grand burst
// ======================================================
function launchConfetti() {
    const colors = ['#c084fc', '#e879f9', '#f0abfc', '#fcd34d', '#f9a8d4', '#ffffff', '#818cf8']
    const end = Date.now() + 7000

    // Initial huge burst
    confetti({ particleCount: 200, spread: 130, origin: { x: 0.5, y: 0.2 }, colors, scalar: 1.2 })

    // Star burst at 400ms
    setTimeout(() => confetti({
        particleCount: 80, spread: 80,
        shapes: ['star'], colors,
        origin: { x: 0.5, y: 0.35 }
    }), 400)

    // Side cannons
    const id = setInterval(() => {
        if (Date.now() > end) { clearInterval(id); return }
        confetti({ particleCount: 30, angle: 60,  spread: 50, origin: { x: 0,   y: 0.65 }, colors })
        confetti({ particleCount: 30, angle: 120, spread: 50, origin: { x: 1,   y: 0.65 }, colors })
    }, 320)
}

// ======================================================
//  PETALS BACKGROUND
// ======================================================
const petalSymbols = ['🌸', '✨', '💜', '🌷', '💫', '🦋', '❀', '✦', '🎉', '⭐', '💗']

function spawnPetalsBackground() {
    const bg = document.getElementById('petals-bg')

    function spawn() {
        const el = document.createElement('div')
        el.className = 'petal'
        el.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)]
        el.style.left = `${Math.random() * 100}vw`
        el.style.fontSize = `${0.8 + Math.random() * 1.3}rem`
        el.style.animationDuration = `${5 + Math.random() * 8}s`
        el.style.animationDelay = `${Math.random() * 1.5}s`
        bg.appendChild(el)
        setTimeout(() => el.remove(), 15000)
    }

    for (let i = 0; i < 12; i++) setTimeout(spawn, i * 200)
    setInterval(spawn, 500)
}
