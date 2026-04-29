import './style.css';
import { Player } from './player';
import { initInputHandler } from './input';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './constants';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
  throw new Error("Could not get 2D rendering context from canvas.");
}

// Set canvas dimensions
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

// Initialize Input Handler
initInputHandler();

// Create Player
const player = new Player(100, 100);


function gameLoop() {
  if(!ctx) return;
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update and Draw Player
  player.update(ctx);
  player.draw(ctx);

  // Continue loop
  requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);
