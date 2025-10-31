// script.js
const emojis = ['🍎','🍌','🍇','🍓','🍍','🥝','🍒','🍉'];
let cards = [...emojis, ...emojis];
cards.sort(() => 0.5 - Math.random());

const board = document.getElementById('board');
let flipped = [];
let matched = [];

cards.forEach((emoji, index) => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.index = index;
  card.dataset.emoji = emoji;
  card.textContent = '';
  card.addEventListener('click', flipCard);
  board.appendChild(card);
});

function flipCard(e) {
  const card = e.target;
  const index = card.dataset.index;
  if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

  card.textContent = card.dataset.emoji;
  card.classList.add('flipped');
  flipped.push(index);

  if (flipped.length === 2) {
    const [first, second] = flipped;
    const firstCard = document.querySelector(`[data-index='${first}']`);
    const secondCard = document.querySelector(`[data-index='${second}']`);
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
      matched.push(first, second);
      flipped = [];
    } else {
      setTimeout(() => {
        firstCard.textContent = '';
        secondCard.textContent = '';
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        flipped = [];
      }, 1000);
    }
  }
}
