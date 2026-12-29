const noMessages = [
  'Are you sure? 🥺',
  'Really sure?',
  'Think about it again!',
  'Pretty please? 💗',
  'Give me one chance!',
  'My little heart is waiting...',
  'You can say yes, you know!',
  'One last thought? 🌷'
];

const noButton = document.getElementById('noButton');
const yesButton = document.getElementById('yesButton');
const subtitle = document.getElementById('subtitle');

let messageIndex = 0;
let yesScale = 1;

noButton.addEventListener('click', () => {
  noButton.textContent = noMessages[messageIndex];
  messageIndex = (messageIndex + 1) % noMessages.length;

  // Each No click makes the Yes button a little bigger.
  yesScale = Math.min(yesScale * 1.16, 2.15);
  yesButton.style.setProperty('--yes-scale', yesScale);

  subtitle.textContent = 'The YES button is looking extra cute now...';
});

yesButton.addEventListener('click', () => {
  window.location.href = 'yes_page.html';
});
