// ======================================================
//  GIF STAGES  (same URLs, mood progression)
// ======================================================
const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"
]

// ======================================================
//  NO BUTTON MESSAGES — English
// ======================================================
const noMessages = [
    "No",
    "Wait... are you serious right now? 🤨",
    "Parkha... come on 🥺",
    "You're literally breaking my heart 😢",
    "Without you I am NOTHING 💔",
    "Please??? I'm begging 😭",
    "Husna... this is your last chance ⚠️",
    "This button is about to run away! 😤",
    "Catch it if you can 😜"
]

// ======================================================
//  YES BUTTON TEASE MESSAGES — English
// ======================================================
const yesTeasePokes = [
    "Hold on — click No first... if you dare 😏",
    "Go on, say no — I dare you to see what happens 👀",
    "Are you scared? Just try hitting No once 😈",
    "Okay fine yes — but what does No do though? 🤫"
]

// ======================================================
//  STATE
// ======================================================
let yesTeasedCount = 0
let noClickCount   = 0
let runawayEnabled = false
let musicPlaying   = true

const catGif = document.getElementById('cat-gif')
const yesBtn = document.getElementById('yes-btn')
const noBtn  = document.getElementById('no-btn')
const music  = document.getElementById('bg-music')

// ======================================================
//  AUTOPLAY MUSIC
// ======================================================
music.muted  = true
music.volume = 0.3
music.play().then(() => {
    music.muted = false
}).catch(() => {
    document.addEventListener('click', () => {
        music.muted = false
        music.play().catch(() => {})
    }, { once: true })
})

// ======================================================
//  FLOATING PETALS BACKGROUND
// ======================================================
const petalSymbols = ['🌸', '✨', '💜', '🌷', '💫', '🦋', '❀', '✦', '❋']
const petalsBg = document.getElementById('petals-bg')

function spawnPetal() {
    const el = document.createElement('div')
    el.className = 'petal'
    el.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)]
    el.style.left            = `${Math.random() * 100}vw`
    el.style.fontSize        = `${0.75 + Math.random() * 1.1}rem`
    el.style.animationDuration = `${7 + Math.random() * 9}s`
    el.style.animationDelay  = `${Math.random() * 2}s`
    el.style.opacity         = '0'
    petalsBg.appendChild(el)
    setTimeout(() => el.remove(), 18000)
}

for (let i = 0; i < 10; i++) setTimeout(spawnPetal, i * 300)
setInterval(spawnPetal, 700)

// ======================================================
//  MUSIC TOGGLE
// ======================================================
function toggleMusic() {
    if (musicPlaying) {
        music.pause()
        musicPlaying = false
        document.getElementById('music-toggle').textContent = '🔇'
    } else {
        music.muted = false
        music.play()
        musicPlaying = true
        document.getElementById('music-toggle').textContent = '🎵'
    }
}

// ======================================================
//  YES BUTTON CLICK
// ======================================================
function handleYesClick() {
    if (!runawayEnabled) {
        const msg = yesTeasePokes[Math.min(yesTeasedCount, yesTeasePokes.length - 1)]
        yesTeasedCount++
        showToast(msg)
        return
    }
    window.location.href = 'yes.html'
}

// ======================================================
//  TOAST
// ======================================================
function showToast(msg) {
    const toast = document.getElementById('tease-toast')
    toast.textContent = msg
    toast.classList.add('show')
    clearTimeout(toast._timer)
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3200)
}

// ======================================================
//  NO BUTTON CLICK
// ======================================================
const noTeaseMsgs = [
    "",
    "Interesting choice... 🫠",
    "Wait you actually said no?? 😭",
    "My heart... it hurts... 💔",
    "There's still time to change your mind!",
    "Okay the button is literally running now 😤💨"
]

function handleNoClick() {
    noClickCount++

    const msgIdx = Math.min(noClickCount, noMessages.length - 1)
    noBtn.textContent = noMessages[msgIdx]

    // Grow Yes button
    const curSize = parseFloat(window.getComputedStyle(yesBtn).fontSize)
    yesBtn.style.fontSize = `${curSize * 1.28}px`
    const padY = Math.min(13 + noClickCount * 4, 55)
    const padX = Math.min(36 + noClickCount * 9, 110)
    yesBtn.style.padding = `${padY}px ${padX}px`

    // Shrink No button
    if (noClickCount >= 2) {
        const nSize = parseFloat(window.getComputedStyle(noBtn).fontSize)
        noBtn.style.fontSize = `${Math.max(nSize * 0.83, 8)}px`
    }

    // Swap GIF
    swapGif(gifStages[Math.min(noClickCount, gifStages.length - 1)])

    // Toast
    if (noClickCount <= 5) showToast(noTeaseMsgs[noClickCount])

    // Enable runaway after 5 clicks
    if (noClickCount >= 5 && !runawayEnabled) {
        enableRunaway()
        runawayEnabled = true
    }
}

// ======================================================
//  GIF SWAP
// ======================================================
function swapGif(src) {
    catGif.style.opacity = '0'
    setTimeout(() => { catGif.src = src; catGif.style.opacity = '1' }, 200)
}

// ======================================================
//  RUNAWAY NO BUTTON
// ======================================================
function enableRunaway() {
    noBtn.addEventListener('mouseover', runAway)
    noBtn.addEventListener('touchstart', runAway, { passive: true })
}

function runAway() {
    const margin = 16
    const maxX = window.innerWidth  - noBtn.offsetWidth  - margin
    const maxY = window.innerHeight - noBtn.offsetHeight - margin
    noBtn.style.position = 'fixed'
    noBtn.style.left     = `${Math.random() * maxX + margin / 2}px`
    noBtn.style.top      = `${Math.random() * maxY + margin / 2}px`
    noBtn.style.zIndex   = '200'
}
