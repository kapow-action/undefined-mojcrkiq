import './style.css'

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
  throw new Error("Could not get 2D rendering context from canvas.");
}

// Set canvas dimensions
canvas.width = 800;
canvas.height = 600;

const player = {
  x: 50,
  y: 50,
  width: 50,
  height: 50,
  color: 'blue'
};

function drawPlayer() {
  if(ctx){
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
  }
}

function gameLoop() {
  if(ctx){
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    drawPlayer();
  }

  // Continue loop
  requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);
