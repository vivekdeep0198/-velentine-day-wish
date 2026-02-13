function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.top = window.innerHeight + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 500);

// Array of Shayaris
const shayaris = [
  `🌹 Shayari 🌹 <br><br>
   "Tere bina zindagi se koi shikwa toh nahi,<br>
   Tere bina zindagi bhi lekin zindagi toh nahi."`,

  `💖 Shayari 💖 <br><br>
   "Dil ki dhadkan ban ke tu mere saath hai,<br>
   Har pal mein bas tera hi ehsaas hai."`,

  `🌸 Shayari 🌸 <br><br>
   "Mohabbat ka rang hai sabse pyara,<br>
   Tu hai meri zindagi ka sitara."`,

  `❤️ Shayari ❤️ <br><br>
   "Tere husn ki tareef kya karun,<br>
   Tu meri duaon ka sabse khoobsurat jawab hai."`
];

function openGift() {
  document.querySelector('.gift-box').classList.add('open');
  const randomShayari = shayaris[Math.floor(Math.random() * shayaris.length)];
  const messageBox = document.getElementById('surpriseMessage');
  messageBox.style.display = 'none';
  setTimeout(() => {
    messageBox.innerHTML = randomShayari;
    messageBox.style.display = 'block';
  }, 500);
}