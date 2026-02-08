const whatis = ["perfect", "cute", "GORGEOUS", "marvelous", "amazing", "my security",
    "smart", "the best", "my soulmate", "in love (with meee)", "kind", "my one and only",
    "the reason I get up happy", "beautiful", "the one who takes care of me", "simply everything to me",
    "my world", "my sunshine", "the one who makes my heart skip a beat", "my forever and always",
    "the love of my life", "my partner in crime hehehehe", "the one who completes me", "my better half",
    "my best friend", "fun", "funny", "amorous", "the best companion", 
]

const roulleteAudio = new Audio("SpinningWheel.mp3");
roulleteAudio.preload = "auto";

document.body.addEventListener("click", function() {
    document.body.style.pointerEvents = "none";
    roulleteAudio.currentTime = 0;
    roulleteAudio.play();
    document.getElementsByClassName("heart")[0].animate([
        { transform: 'translate(-40%, -40%) rotate(-45deg)' },
        { transform: 'translate(-40%, -40%) rotate(3195deg)' }
    ], {
        duration: 2300,
        easing: 'ease-out',
        fill: 'forwards'
    });
    document.getElementsByClassName("heart")[1].animate([
        { transform: 'translate(40%, -40%) rotate(45deg)' },
        { transform: 'translate(40%, -40%) rotate(-3195deg)' }
    ], {
        duration: 2300,
        easing: 'ease-out',
        fill: 'forwards'
    });

    for (let i = 0; i < 100; i++) {
        setTimeout(function() {
            const randomIndex = Math.floor(Math.random() * whatis.length);
            document.getElementsByClassName("whatsmylove")[0].textContent = whatis[randomIndex];
        }, 20*i);
    }
    const randomIndex = Math.floor(Math.random() * whatis.length);
    document.getElementsByClassName("whatsmylove")[0].textContent = whatis[randomIndex];
    setTimeout(function() {
        document.body.style.pointerEvents = "auto";
    }, roulleteAudio.duration * 1000);
});