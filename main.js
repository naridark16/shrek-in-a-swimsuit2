const allButtons = document.querySelectorAll('.meme-btn, .top-nav a');

allButtons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.15) rotate(-2deg)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1) rotate(0)';
  });
  btn.addEventListener('mousedown', () => {
    btn.style.transform = 'scale(0.95)';
  });
  btn.addEventListener('mouseup', () => {
    btn.style.transform = 'scale(1.15) rotate(-2deg)';
  });
});
