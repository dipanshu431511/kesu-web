// Add playful hover sound or bounce animation
const buttons = document.querySelectorAll('.option-btn');

buttons.forEach(btn => {
  btn.addEventListener('mouseover', () => {
    btn.style.transform = 'scale(1.1) rotate(2deg)';
  });
  btn.addEventListener('mouseout', () => {
    btn.style.transform = 'scale(1) rotate(0deg)';
  });
  btn.addEventListener('click', () => {
    alert(`🎉 You clicked "${btn.textContent.trim()}"!`);
  });
});


