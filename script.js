
/* OUR LITTLE UNIVERSE — CUSTOMIZE YOUR STORY HERE.
   Replace sample photos with full image URLs or relative paths (e.g. photos/us.jpg).
   Dates, captions, answers and letters are examples, not your real memories.
   No information is stored: checklists and game choices reset on refresh.
   This is a public romantic experience, NOT secure storage for private content. */

const CONFIG = {
  girlfriendName: 'Chiku ❤️',
  yourName: 'Yours, always',
  heroPhoto: '',
  musicUrl: 'music/Perfect.mp3',
  instagram: { username: '', url: '' },
  snapchat: { username: '', url: '' },
  proposalMessage: 'Will you be mine forever?',
  photos: [],
  timelinePhotos: [],

  memories: 

[
  {
    date: 'HER LITTLE MAGIC',
    title: 'The Beauty in Simplicity',
    description: 'No filters, no perfection needed. Just you, being effortlessly beautiful.'
  },
  {
    date: 'THAT CUTE SIDE',
    title: 'A Little Too Adorable',
    description: 'Those little expressions, that innocent smile, and a cuteness I can never get enough of.'
  },
  {
    date: 'ELEGANCE REDEFINED',
    title: 'Pretty in Every Way',
    description: "There's something about you that makes even the simplest moments look like a beautiful memory."
  },
  {
    date: 'HER OWN WORLD',
    title: 'My Favourite View',
    description: "The way you carry yourself, the way you smile — there's no one quite like you."
  },
  {
    date: 'THE ONE AND ONLY',
    title: "A Face I'll Never Get Tired Of",
    description: "I could look at a thousand pictures, but somehow my eyes would always search for yours."
  }
],


  reasons: [
    'Your beautiful smile.',
    'Your cute little tantrums.',
    'The sound of your voice.',
    'The way you understand me.',
    'Your beautiful heart.',
    'You make everything better.',
    'Your laugh is my favourite song.',
    'You make ordinary days special.',
    'The way you care for people.',
    'You feel like home to me.',
    'The way your eyes light up.',
    'You are wonderfully, completely you.'
  ],

  questions: [
    { question: 'What is my favourite way to spend an evening?', answers: ['A big party', 'A quiet walk with you', 'Working late'], correct: 1 },
    { question: 'What makes me smile the most?', answers: ['Your laugh', 'My alarm clock', 'A rainy commute'], correct: 0 },
    { question: 'Where would I take you on a dream date?', answers: ['The office', 'A traffic jam', 'A sunset picnic'], correct: 2 },
    { question: 'What is my favourite notification?', answers: ['A delivery update', 'A message from you', 'A software update'], correct: 1 },
    { question: 'Who would I choose in every lifetime?', answers: ['You, always you', 'Someone else', 'I cannot decide'], correct: 0 }
  ],

  openWhen: [
    { label: 'You miss me', message: 'Close your eyes for a second. Imagine my hand in yours. Wherever I am, there is a little part of me that is always right there with you. I miss you too, more than these words can say.' },
    { label: "You're sad", message: "You don't have to make everything okay today. You don't have to be brave every minute. Let me sit beside you, even through these words. I love you on the hard days just as much as the beautiful ones." },
    { label: "You're angry", message: 'Take your time. Your feelings matter, and I want to listen, not win. When you are ready, we can talk, with kindness, and find our way back to each other.' },
    { label: 'You need a hug', message: 'Consider this a very long, very warm hug. The kind where you can let your shoulders drop and just breathe. You are loved. You are enough. I am so glad you exist.' },
    { label: "You can't sleep", message: 'Let the day go, my love. Nothing needs fixing at this hour. Think of a quiet sky, a warm blanket, and us watching the stars. Sweet dreams. I will see you in the morning.' }
  ],

  heartSurprises: [
    'If home were a person, it would be you. ♡',
    'One day, a sunset picnic. Just us, no clocks, no hurry. ♡',
    'My favourite future has your hand in mine. ♡'
  ],

  bucketList: [
    'Watch sunsets together',
    'Travel to beautiful places',
    'Go on midnight drives',
    'Explore new cities',
    'Try new restaurants',
    'Take thousands of pictures',
    'Celebrate every birthday',
    'Make countless memories'
  ],

  secretNotes: [
    'The little things you do stay with me long after the moment ends.',
    'You are the first person I want to tell when something good happens.',
    'My favourite memory is any moment when we forget the time together.',
    'Here is my Passwords Baby'
  ],

  letter: "I don't think there was one single moment when I fell for you. I think it happened in all the little ones. In your laugh, in the way you listen, in the ordinary days that somehow feel extraordinary with you.\n\nYou have become my favourite hello and my hardest goodbye. The person I look for in a room. The one I want beside me for the big adventures and the quiet Sunday mornings.\n\nI can't promise that every day will be perfect. But I can promise to keep choosing kindness, to listen, to laugh with you, and to love the wonderfully real person you are.\n\nAnd if life is a collection of little moments, I want to collect as many as I can with you."
};

/* PHOTO PATHS */

const HERO_PHOTO = "photos/chiku-hero.jpg";

const TIMELINE_PHOTO_FILES = [
  ['chiku-memory-1.jpg', 'center 40%'],
  ['chiku-memory-2.jpg', 'center 18%'],
  ['chiku-memory-3.jpg', 'center 22%'],
  ['chiku-memory-4.jpg', '72% 45%'],
  ['chiku-memory-5.jpg', 'center 70%']
];

const TIMELINE_PHOTOS = TIMELINE_PHOTO_FILES.map(
  ([file, focus]) => ({
    url: 'photos/' + file,
    focus
  })
);

const GALLERY_PHOTO_FILES = [
  ['chiku-gallery-1.jpg', 'center 65%'],
  ['chiku-gallery-2.jpg', 'center 65%'],
  ['chiku-gallery-3.jpg', 'center 25%'],
  ['chiku-gallery-4-upright.jpg', 'center 50%']
];

const GALLERY_PHOTOS = [
  { caption: 'That look you give me ♡', category: 'Your beautiful smile' },
  { caption: 'Sunlight found you first', category: 'My favourite pictures' },
  { caption: 'Your favourite colour, on you', category: 'Cute moments' },
  { caption: 'A little filter, a lot of you', category: 'Our memories' }
].map((photo, index) => {
  const [file, focus] = GALLERY_PHOTO_FILES[index];

  return {
    ...photo,
    focus,
    url: 'photos/' + file
  };
});

if (!CONFIG.heroPhoto) CONFIG.heroPhoto = HERO_PHOTO;
if (!CONFIG.timelinePhotos.length) CONFIG.timelinePhotos = TIMELINE_PHOTOS;
if (!CONFIG.photos.length) CONFIG.photos = GALLERY_PHOTOS;

const $ = (selector) => document.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const escapeHtml = value =>
  String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));

const safeUrl = value => {
  try {
    const url = new URL(value, document.baseURI);
    return ['https:', 'http:', 'file:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
};

$('#hero-photo').src = safeUrl(CONFIG.heroPhoto);
$('.welcome-note').textContent = 'Hey ' + CONFIG.girlfriendName + ',';
$('#signature').textContent = CONFIG.yourName;
$('#letter-greeting').textContent = CONFIG.girlfriendName + ',';

if (CONFIG.proposalMessage !== 'Will you be mine forever?') {
  $('#proposal-question').textContent = CONFIG.proposalMessage;
}

const timelinePhoto = index => {
  const photos = CONFIG.timelinePhotos.length
    ? CONFIG.timelinePhotos
    : CONFIG.photos.map(photo => ({ url: photo.url }));

  const value = photos[index % photos.length];
  const entry = typeof value === 'string' ? { url: value } : (value || {});

  return {
    url: safeUrl(entry.url || ''),
    focus: typeof entry.focus === 'string' ? entry.focus : ''
  };
};

$('#timeline').innerHTML = CONFIG.memories.map((memory, index) => {
  const photo = timelinePhoto(index);

  return `<article class="timeline-card">
    <span class="timeline-marker">${index === 4 ? '♡' : '✧'}</span>
    <img src="${escapeHtml(photo.url)}" width="190" height="147"
    loading="lazy" alt="${escapeHtml(CONFIG.girlfriendName + ' — ' + memory.title)}"
    ${photo.focus ? `style="object-position:${escapeHtml(photo.focus)}"` : ''}>
    <div>
      <span class="timeline-date">${escapeHtml(memory.date)}</span>
      <h3>${escapeHtml(memory.title)}</h3>
      <p>${escapeHtml(memory.description)}</p>
    </div>
  </article>`;
}).join('');

function renderGallery(category = 'All moments') {
  $('#gallery-grid').innerHTML = CONFIG.photos
    .filter(photo => category === 'All moments' || photo.category === category)
    .map(photo => `<button class="gallery-photo"
      aria-label="View photo: ${escapeHtml(photo.caption)}">
      <img src="${escapeHtml(safeUrl(photo.url))}"
      alt="${escapeHtml(photo.caption)}"
      ${typeof photo.focus === 'string' && photo.focus ? `style="object-position:${escapeHtml(photo.focus)}"` : ''}
      width="400" height="500" loading="lazy">
      <span>${escapeHtml(photo.caption)}</span>
    </button>`).join('');

  document.querySelectorAll('.gallery-photo').forEach(button =>
    button.addEventListener('click', () =>
      openModal(`<img src="${escapeHtml(button.querySelector('img').src)}"
      alt="${escapeHtml(button.querySelector('img').alt)}">
      <p class="handwritten" style="text-align:center">${escapeHtml(button.textContent)}</p>`)
    )
  );
}

renderGallery();

document.querySelectorAll('[data-category]').forEach(button => {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));

  button.addEventListener('click', () => {
    document.querySelectorAll('[data-category]').forEach(tab => {
      tab.classList.remove('active');
      tab.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    renderGallery(button.dataset.category);
  });
});

$('#reasons-grid').innerHTML = CONFIG.reasons.map((reason, index) =>
  `<button class="reason-card" aria-label="Reveal reason ${index + 1}" aria-pressed="false">
    <span class="reason-number">NO. ${String(index + 1).padStart(2, '0')}</span>
    <span class="reason-heart">♡</span>
    <span class="reason-hint">TAP TO REVEAL</span>
  </button>`
).join('');

document.querySelectorAll('.reason-card').forEach((button, index) =>
  button.addEventListener('click', () => {
    const flipped = button.classList.toggle('flipped');
    button.setAttribute('aria-pressed', String(flipped));
    button.querySelector('.reason-heart').textContent = flipped ? CONFIG.reasons[index] : '♡';
    button.querySelector('.reason-hint').textContent = flipped ? 'A LITTLE TRUTH' : 'TAP TO REVEAL';
  })
);

const modal = $('#modal');
let modalTrigger = null;

function openModal(html) {
  modalTrigger = document.activeElement;
  $('#modal-content').innerHTML = html;
  modal.showModal();
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.close();
}

$('.modal-close').addEventListener('click', closeModal);

modal.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  modalTrigger?.focus();
});

modal.addEventListener('click', event => {
  if (event.target === modal) {
    const box = modal.getBoundingClientRect();

    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    ) closeModal();
  }
});

$('#envelopes').innerHTML = CONFIG.openWhen.map((note, index) =>
  `<button class="envelope" data-note="${index}"
  aria-label="Open when ${escapeHtml(note.label.toLowerCase())}">
  <span class="envelope-heart">♡</span>
  <span>${escapeHtml(note.label)}</span>
  </button>`
).join('');

document.querySelectorAll('[data-note]').forEach(button =>
  button.addEventListener('click', () => {
    const note = CONFIG.openWhen[Number(button.dataset.note)];

    openModal(`
      <span class="section-kicker">A LITTLE LETTER, JUST FOR YOU</span>
      <h2>Open when ${escapeHtml(note.label.toLowerCase())}</h2>
      <p class="handwritten">${escapeHtml(note.message)}</p>
      <p class="handwritten" style="margin-top:20px;color:var(--primary)">
      ${escapeHtml(CONFIG.yourName)} ♡</p>
    `);
  })
);

let questionIndex = 0, quizScore = 0;

function showQuestion() {
  const question = CONFIG.questions[questionIndex];

  if (!question) {
    openModal(`
      <span class="section-kicker">YOU KNOW MY HEART</span>
      <h2>${quizScore === CONFIG.questions.length ? 'A perfect little match. ♡' : 'My favourite teammate. ♡'}</h2>
      <p>You got ${quizScore} out of ${CONFIG.questions.length} right.
      ${quizScore === CONFIG.questions.length ? 'You know me so well!' : 'The best part? We have a lifetime to learn each other.'}</p>
      <button class="outline-button" id="restart-quiz">Play again ↗</button>
    `);

    $('#restart-quiz').addEventListener('click', startQuiz);
    return;
  }

  openModal(`
    <span class="section-kicker">QUESTION ${questionIndex + 1} OF ${CONFIG.questions.length} · SAMPLE QUIZ</span>
    <div class="quiz-progress" role="progressbar"
    aria-label="Quiz progress" aria-valuenow="${questionIndex}"
    aria-valuemin="0" aria-valuemax="${CONFIG.questions.length}">
    <span style="width:${questionIndex / CONFIG.questions.length * 100}%"></span>
    </div>
    <h2>${escapeHtml(question.question)}</h2>
    <div class="quiz-answers">
      ${question.answers.map((answer, index) =>
        `<button data-answer="${index}">${escapeHtml(answer)}</button>`
      ).join('')}
    </div>
  `);

  document.querySelectorAll('[data-answer]').forEach(button =>
    button.addEventListener('click', () => {
      if (Number(button.dataset.answer) === question.correct) quizScore++;
      questionIndex++;
      modal.close();
      showQuestion();
    })
  );
}

function startQuiz() {
  questionIndex = 0;
  quizScore = 0;
  if (modal.open) modal.close();
  showQuestion();
}

$('#start-quiz').addEventListener('click', startQuiz);

document.querySelectorAll('[data-heart]').forEach(button =>
  button.addEventListener('click', () => {
    $('#heart-result').textContent = CONFIG.heartSurprises[Number(button.dataset.heart)];
  })
);

const canvas = $('#scratch');
const ctx = canvas.getContext('2d');
let scratching = false, scratchMoves = 0;

if (ctx) {
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent');
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary');
  ctx.font = '22px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('A little mystery ♡', 180, 76);

  canvas.addEventListener('pointerdown', event => {
    scratching = true;
    canvas.setPointerCapture(event.pointerId);
    scratchAt(event);
  });

  canvas.addEventListener('pointermove', event => {
    if (scratching) scratchAt(event);
  });

  canvas.addEventListener('pointerup', () => scratching = false);
  canvas.addEventListener('pointercancel', () => scratching = false);
}

function scratchAt(event) {
  const box = canvas.getBoundingClientRect();

  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();

  ctx.arc(
    (event.clientX - box.left) * canvas.width / box.width,
    (event.clientY - box.top) * canvas.height / box.height,
    25, 0, Math.PI * 2
  );

  ctx.fill();

  if (++scratchMoves > 35) revealScratch();
}

function revealScratch() {
  canvas.hidden = true;
  $('#reveal-scratch').textContent = 'A little truth, just for you ♡';
}

$('#reveal-scratch').addEventListener('click', revealScratch);

const completed = new Set();

$('#bucket-list').innerHTML = CONFIG.bucketList.map((item, index) =>
  `<button class="bucket-item" data-bucket="${index}" aria-pressed="false">
    <span class="check-box" aria-hidden="true"></span>
    <span class="bucket-text">${escapeHtml(item)}</span>
  </button>`
).join('');

function updateBucketProgress() {
  $('#bucket-progress').textContent =
    `${completed.size} of ${CONFIG.bucketList.length} little adventures, checked together. (Resets on refresh.)`;
}

updateBucketProgress();

document.querySelectorAll('[data-bucket]').forEach(button =>
  button.addEventListener('click', () => {
    const index = Number(button.dataset.bucket);

    if (completed.has(index)) completed.delete(index);
    else completed.add(index);

    const checked = completed.has(index);

    button.classList.toggle('completed', checked);
    button.setAttribute('aria-pressed', String(checked));
    button.querySelector('.check-box').textContent = checked ? '✓' : '';

    updateBucketProgress();
  })
);

$('#open-vault').addEventListener('click', () => {
  const links = [
    ['Instagram', CONFIG.instagram],
    ['Snapchat', CONFIG.snapchat]
  ]
    .filter(([, profile]) => profile.url && safeUrl(profile.url))
    .map(([name, profile]) =>
      `<a href="${escapeHtml(safeUrl(profile.url))}"
      target="_blank" rel="noopener noreferrer">
      ${name} ${escapeHtml(profile.username)} ↗</a>`
    ).join('');

  openModal(`
  <span class="section-kicker">ONLY FOR YOUR EYES ♡</span>
  <h2>Our little secret corner.</h2>
  ${CONFIG.secretNotes.map(note =>
    `<p class="handwritten" style="margin:17px 0">${escapeHtml(note)}</p>`
  ).join('')}
  <div class="social-links">${links}</div>

  <div class="sample-note" style="text-align:center; margin-top:20px;">
    <p>Instagram ♡</p>
    <p>Username - gauravgarg04</p>
    <p>Password - Prerav@1104</p>
  </div>
`);
});

let letterTimer = null;

$('#open-letter').addEventListener('click', () => {
  $('#open-letter').setAttribute('aria-expanded', 'true');
  $('#open-letter').hidden = true;
  $('#open-letter').style.display = 'none';
  $('#love-letter').hidden = false;

  const text = $('#letter-text');

  if (reducedMotion) {
    text.textContent = CONFIG.letter;
  } else {
    let index = 0;

    letterTimer = setInterval(() => {
      index += 6;
      text.textContent = CONFIG.letter.slice(0, index);

      if (index >= CONFIG.letter.length) clearInterval(letterTimer);
    }, 15);
  }

  $('#love-letter').scrollIntoView({
    behavior: reducedMotion ? 'instant' : 'smooth',
    block: 'center'
  });
});

$('.menu-toggle').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');

  $('.menu-toggle').setAttribute('aria-expanded', String(open));
  $('.menu-toggle').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('nav a').forEach(link =>
  link.addEventListener('click', () => {
    $('nav').classList.remove('open');
    $('.menu-toggle').setAttribute('aria-expanded', 'false');
    $('.menu-toggle').setAttribute('aria-label', 'Open navigation');
  })
);

$('#enter').addEventListener('click', () => {
  $('.welcome-note').textContent = 'To my favourite person,';

  if (CONFIG.girlfriendName !== 'My favourite person') {
    $('.welcome-note').textContent = 'To ' + CONFIG.girlfriendName + ',';
  }

  $('#enter').innerHTML = 'Explore our story <span>♡</span><span class="button-arrow">↓</span>';

  $('#story').scrollIntoView({
    behavior: reducedMotion ? 'instant' : 'smooth'
  });
});

$('#think').addEventListener('click', () => {
  $('#think-message').textContent =
    'Take all the time you need. I can make us a cup of tea while you think. ♡';
});

/* CELEBRATION */

let celebrationTrigger = null;

function closeCelebration() {
  $('#celebration').hidden = true;
  $('#confetti').innerHTML = '';
  document.body.classList.remove('modal-open');
  $('#main').inert = false;
  $('.site-header').inert = false;
  $('footer').inert = false;
  celebrationTrigger?.focus();
}

/* UPDATED YES BUTTON — AUTOMATIC SONG PLAY */

$('#say-yes').addEventListener('click', async () => {
  celebrationTrigger = document.activeElement;

  // Open celebration screen
  $('#celebration').hidden = false;
  document.body.classList.add('modal-open');
  $('#main').inert = true;
  $('.site-header').inert = true;
  $('footer').inert = true;
  $('#celebration-close').focus();

  // Confetti animation
  if (!reducedMotion) {
    $('#confetti').innerHTML = Array.from(
      { length: 90 },
      (_, index) =>
        `<span class="confetti-piece"
        style="--x:${Math.random() * 100}%;
        --size:${12 + Math.random() * 27}px;
        --duration:${3 + Math.random() * 4}s;
        --delay:${Math.random() * 2}s">
        ${index % 3 === 0 ? '✦' : index % 3 === 1 ? '♡' : '✧'}
        </span>`
    ).join('');
  }

  // Stop the welcome song before starting Perfect.
  // This prevents both tracks from playing at the same time.
  if (window.untilIFoundYouAudio) {
    window.untilIFoundYouAudio.pause();
    window.untilIFoundYouAudio.currentTime = 0;
  }

  // Automatically play Perfect by Ed Sheeran
  try {
    if (CONFIG.musicUrl) {
      if (!audio) {
        audio = new Audio(safeUrl(CONFIG.musicUrl));
        audio.loop = true;
        audio.volume = 0.35;
      }

      audio.currentTime = 0;
      await audio.play();

      playing = true;

      $('#music-toggle').setAttribute('aria-pressed', 'true');
      $('#music-toggle').setAttribute(
        'aria-label',
        'Pause romantic music'
      );

      $('#music-state').textContent = 'Ⅱ';
      $('.music-text span').textContent = 'PLAYING OUR MOMENT';
    }
  } catch (error) {
    console.error('Music playback failed:', error);

    openModal(
      '<h2>A quiet moment.</h2><p>Music could not play. Please check your music file path.</p>'
    );
  }
});

$('#celebration-close').addEventListener('click', closeCelebration);

$('#celebration').addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCelebration();

  if (event.key === 'Tab') {
    event.preventDefault();
    $('#celebration-close').focus();
  }
});

/* AUDIO PLAYER */

let audioContext = null,
    audio = null,
    musicInterval = null,
    playing = false,
    melodyStep = 0;

const melody = [
  261.63, 329.63, 392, 523.25,
  440, 392, 329.63, 293.66,
  261.63, 349.23, 440, 523.25,
  493.88, 392, 329.63, 293.66
];

function playNote() {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = melody[melodyStep++ % melody.length];

  const now = audioContext.currentTime;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(.045, now + .025);
  gain.gain.exponentialRampToValueAtTime(.001, now + 1.9);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + 2);
}

/* EXISTING MUSIC TOGGLE — PAUSE / RESUME */

$('#music-toggle').addEventListener('click', async () => {
  try {
    if (playing) {
      if (audio) audio.pause();

      clearInterval(musicInterval);

      if (audioContext) await audioContext.suspend();

      playing = false;

    } else {
      if (CONFIG.musicUrl) {
        if (!audio) {
          audio = new Audio(safeUrl(CONFIG.musicUrl));
          audio.loop = true;
          audio.volume = .35;
        }

        await audio.play();

      } else {
        if (!audioContext) audioContext = new AudioContext();

        await audioContext.resume();
        playNote();
        musicInterval = setInterval(playNote, 650);
      }

      playing = true;
    }

    $('#music-toggle').setAttribute('aria-pressed', String(playing));

    $('#music-toggle').setAttribute(
      'aria-label',
      playing ? 'Pause romantic music' : 'Play romantic music'
    );

    $('#music-state').textContent = playing ? 'Ⅱ' : '▶';

    $('.music-text span').textContent =
      playing ? 'PLAYING OUR MOMENT' : 'PLAY OUR MOMENT';

  } catch {
    openModal(
      '<h2>A quiet moment.</h2><p>The soundtrack could not play. Check your music URL or try again in another browser.</p>'
    );
  }
});

/* DECORATIVE ANIMATIONS */

if (!reducedMotion) {
  $('#petals').innerHTML = Array.from(
    { length: 12 },
    () => `<span class="petal"
    style="--x:${Math.random() * 100}%;
    --duration:${15 + Math.random() * 15}s;
    --delay:-${Math.random() * 30}s"></span>`
  ).join('');

  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: .08 }
  );

  document.querySelectorAll(
    '.section-heading,.games-grid,.bucket-list,.envelope-section'
  ).forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}

$('#motion-toggle').addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');

  $('#motion-toggle').setAttribute('aria-pressed', String(paused));

  $('#motion-toggle').setAttribute(
    'aria-label',
    paused ? 'Resume decorative animations' : 'Pause decorative animations'
  );

  if (paused && letterTimer) {
    clearInterval(letterTimer);
    $('#letter-text').textContent = CONFIG.letter;
  }
});

let lastSpark = 0;

if (matchMedia('(pointer:fine)').matches && !reducedMotion) {
  document.addEventListener('pointermove', event => {
    if (
      document.body.classList.contains('motion-paused') ||
      Date.now() - lastSpark < 110
    ) return;

    lastSpark = Date.now();

    const spark = document.createElement('span');
    spark.className = 'cursor-spark';
    spark.textContent = '✧';
    spark.style.left = event.clientX + 'px';
    spark.style.top = event.clientY + 'px';

    document.body.append(spark);

    spark.addEventListener('animationend', () => spark.remove());
  });
}


/* NEW: READY SCREEN + USER-INITIATED UNTIL I FOUND YOU PLAYBACK
   The original Perfect.mp3 player and all existing handlers remain unchanged. */
(() => {
  const readyScreen = document.getElementById('ready-screen');
  const readyButton = document.getElementById('ready-start');
  const readyStatus = document.getElementById('ready-status');

  if (!readyScreen || !readyButton) return;

  const untilIFoundYou = new Audio('music/Until-I-Found-You.mp3');
  // Share this audio instance with the existing proposal YES handler.
  window.untilIFoundYouAudio = untilIFoundYou;
  untilIFoundYou.loop = true;
  untilIFoundYou.volume = 0.38;
  let hasStarted = false;

  readyButton.addEventListener('click', async () => {
    if (hasStarted) return;

    readyButton.disabled = true;
    readyButton.textContent = 'Starting our little soundtrack…';

    try {
      // Playback begins directly from the visitor's click, so browsers
      // are much less likely to block it as autoplay.
      await untilIFoundYou.play();
      hasStarted = true;
      readyStatus.textContent = 'Playing our song ♡';
    } catch (error) {
      readyButton.disabled = false;
      readyButton.innerHTML = 'Try again <span>♡</span>';
      readyStatus.textContent = 'Tap once more to start the song, please ♡';
      console.warn('Until I Found You could not start:', error);
      return;
    }

    readyScreen.classList.add('is-leaving');
    document.body.classList.remove('ready-screen-open');
    window.setTimeout(() => readyScreen.remove(), 700);
  });
})();
