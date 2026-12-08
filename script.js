
// ==========================================
// GUNA BIRTHDAY SURPRISE
// ==========================================

const $ = id => document.getElementById(id);

const config = {
    name: 'Guna',

    photos: [
        'together forever.',
        'Two best friends, unlimited memories.',
        'Some moments become memories, and some memories become everything.',
        'Life is better with you in it.'
    ].map((caption, i) => ({
        caption,
        src: `assets/images/photo-${i + 1}.jpeg`
    })),

    reasons: [
        'You understand my silence and my nonstop talking.',
        'You are my unpaid therapist.',
        'You know all about me and still choose to stay.',
        'Always keep smiling.',
        'You make ordinary days feel special.',
        'I can be completely myself around you.',
        'You make me laugh even when I don’t want to.',
        'You are not just my friend; you are my chosen family.',
        'Every memory with you is precious.',
        'Simply because nobody can replace you, Guna.'
    ],

    letter: `To my dearest Guna, ❤️

Happy Birthday to my favourite person!

I don't know how to express how much you mean to me. Naa life lo enni situations vachina, nuvvu matram eppudu naatho unnav. I'm so lucky to have you in my life.

Thank you for listening to my endless stories, understanding my feelings and supporting me in every situation. Naa sollu antha opikaga vintav, naa craziness ni bharisthav. 😂 Thank you for being there whenever I need you.

With you, I can be myself without any hesitation. Mana silly fights, random conversations, endless laughs and little memories are always special to me. Every little moment with you becomes a beautiful memory.

you are one of the most important people in my life.

On your special day, I wish you endless happiness, love, success, peace and everything your heart desires. Nuvvu korukunna prathidi neeku dorakali. Nee face lo smile eppudu alane undali.

Life may change, people may come and go, and we may become busy with our own lives. But life lo entha busy aina, entha dooram unna, mana friendship matram eppatiki marakudadhu.

I may not promise to solve all your problems, but I promise you will never have to face them alone.

Thank you for being my constant, my comfort person and my best friend.

Inka chaala memories create cheyali, chaala places tiragali, chaala navvukovali, ilane lifelong friends ga undali.

I will never forget how special you are to me. ❤️

Happy Birthday once again, my favourite dopamine! 😂❤️

Love you more than I ever say.

Always with you, just like you've always been with me. 🫂

With lots of love,
Your Best Friend ❤️`
};


// ==========================================
// SCENE NAVIGATION
// ==========================================

let reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

let scene = 'welcome';
let typing;
let photoIndex = 0;
let finalStart = 0;

const scenes = [
    ...document.querySelectorAll('.scene')
];

function motion() {
    document.body.classList.toggle('reduced', reduced);

    $('motion').textContent =
        `Motion: ${reduced ? 'off' : 'on'}`;
}

motion();

$('motion').onclick = () => {
    reduced = !reduced;

    motion();

    if (
        reduced &&
        scene === 'letter' &&
        !$('paper').hidden
    ) {
        finishLetter();
    }
};

function show(id) {
    scene = id;

    document.body.classList.toggle(
        'blossom-screen',
        id === 'videoMemories'
    );

    scenes.forEach(s => {
        s.classList.toggle('active', s.id === id);
    });

    document.body.classList.toggle(
        'night',
        id === 'finale'
    );

    $('progress').textContent =
        `Made with love • ${
            scenes.findIndex(s => s.id === id) + 1
        } / ${scenes.length}`;

    window.scrollTo(0, 0);

    if (id === 'finale') {
        startFinal();
    }
}

document.querySelectorAll('[data-next]')
    .forEach(button => {
        button.onclick = () => {
            show(button.dataset.next);
        };
    });


// ==========================================
// BACKGROUND MUSIC
// ==========================================

let musicOn = false;

const audio = new Audio('assets/music/music.mp3');

audio.loop = true;
audio.volume = 0.35;

let ac;
let melodyTimer;
let musicVersion = 0;

function tone(freq, duration = 0.7, volume = 0.035) {

    if (!ac || !musicOn) return;

    const oscillator = ac.createOscillator();
    const gain = ac.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = freq;

    gain.gain.setValueAtTime(0, ac.currentTime);

    gain.gain.linearRampToValueAtTime(
        volume,
        ac.currentTime + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ac.currentTime + duration
    );

    oscillator.connect(gain).connect(ac.destination);

    oscillator.start();
    oscillator.stop(ac.currentTime + duration);
}

async function setMusic(on) {

    const version = ++musicVersion;

    musicOn = on;

    $('music').textContent =
        on ? '♫ Music on' : '♫ Music off';

    clearInterval(melodyTimer);
    audio.pause();

    if (!on) return;

    try {
        ac ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        await ac.resume();

    } catch {}

    if (version !== musicVersion) return;

    try {
        await audio.play();

        if (version !== musicVersion) {
            audio.pause();
        }

    } catch {

        if (version !== musicVersion) return;

        let i = 0;

        const notes = [
            261.63, 329.63, 392, 523.25,
            440, 392, 329.63, 293.66,
            220, 261.63, 329.63, 440,
            392, 329.63, 293.66, 261.63
        ];

        melodyTimer = setInterval(() => {
            tone(
                notes[i++ % notes.length],
                1.5,
                0.025
            );
        }, 650);
    }
}

$('music').onclick = () => setMusic(!musicOn);


// ==========================================
// SLIDE 1: WELCOME GIFT
// ==========================================

$('open').onclick = () => {

    if ($('open').disabled) return;

    $('open').disabled = true;

    setMusic(true);

    $('gift').classList.add('open');

    confetti();

    setTimeout(() => {
        show('cakeScene');
    }, reduced ? 0 : 950);
};


// ==========================================
// SLIDE 2: BIRTHDAY CAKE
// ==========================================

$('blow').onclick = () => {

    $('cake').classList.add('out');

    $('wish').textContent =
        'May every little wish of yours come true!';

    $('blow').hidden = true;
    $('cut').hidden = false;

    confetti();
};

$('cut').onclick = () => {

    $('cake').classList.add('cut');

    $('cut').hidden = true;
    $('cakeNext').hidden = false;

    confetti();
};


// ==========================================
// SLIDE 3: PHOTO MEMORIES
// ==========================================

config.photos.forEach((photo, i) => {

    const button = document.createElement('button');

    button.className = 'polaroid';

    const img = new Image();

    img.src = photo.src;
    img.alt = `Memory ${i + 1}`;

    const caption = document.createElement('span');

    caption.textContent = photo.caption;

    button.append(img, caption);

    button.onclick = () => {

        $('largePhoto').src = photo.src;

        $('largeCaption').textContent =
            photo.caption;

        $('lightbox').showModal();
    };

    $('photos').append(button);
});

$('closePhoto').onclick = () => {
    $('lightbox').close();
};

function selectPhoto(delta) {

    photoIndex = (
        photoIndex +
        delta +
        config.photos.length
    ) % config.photos.length;

    [...$('photos').children].forEach((button, i) => {

        button.classList.toggle(
            'selected',
            i === photoIndex
        );
    });
}

$('prevPhoto').onclick = () => selectPhoto(-1);

$('nextPhoto').onclick = () => selectPhoto(1);

setInterval(() => {

    if (scene === 'memories' && !reduced) {
        selectPhoto(1);
    }

}, 3500);


// ==========================================
// SLIDE 4: FRIENDSHIP REASONS
// ==========================================

config.reasons.forEach((reason, i) => {

    const button = document.createElement('button');

    button.className = 'reason';

    button.textContent = `💌 ${i + 1} · Open me`;

    button.setAttribute('aria-expanded', 'false');

    button.onclick = () => {

        button.textContent = reason;

        button.classList.add('revealed');

        button.setAttribute(
            'aria-expanded',
            'true'
        );
    };

    $('reasonGrid').append(button);
});


// ==========================================
// SLIDE 5: PERSONAL LETTER
// ==========================================

function finishLetter() {

    clearInterval(typing);

    $('letterText').textContent = config.letter;

    $('skipTyping').hidden = true;
}

$('envelope').onclick = () => {

    $('envelope').hidden = true;
    $('paper').hidden = false;
    $('skipTyping').hidden = false;

    if (reduced) {
        return finishLetter();
    }

    let i = 0;

    typing = setInterval(() => {

        i += 3;

        $('letterText').textContent =
            config.letter.slice(0, i);

        if (i >= config.letter.length) {
            finishLetter();
        }

    }, 22);
};

$('skipTyping').onclick = finishLetter;


// ==========================================
// SLIDE 6: A LITTLE UNIVERSE OF YOU
// ==========================================

const memoryFilms = [

    [
        'beauty of being you',
        'Some frames hold nothing but the beautiful magic of being you.'
    ],

    [
        'Us, Together',
        'A little journey together, forever preserved in my gallery.'
    ],

    [
        'Through Your Eyes',
        'Moments captured by you, memories treasured by me.'
    ],

    [
        'Your Little World',
        'You and the people you love — every frame precious to me'
    ]
];

const filmDialog = $('memoryFilm');
const filmPlayer = $('filmPlayer');

let resumeFilmMusic = false;
let selectedFilm = null;


// ==========================================
// CREATE FOUR PINK CAMERA BUTTONS
// ==========================================

memoryFilms.forEach(([title, caption], i) => {

    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'film-camera';

    button.innerHTML = `
        <span class="camera-shell">
            <span class="camera-lens">▶</span>
        </span>
        <strong></strong>
        <small></small>
    `;

    button.querySelector('strong').textContent =
        title;

    button.querySelector('small').textContent =
        'Film 0' + (i + 1) + ' ♡';

    button.onclick = () => {

        // Camera flash animation

        button.classList.add('flash');

        setTimeout(() => {
            button.classList.remove('flash');
        }, 400);

        // Pause background music

        resumeFilmMusic = musicOn;

        setMusic(false);

        selectedFilm = button;

        // Set video information

        $('filmTitle').textContent = title;

        $('filmCaption').textContent = caption;

        $('filmError').textContent = '';

        // Load selected video

        filmPlayer.src =
            'assets/videos/video' + (i + 1) + '.mp4';

        filmDialog.showModal();

        filmPlayer.play().catch(() => {

            if (!filmPlayer.error) {

                $('filmError').textContent =
                    'Tap play to start your video.';
            }
        });
    };

    $('videoCameras').append(button);
});


// ==========================================
// VIDEO PLAYER CONTROLS
// ==========================================

filmPlayer.addEventListener('error', () => {

    $('filmError').textContent =
        'Video unavailable. Check the MP4 file name in assets/videos.';
});

filmPlayer.addEventListener('playing', () => {

    $('filmError').textContent = '';
});

filmPlayer.addEventListener('ended', () => {

    if (selectedFilm) {

        selectedFilm.classList.add('watched');

        selectedFilm.querySelector('small')
            .textContent = 'Watched ♥';
    }
});

$('closeFilm').onclick = () => {
    filmDialog.close();
};

filmDialog.addEventListener('close', () => {

    filmPlayer.pause();

    filmPlayer.removeAttribute('src');

    filmPlayer.load();

    if (resumeFilmMusic) {
        setMusic(true);
    }

    resumeFilmMusic = false;
});


// ==========================================
// FULL SCREEN FALLING CHERRY BLOSSOM PETALS
// ==========================================

for (let i = 0; i < 65; i++) {

    const bit = document.createElement('span');

    bit.className =
        'blossom-bit ' +
        (
            i % 7 === 0
                ? 'fall-heart'
                : i % 5 === 0
                    ? 'fall-flower'
                    : 'fall-petal'
        );

    bit.textContent =
        i % 7 === 0
            ? '♡'
            : i % 5 === 0
                ? '🌸'
                : '';

    bit.style.left =
        Math.random() * 100 + '%';

    bit.style.setProperty(
        '--size',
        (10 + Math.random() * 17) + 'px'
    );

    bit.style.setProperty(
        '--duration',
        (6 + Math.random() * 9) + 's'
    );

    bit.style.setProperty(
        '--drift',
        (Math.random() * 180 - 90) + 'px'
    );

    bit.style.animationDelay =
        (-Math.random() * 15) + 's';

    $('blossomPetals').append(bit);
}


// ==========================================
// FLOATING HEARTS AND DOODLES
// ==========================================

for (let i = 0; i < 24; i++) {

    const doodle = document.createElement('span');

    doodle.className = 'doodle';

    doodle.textContent =
        ['♡', '✧', '✿', '🦋'][i % 4];

    doodle.style.cssText = `
        left: ${Math.random() * 98}%;
        top: ${Math.random() * 98}%;
        font-size: ${14 + Math.random() * 22}px;
        animation-delay: ${Math.random() * 4}s;
    `;

    document.body.append(doodle);
}


// ==========================================
// SLIDE 7: MAGICAL FIREWORKS
// ==========================================

const colors = [
    '#ffd88e',
    '#ff92c4',
    '#c7a4ff',
    '#83d9ff',
    '#fff5dc'
];

const rand = (a, b) => {
    return a + Math.random() * (b - a);
};

let W;
let H;

let stars = [];
let targets = [];
let particles = [];
let rockets = [];

let lastLaunch = 0;

const sky = $('sky');

const ctx = sky.getContext('2d');


// ==========================================
// CREATE NIGHT SKY
// ==========================================

function size() {

    W = innerWidth;
    H = innerHeight;

    const d = Math.min(devicePixelRatio || 1, 2);

    sky.width = W * d;
    sky.height = H * d;

    ctx.setTransform(d, 0, 0, d, 0, 0);

    stars = Array.from({

        length: Math.min(
            1400,
            Math.floor(W * H / 550)
        )

    }, () => ({

        x: rand(0, W),
        y: rand(0, H * 0.8),
        r: rand(0.3, 1.4),
        p: rand(0, 6.28)

    }));

    const canvas = document.createElement('canvas');

    canvas.width = W;
    canvas.height = H;

    const text = canvas.getContext('2d');

    const fontSize = Math.min(
        W / 10,
        H * 0.11,
        100
    );

    text.font = `bold ${fontSize}px Georgia`;

    text.textAlign = 'center';

    text.fillText(
        'HAPPY BIRTHDAY',
        W / 2,
        H * 0.25,
        W * 0.9
    );

    text.fillText(
        config.name.toUpperCase(),
        W / 2,
        H * 0.25 + fontSize * 1.12,
        W * 0.85
    );

    const data =
        text.getImageData(0, 0, W, H).data;

    targets = [];

    const step = W < 600 ? 3 : 4;

    for (let y = 0; y < H * 0.47; y += step) {

        for (let x = 0; x < W; x += step) {

            if (data[(y * W + x) * 4 + 3] > 130) {

                targets.push({

                    x,
                    y,

                    sx: rand(0, W),

                    sy: rand(H * 0.55, H * 0.9),

                    p: rand(0, 6.28),

                    c: colors[
                        Math.random() < 0.65 ? 0 : 1
                    ]
                });
            }
        }
    }
}

addEventListener('resize', size);

size();


// ==========================================
// START FIREWORKS
// ==========================================

function startFinal() {

    finalStart = performance.now();

    particles = [];
    rockets = [];

    lastLaunch = 0;

    $('finalMessage').textContent = '';

    $('replay').hidden = true;

    $('restart').hidden = true;
}


// ==========================================
// FIREWORK PARTICLES
// ==========================================

function burst(x, y, shape) {

    const color = colors[
        Math.floor(rand(0, colors.length))
    ];

    for (let i = 0; i < 90; i++) {

        let angle = i / 90 * Math.PI * 2;

        let velocity = rand(0.8, 3.8);

        let vx = Math.cos(angle) * velocity;

        let vy = Math.sin(angle) * velocity;

        // Heart-shaped fireworks

        if (shape === 1) {

            vx =
                16 * Math.sin(angle) ** 3 * 0.22;

            vy = -(
                13 * Math.cos(angle) -
                5 * Math.cos(2 * angle) -
                2 * Math.cos(3 * angle) -
                Math.cos(4 * angle)
            ) * 0.22;
        }

        // Flower-shaped fireworks

        if (shape === 2) {

            velocity =
                2.5 + 1.2 * Math.cos(5 * angle);

            vx = Math.cos(angle) * velocity;

            vy = Math.sin(angle) * velocity;
        }

        particles.push({

            x,
            y,
            vx,
            vy,

            life: rand(55, 100),

            color
        });
    }

    tone(90, 0.35, 0.018);
}


// ==========================================
// FINAL BIRTHDAY MESSAGES
// ==========================================

const messages = [

    "Of all the stars in the sky, I'm lucky to have you in my life.",

    "There's still so much space in my gallery for all the memories we haven't made yet..",

    "Happy Birthday, Guna. Here's to many more years of friendship, laughter and beautiful memories. ❤️"
];

let prev = 0;


// ==========================================
// FIREWORKS ANIMATION LOOP
// ==========================================

function frame(now) {

    requestAnimationFrame(frame);

    if (scene !== 'finale') return;

    const elapsed = (now - finalStart) / 1000;

    const dt = Math.min(
        2,
        (now - prev) / 16.67 || 1
    );

    prev = now;

    ctx.clearRect(0, 0, W, H);

    // Twinkling stars

    for (const star of stars) {

        ctx.globalAlpha = reduced
            ? 0.65
            : 0.35 + 0.55 * (
                0.5 +
                0.5 * Math.sin(now * 0.001 + star.p)
            );

        ctx.fillStyle = '#fff1dc';

        ctx.beginPath();

        ctx.arc(star.x, star.y, star.r, 0, 7);

        ctx.fill();
    }

    ctx.globalAlpha = 1;

    // Crescent moon

    ctx.save();

    ctx.translate(W * 0.84, H * 0.13);

    ctx.shadowBlur = 20;

    ctx.shadowColor = '#ffe9ad';

    ctx.fillStyle = '#fff0bd';

    ctx.beginPath();

    ctx.arc(
        0, 0,
        Math.min(W, H) * 0.047,
        0, 7
    );

    ctx.arc(
        10, -8,
        Math.min(W, H) * 0.043,
        0, 7, true
    );

    ctx.fill('evenodd');

    ctx.restore();

    // Launch fireworks

    if (
        !reduced &&
        elapsed > 1 &&
        now - lastLaunch > (elapsed > 8 ? 1800 : 750)
    ) {

        lastLaunch = now;

        rockets.push({

            x: rand(W * 0.1, W * 0.9),

            y: H * 0.82,

            ty: rand(H * 0.1, H * 0.43),

            shape: Math.floor(rand(0, 3))
        });
    }

    // Rocket movement

    for (let i = rockets.length - 1; i >= 0; i--) {

        const rocket = rockets[i];

        ctx.strokeStyle = '#ffd88e';

        ctx.beginPath();

        ctx.moveTo(rocket.x, rocket.y + 25);

        ctx.lineTo(rocket.x, rocket.y);

        ctx.stroke();

        rocket.y -= 7 * dt;

        if (rocket.y < rocket.ty) {

            burst(
                rocket.x,
                rocket.y,
                rocket.shape
            );

            rockets.splice(i, 1);
        }
    }

    // Firework explosions

    for (let i = particles.length - 1; i >= 0; i--) {

        const particle = particles[i];

        particle.life -= dt;

        if (particle.life <= 0) {

            particles.splice(i, 1);

            continue;
        }

        particle.vy += 0.025 * dt;

        particle.x += particle.vx * dt;

        particle.y += particle.vy * dt;

        ctx.globalAlpha =
            Math.min(1, particle.life / 35);

        ctx.strokeStyle = particle.color;

        ctx.lineWidth = 1.5;

        ctx.beginPath();

        ctx.moveTo(
            particle.x - particle.vx * 3,
            particle.y - particle.vy * 3
        );

        ctx.lineTo(
            particle.x,
            particle.y
        );

        ctx.stroke();
    }

    ctx.globalAlpha = 1;

    // Form HAPPY BIRTHDAY GUNA in the sky

    if (elapsed > 4 || reduced) {

        const k = reduced
            ? 1
            : Math.min(1, (elapsed - 4) / 4);

        const ease = 1 - (1 - k) ** 3;

        for (const particle of targets) {

            ctx.globalAlpha =
                0.65 +
                0.35 *
                Math.sin(
                    now * 0.003 + particle.p
                ) ** 2;

            ctx.fillStyle = particle.c;

            ctx.fillRect(

                particle.sx +
                (particle.x - particle.sx) * ease,

                particle.sy +
                (particle.y - particle.sy) * ease,

                1.9,
                1.9
            );
        }

        ctx.globalAlpha = 1;
    }

    // Display final emotional messages

    const index = reduced
        ? 2
        : elapsed < 9
            ? -1
            : elapsed < 15
                ? 0
                : elapsed < 21
                    ? 1
                    : 2;

    const message = messages[index] || '';

    if ($('finalMessage').textContent !== message) {

        $('finalMessage').textContent = message;
    }

    $('replay').hidden = index !== 2;

    $('restart').hidden = index !== 2;
}

requestAnimationFrame(frame);

$('replay').onclick = startFinal;

$('restart').onclick = () => {
    location.reload();
};


// ==========================================
// CONFETTI ANIMATION
// ==========================================

function confetti() {

    if (reduced) return;

    const canvas = $('confetti');

    const context = canvas.getContext('2d');

    canvas.width = innerWidth;

    canvas.height = innerHeight;

    const bits = Array.from({

        length: 120

    }, () => ({

        x: rand(0, canvas.width),

        y: rand(-canvas.height, 0),

        v: rand(3, 8),

        color: colors[
            Math.floor(rand(0, 5))
        ]
    }));

    let n = 0;

    function tick() {

        context.clearRect(
            0, 0,
            canvas.width,
            canvas.height
        );

        if (++n > 180) return;

        for (const bit of bits) {

            bit.y += bit.v;

            context.fillStyle = bit.color;

            context.fillRect(
                bit.x,
                bit.y,
                6,
                10
            );
        }

        requestAnimationFrame(tick);
    }

    tick();
}
