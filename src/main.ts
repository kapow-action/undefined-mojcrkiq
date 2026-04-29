import './style.css';
import { Player } from './player';
import { initInputHandler, inputState } from './input';
import { CANVAS_WIDTH, CANVAS_HEIGHT, TILE_SIZE } from './constants';
import { platforms, coinPositions, enemyPositions, goalPosition } from './level';
import { Rect } from './types';
import { Coin } from './coin';
import { Enemy } from './enemy';
import { GamePhase, gameState } from './gameState';
import { checkCollision } from './collision';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
    throw new Error('Could not get 2D rendering context from canvas.');
}

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

initInputHandler();

let player: Player;
let coins: Coin[];
let enemies: Enemy[];
let goal: Rect;


function initializeGame() {
    player = new Player(100, 100);
    coins = coinPositions.map(pos => new Coin(pos.x, pos.y));
    enemies = enemyPositions.map(pos => new Enemy(pos.x, pos.y));
    if (goalPosition.length > 0) {
        const goalPos = goalPosition[0];
        goal = { x: goalPos.x, y: goalPos.y, width: TILE_SIZE, height: TILE_SIZE };
    }
    gameState.phase = GamePhase.PLAYING;
}


function checkEnemyCollisions() {
    if (!player) return;
    const playerRect = { ...player.position, width: player.width, height: player.height };
    for (const enemy of enemies) {
        if (!enemy.active) continue;
        const enemyRect = { x: enemy.x, y: enemy.y, width: enemy.width, height: enemy.height };

        if (checkCollision(playerRect, enemyRect)) {
            const isStomping = player.velocity.y > 0 && (player.position.y + player.height) - player.velocity.y <= enemy.y;

            if (isStomping) {
                enemy.active = false;
                player.velocity.y = -5; // Small bounce
            } else {
                gameState.phase = GamePhase.LOST;
            }
        }
    }
    enemies = enemies.filter(e => e.active);
}

function checkWinLossConditions() {
    if (!player) return;
    // Loss condition: falling out of the world
    if (player.position.y > CANVAS_HEIGHT) {
        gameState.phase = GamePhase.LOST;
    }

    // Win condition: touching the goal
    if (goal && checkCollision({ ...player.position, width: player.width, height: player.height }, goal)) {
        gameState.phase = GamePhase.WON;
    }
}

function drawPlatforms(context: CanvasRenderingContext2D) {
    context.fillStyle = '#666';
    platforms.forEach(platform => {
        context.fillRect(platform.x, platform.y, platform.width, platform.height);
    });
}

function drawGoal(context: CanvasRenderingContext2D) {
    if (goal) {
        context.fillStyle = 'gold';
        context.fillRect(goal.x, goal.y, goal.width, goal.height);
    }
}


function drawCoins(context: CanvasRenderingContext2D) {
    coins.forEach(coin => coin.draw(context));
}

function drawEnemies(context: CanvasRenderingContext2D) {
    enemies.forEach(enemy => enemy.draw(context));
}

function drawUI(context: CanvasRenderingContext2D) {
    if(!player) return;
    context.fillStyle = 'white';
    context.font = '24px Arial';
    context.fillText(`Coins: ${player.score}`, 20, 30);

    if (gameState.phase === GamePhase.WON) {
        context.font = '48px Arial';
        context.fillStyle = 'green';
        context.textAlign = 'center';
        context.fillText('You Won!', canvas.width / 2, canvas.height / 2 - 40);
        context.font = '24px Arial';
        context.fillText('Press R to Restart', canvas.width / 2, canvas.height / 2);
        context.textAlign = 'left';
    } else if (gameState.phase === GamePhase.LOST) {
        context.font = '48px Arial';
        context.fillStyle = 'red';
        context.textAlign = 'center';
        context.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 40);
        context.font = '24px Arial';
        context.fillText('Press R to Restart', canvas.width / 2, canvas.height / 2);
        context.textAlign = 'left';
    }
}

function gameLoop() {
    if (!ctx) return;

    if (gameState.phase === GamePhase.PLAYING) {
        // 1. Update state from input and physics
        player.update();
        enemies.forEach(enemy => enemy.update(platforms));

        // 2. Collision Detection and Response
        player.isGrounded = false;

        // Horizontal Collision with platforms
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

        // Vertical Collision with platforms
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
        coins = coins.filter(coin => !coin.isCollected);

        // Enemy and game state collisions
        checkEnemyCollisions();
        checkWinLossConditions();
    } else if (gameState.phase === GamePhase.WON || gameState.phase === GamePhase.LOST) {
        if (inputState.restart) {
            initializeGame();
        }
    }


    // 3. Drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlatforms(ctx);
    drawGoal(ctx);
    drawCoins(ctx);
    drawEnemies(ctx);
    if(player) player.draw(ctx);
    drawUI(ctx);


    requestAnimationFrame(gameLoop);
}
initializeGame();
requestAnimationFrame(gameLoop);
