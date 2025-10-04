const sequence1 = [
  'https://i.imgur.com/2JVnAaT.png',
  'https://i.imgur.com/2JVnAaT.png',
  'https://i.imgur.com/DhUAbqv.png',
  'https://i.imgur.com/NV6y1bQ.png',
  'https://i.imgur.com/y9ieLHn.png',
  'https://i.imgur.com/ncmcG7o.png',
  'https://i.imgur.com/TbGFe0u.png',
  'https://i.imgur.com/lzJOOXt.png',
  'https://i.imgur.com/lzJOOXt.png',
];
const sequence2 = [
  'https://i.imgur.com/RMD5EnX.png',
  'https://i.imgur.com/EEN1zHN.png',
  'https://i.imgur.com/4n1inY8.png',
  'https://i.imgur.com/vPwk9yP.png',
  'https://i.imgur.com/h0MuWph.png',
  'https://i.imgur.com/lUsemMK.png',
  'https://i.imgur.com/i8yYQOX.png',
  'https://i.imgur.com/TaFIyrJ.png',
  'https://i.imgur.com/pxV2m5b.png',
];

const sequence3 = [
  'https://i.imgur.com/pxV2m5b.png',
  'https://i.imgur.com/HWkmm6O.png',
  'https://i.imgur.com/dsgyjPk.png',
  'https://i.imgur.com/GvFIBQ3.png',
  'https://i.imgur.com/hS30g1N.png',
  'https://i.imgur.com/HLANFlx.png',
  'https://i.imgur.com/eQDE6Ql.png',
  'https://i.imgur.com/7gP0j7b.png',
  'https://i.imgur.com/BUpppAK.png',
  'https://i.imgur.com/4rerjcV.png',
];

const sequence4 = [
  'https://i.imgur.com/4rerjcV.png',
 'https://i.imgur.com/J0pVYji.png',
  'https://i.imgur.com/Z9fThwj.png',
  'https://i.imgur.com/Z1LqwWW.png',
  'https://i.imgur.com/PC8U7Ps.png',
  'https://i.imgur.com/9apLm1V.png',
  'https://i.imgur.com/GyFL5QR.png',
  'https://i.imgur.com/DiR7GW3.png',
  'https://i.imgur.com/LE5zAnA.png',
  'https://i.imgur.com/1bhMqES.png',
  'https://i.imgur.com/1bhMqES.png',
];

const sequence5 = [
  'https://i.imgur.com/5B38Wpm.png',
  'https://i.imgur.com/5B38Wpm.png',
  'https://i.imgur.com/BmODqGY.png',
  'https://i.imgur.com/9s6GRnS.png',
  'https://i.imgur.com/8P049vr.png',
  'https://i.imgur.com/7HdbhPM.png',
  'https://i.imgur.com/M17kff6.png',
  'https://i.imgur.com/knk8rSF.png',
  'https://i.imgur.com/q65ixLf.png',
  'https://i.imgur.com/zY3Mjph.png',
  'https://i.imgur.com/ZAFkJWq.png',
  'https://i.imgur.com/cYH6Sj1.png',
  'https://i.imgur.com/cYH6Sj1.png',
];

const sequence6 = [
  'https://i.imgur.com/wj1huYS.png',
  'https://i.imgur.com/wj1huYS.png',
  'https://i.imgur.com/SKDYhAR.png',
  'https://i.imgur.com/YxYeY9p.png',
  'https://i.imgur.com/t1w2kre.png',
  'https://i.imgur.com/S7StVe2.png',
  'https://i.imgur.com/uZXOJwb.png',
  'https://i.imgur.com/lL7vTDj.png',
  'https://i.imgur.com/oBxyMuD.png',
  'https://i.imgur.com/f7MSzrU.png',
  'https://i.imgur.com/6rr8ndN.png',
  'https://i.imgur.com/y9pFBKH.png',
  'https://i.imgur.com/eeH6XAD.png',
  'https://i.imgur.com/BL1Y7ar.png',
  'https://i.imgur.com/moTnSOb.png',
  'https://i.imgur.com/VBZONwh.png',
  'https://i.imgur.com/a6bETeM.png',
  'https://i.imgur.com/a6bETeM.png',
];



const allSequences = [sequence1, sequence2, sequence3, sequence4, sequence5, sequence6];
let currentSequence = 0;
let currentFrame = 0;

const frame1 = document.getElementById('frame1');
const frame2 = document.getElementById('frame2');
let showingFrame1 = true;

function playSequence() {
  const frames = allSequences[currentSequence];
  const nextImage = frames[currentFrame];

 if (showingFrame1) {
  frame1.src = nextImage;
  frame1.classList.add('show');
  frame2.classList.remove('show');
} else {
  frame2.src = nextImage;
  frame2.classList.add('show');
  frame1.classList.remove('show');
}


  showingFrame1 = !showingFrame1;

  currentFrame++;
  if (currentFrame >= frames.length) {
    currentFrame = 0;
    currentSequence++;
    if (currentSequence >= allSequences.length) {
      currentSequence = 0;
    }
  }

  setTimeout(playSequence, 1300);
}

playSequence();

// Shooting star spawner
function spawnShootingStar() {
  const container = document.getElementById('shooting-stars');
  const star = document.createElement('div');
  star.classList.add('shooting-star');

  star.style.top = `${Math.random() * 30 + 5}%`;
  star.style.left = `${Math.random() * 80 + 10}%`;

  container.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 1000);
}

setInterval(() => {
  if (Math.random() > 0.5) spawnShootingStar();
}, 1800);

// Generate random stars
const starContainer = document.getElementById('stars');
const numStars = 200;

for (let i = 0; i < numStars; i++) {
  const star = document.createElement('div');
  star.classList.add('star');

  // Random position
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;

  // Random size (for variety)
  const size = Math.random() * 2 + 3.5; // 1px to 3px
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;

  // Random twinkle delay
  star.style.animationDelay = `${Math.random() * 5}s`;

  starContainer.appendChild(star);
}

const img = new Image();
img.onload = () => {
  if (showingFrame1) {
    frame1.src = nextImage;
    frame1.classList.add('show');
    frame2.classList.remove('show');
  } else {
    frame2.src = nextImage;
    frame2.classList.add('show');
    frame1.classList.remove('show');
  }

  showingFrame1 = !showingFrame1;
  currentFrame++;
  if (currentFrame >= frames.length) {
    currentFrame = 0;
    currentSequence = (currentSequence + 1) % allSequences.length;
  }

  setTimeout(playSequence, 1500);
};
