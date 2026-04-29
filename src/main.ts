import './style.css';
import { Player } from './player';
import { initInputHandler } from './input';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './constants';
import { platforms } from './level';
import { Rect } from './types';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
    throw new Error('Could not get 2D rendering context from canvas.');
}

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

initInputHandler();

const player = new Player(100, 100);

function checkCollision(a: Rect, b: Rect): boolean {
    return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function drawPlatforms(context: CanvasRenderingContext2D) {
    context.fillStyle = '#666';
    platforms.forEach(platform => {
        context.fillRect(platform.x, platform.y, platform.width, platform.height);
    });
}

function gameLoop() {
    if (!ctx) return;

    // 1. Update state from input and physics (updates velocity)
    player.update();

    // --- 2. Collision Detection and Response ---

    // Reset isGrounded flag. It will be set to true if a collision below the player is detected.
    player.isGrounded = false;

    // A. Handle Horizontal Collision
    player.position.x += player.velocity.x;
    for (const platform of platforms) {
        const playerRect = { ...player.position, width: player.width, height: player.height };
        if (checkCollision(playerRect, platform)) {
            if (player.velocity.x > 0) { // Moving right
                player.position.x = platform.x - player.width;
            } else if (player.velocity.x < 0) { // Moving left
                player.position.x = platform.x + platform.width;
            }
            player.velocity.x = 0;
            break; // Assume one horizontal collision is enough
        }
    }

    // B. Handle Vertical Collision
    player.position.y += player.velocity.y;
    for (const platform of platforms) {
        const playerRect = { ...player.position, width: player.width, height: player.height };
        if (checkCollision(playerRect, platform)) {
            if (player.velocity.y > 0) { // Moving down (falling)
                player.position.y = platform.y - player.height;
                player.isGrounded = true;
            } else if (player.velocity.y < 0) { // Moving up (jumping)
                player.position.y = platform.y + platform.height;
            }
            player.velocity.y = 0;
            break; // Assume one vertical collision is enough
        }
    }

    // --- 3. Drawing ---
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlatforms(ctx);
    player.draw(ctx);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
