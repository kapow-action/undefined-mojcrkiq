import './style.css';
import { Player } from './player';
import { initInputHandler } from './input';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './constants';
import { platforms, coinPositions, enemyPositions } from './level';
import { Rect } from './types';
import { Coin } from './coin';
import { Enemy } from './enemy';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
    throw new Error('Could not get 2D rendering context from canvas.');
}

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

initInputHandler();

const player = new Player(100, 100);
let coins: Coin[] = coinPositions.map(pos => new Coin(pos.x, pos.y));
const enemies: Enemy[] = enemyPositions.map(pos => new Enemy(pos.x, pos.y));

function checkCollision(a: Rect, b: Rect): boolean {
    return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function checkCoinCollision() {
    const playerRect = { ...player.position, width: player.width, height: player.height };
    coins.forEach(coin => {
        if (!coin.isCollected) {
            const coinRect = { x: coin.x - coin.size / 2, y: coin.y - coin.size / 2, width: coin.size, height: coin.size };
            if (checkCollision(playerRect, coinRect)) {
                coin.isCollected = true;
                player.score++;
            }
        }
    });
}

function drawPlatforms(context: CanvasRenderingContext2D) {
    context.fillStyle = '#666';
    platforms.forEach(platform => {
        context.fillRect(platform.x, platform.y, platform.width, platform.height);
    });
}

function drawCoins(context: CanvasRenderingContext2D) {
    coins.forEach(coin => coin.draw(context));
}

function drawEnemies(context: CanvasRenderingContext2D) {
    enemies.forEach(enemy => enemy.draw(context));
}

function drawUI(context: CanvasRenderingContext2D) {
    context.fillStyle = 'white';
    context.font = '24px Arial';
    context.fillText(`Coins: ${player.score}`, 20, 30);
}

function gameLoop() {
    if (!ctx) return;

    // 1. Update state from input and physics
    player.update();
    enemies.forEach(enemy => enemy.update(platforms));

    // 2. Collision Detection and Response
    player.isGrounded = false;

    // Horizontal Collision
    player.position.x += player.velocity.x;
    for (const platform of platforms) {
        const playerRect = { ...player.position, width: player.width, height: player.height };
        if (checkCollision(playerRect, platform)) {
            if (player.velocity.x > 0) { player.position.x = platform.x - player.width; }
            else if (player.velocity.x < 0) { player.position.x = platform.x + platform.width; }
            player.velocity.x = 0;
            break;
        }
    }

    // Vertical Collision
    player.position.y += player.velocity.y;
    for (const platform of platforms) {
        const playerRect = { ...player.position, width: player.width, height: player.height };
        if (checkCollision(playerRect, platform)) {
            if (player.velocity.y > 0) {
                player.position.y = platform.y - player.height;
                player.isGrounded = true;
            } else if (player.velocity.y < 0) {
                player.position.y = platform.y + platform.height;
            }
            player.velocity.y = 0;
            break;
        }
    }

    // Coin Collision
    checkCoinCollision();
    coins = coins.filter(coin => !coin.isCollected);

    // 3. Drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlatforms(ctx);
    drawCoins(ctx);
    drawEnemies(ctx);
    player.draw(ctx);
    drawUI(ctx);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
