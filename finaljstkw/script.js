// Array de palabras
const words = [
 'californication',
 'plataforma5',
 'black',
 'summer',
 'flea',
 'aeroplane',
 'peppers',
 'unlimited',
 'arcadium',
 'love',
 'getaway',
 'stadium',
 'quixoticelixer',
 'quarter',
 'snow',
 'dylan',
 'zephyr',
 'funky',
 'chili'
];

// Referencias a elementos HTML
const randomWordElement = document.getElementById('randomWord');
const textInput = document.getElementById('text');
const timeSpan = document.getElementById('timeSpan');
const scoreElement = document.getElementById('score');
const endGameContainer = document.getElementById('end-game-container');
const mainContainer = document.querySelector('.main');

// Variables
let palabraAleatoria;
let time = 10;
let score = 0;
let intervalId;

// Función para obtener palabra aleatoria
function randomWords() {
 const randomIndex = Math.floor(Math.random() * words.length);
 return words[randomIndex];
}

// Función para agregar palabra al DOM
function addToDOM() {
 palabraAleatoria = randomWords();
 randomWordElement.textContent = palabraAleatoria;
}

// Función para actualizar el tiempo
function actualizarTiempo() {
 intervalId = setInterval(() => {
  time--;
  timeSpan.textContent = time + 's';
  
  if (time <= 0) {
   clearInterval(intervalId);
   gameOver();
  }
 }, 1000);
}

// Función para actualizar el score
function updateScore() {
 score++;
 scoreElement.textContent = score;
}

// Función de game over
function gameOver() {
 mainContainer.style.display = 'none';
 
 const gameOverTitle = document.createElement('h2');
 gameOverTitle.textContent = '¡Tiempo agotado!';
 
 const finalScore = document.createElement('p');
 finalScore.textContent = `Puntaje final: ${score}`;
 
 const restartButton = document.createElement('button');
 restartButton.textContent = 'Volver a jugar';
 restartButton.onclick = () => {
  location.reload();
 };
 
 endGameContainer.appendChild(gameOverTitle);
 endGameContainer.appendChild(finalScore);
 endGameContainer.appendChild(restartButton);
 endGameContainer.style.display = 'block';
}

// Evento de input
textInput.addEventListener('input', function(e) {
 const palabraIngresada = e.target.value;
 
 if (palabraIngresada === palabraAleatoria) {
  time += 3;
  textInput.value = '';
  updateScore();
  addToDOM();
 }
});

// Inicialización del juego
addToDOM();
actualizarTiempo();

