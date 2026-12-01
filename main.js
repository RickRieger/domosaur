// Every change is made here in JavaScript, as the assignment asks.
// Each element is found once and given a name, then used below.

const span = document.querySelector('span.mess-with-me');
const paragraph = document.querySelector('p.mess-with-me');
const hiddenDino = document.querySelector('#hide-me');
const triceratops = document.querySelector('#triceratops');
const feathers = document.querySelector('#feathers');
const biggify = document.querySelector('#biggify');
const row = document.querySelector('#row');
const toggleButton = document.querySelector('#toggle');

// ----- Warmup challenges (no event listeners) -----

// 1. The span gets a 40px font
span.style.fontSize = '40px';

// 2. The paragraph gets a green background
paragraph.style.backgroundColor = 'green';

// 3. Hide the second dinosaur. display: none removes it from the layout,
//    so the content below moves up (visibility: hidden would leave a gap).
hiddenDino.style.display = 'none';

// 4. The first dinosaur is 324px wide
triceratops.style.width = '324px';

// ----- Event listener challenges -----
// Each listener is a named function, as the guidelines ask.

// 1. Click the span: orange text
function makeSpanOrange() {
  span.style.color = 'orange';
}
span.addEventListener('click', makeSpanOrange);

// 2. Click the first dinosaur: red border (added in 2026)
function addRedBorder() {
  triceratops.style.border = '3px solid red';
}
triceratops.addEventListener('click', addRedBorder);

// 3. Click the feathered dinosaur: 50% transparent (added in 2026)
function makeHalfTransparent() {
  feathers.style.opacity = '0.5';
}
feathers.addEventListener('click', makeHalfTransparent);

// 4. The button switches the row's background color.
//    Stretch goal 1: back and forth between red and white.
function toggleRowColor() {
  if (row.style.backgroundColor === 'red') {
    row.style.backgroundColor = 'white';
  } else {
    row.style.backgroundColor = 'red';
  }
}
toggleButton.addEventListener('click', toggleRowColor);

// 5. Hover over the biggify dinosaur: 200px wide
function growDino() {
  biggify.style.width = '200px';
}
biggify.addEventListener('mouseover', growDino);

// Stretch goal 2: back to its original size when the mouse leaves.
// Clearing the inline width lets style.css's 162px apply again.
function shrinkDino() {
  biggify.style.width = '';
}
biggify.addEventListener('mouseout', shrinkDino);
