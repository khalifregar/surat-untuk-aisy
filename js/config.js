const PHASES = {
  INTRO: 'intro',
  QUESTION: 'question',
  YES: 'yes'
};

const DODGE_STYLES = {
  MOVE: 'kabur',
  FADE: 'ngilang',
  SHRINK: 'kekecilan'
};

const CONFIG = {
  music: {
    src: 'audio/cute-circus.mp3',
    volume: 0.55,
    iconPlaying: '🔊',
    iconPaused: '🔈'
  },
  ambient: {
    items: [
      { emoji: '🌸', top: 7, left: 6, size: 44, opacity: 0.7, duration: 6, delay: 0 },
      { emoji: '🌷', top: 11, left: 87, size: 50, opacity: 0.68, duration: 7.5, delay: -1 },
      { emoji: '🌿', top: 25, left: 13, size: 40, opacity: 0.6, duration: 6.8, delay: -2 },
      { emoji: '✨', top: 20, left: 81, size: 30, opacity: 0.6, duration: 5.5, delay: -0.5 },
      { emoji: '🧸', top: 45, left: 4, size: 46, opacity: 0.55, duration: 8, delay: -3 },
      { emoji: '💐', top: 52, left: 93, size: 46, opacity: 0.6, duration: 7, delay: -1.5 },
      { emoji: '🌼', top: 70, left: 9, size: 42, opacity: 0.65, duration: 6.4, delay: -2.5 },
      { emoji: '🐰', top: 74, left: 85, size: 44, opacity: 0.6, duration: 7.8, delay: -0.8 },
      { emoji: '🍃', top: 88, left: 19, size: 38, opacity: 0.6, duration: 6.6, delay: -1.2 },
      { emoji: '🌺', top: 85, left: 76, size: 44, opacity: 0.62, duration: 7.2, delay: -2.2 },
      { emoji: '🤍', top: 5, left: 47, size: 26, opacity: 0.55, duration: 5.8, delay: -1 },
      { emoji: '🌸', top: 93, left: 49, size: 32, opacity: 0.6, duration: 6.9, delay: -0.6 },
      { emoji: '✨', top: 37, left: 31, size: 22, opacity: 0.45, duration: 5.2, delay: -1.8 }
    ]
  },
  celebration: {
    petals: {
      count: 44,
      emojis: ['🌸', '🌷', '🌼', '💮', '🌺', '🌿', '🤍'],
      left: [-2, 100],
      size: [16, 40],
      duration: [6.5, 13],
      delay: [0, 7],
      sway: [-80, 80]
    },
    confetti: {
      count: 64,
      colors: [
        'oklch(0.72 0.08 152)',
        'oklch(0.78 0.09 18)',
        'oklch(0.86 0.09 92)',
        'oklch(0.8 0.06 150)',
        'oklch(0.75 0.08 340)'
      ],
      left: [0, 100],
      size: [6, 12],
      heightRatio: 0.6,
      duration: [2.6, 4.8],
      delay: [0, 1.4],
      rotation: [0, 360]
    },
    hearts: {
      count: 16,
      emojis: ['🤍', '💚'],
      left: [0, 100],
      size: [16, 30],
      duration: [5, 9],
      delay: [0, 4]
    }
  },
  dodge: {
    style: DODGE_STYLES.MOVE,
    buttonWidth: 190,
    buttonHeight: 58,
    padding: 14,
    yesScaleStep: 0.1,
    yesScaleMax: 1.9,
    shrinkStep: 0.13,
    shrinkMin: 0.4,
    fadeStep: 0.3,
    fadeUnclickableBelow: 0.12,
    hooMinLength: 2,
    hooMaxLength: 16,
    teases: [
      'Huuuu 🙅',
      'yah jangan yang itu 🥺',
      'eits, ga boleh 🙈',
      'yang bener dong 😤',
      'coba pilih yang satunya 😝',
      'Huuuuuu 👎🌸'
    ]
  }
};
