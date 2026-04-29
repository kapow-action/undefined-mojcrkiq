import { ENEMY_SPEED, GRAVITY, TILE_SIZE } from './constants';
import { Rect } from './types';

export class Enemy {
    x: number;
    y: number;
    width: number;
    height: number;
    vx: number;
    vy: number;
    active: boolean = true;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.width = TILE_SIZE;
        this.height = TILE_SIZE;
        this.vx = -ENEMY_SPEED;
        this.vy = 0;
    }

    update(platforms: Rect[]) {
        if (!this.active) return;
        // X-axis movement and collision
        this.x += this.vx;

        for (const platform of platforms) {
            if (
                this.x < platform.x + platform.width &&
                this.x + this.width > platform.x &&
                this.y < platform.y + platform.height &&
                this.y + this.height > platform.y
            ) {
                if (this.vx > 0) { // Moving right, hit left side of platform
                    this.x = platform.x - this.width;
                } else if (this.vx < 0) { // Moving left, hit right side of platform
                    this.x = platform.x + platform.width;
                }
                this.vx *= -1; // Reverse direction on wall hit
                break; // Stop checking after one collision
            }
        }

        // Y-axis movement and collision (gravity)
        this.vy += GRAVITY;
        this.y += this.vy;

        let onGround = false;
        for (const platform of platforms) {
            if (
                this.x < platform.x + platform.width &&
                this.x + this.width > platform.x &&
                this.y < platform.y + platform.height &&
                this.y + this.height > platform.y
            ) {
                if (this.vy > 0) { // Falling down
                    this.y = platform.y - this.height;
                    this.vy = 0;
                    onGround = true;
                } else if (this.vy < 0) { // Moving up
                    this.y = platform.y + platform.height;
                    this.vy = 0;
                }
            }
        }

        // Ledge detection
        if (onGround) {
            const lookaheadX = this.vx > 0 ? this.x + this.width : this.x - 1;
            const groundCheckY = this.y + this.height + 5;

            const hasGroundAhead = platforms.some(p =>
                lookaheadX >= p.x &&
                lookaheadX < p.x + p.width &&
                groundCheckY >= p.y &&
                groundCheckY < p.y + p.height
            );

            if (!hasGroundAhead) {
                this.vx *= -1; // No ground, turn around
            }
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        if (!this.active) return;
        ctx.fillStyle = '#a00'; // Darker red for enemies
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
