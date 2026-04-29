import { PLAYER_SPEED, JUMP_FORCE, GRAVITY } from './constants';
import { inputState } from './input';

export class Player {
    position: { x: number; y: number };
    velocity: { x: number; y: number };
    width: number;
    height: number;
    isGrounded: boolean;

    constructor(x: number, y: number) {
        this.position = { x, y };
        this.velocity = { x: 0, y: 0 };
        this.width = 30;
        this.height = 50;
        this.isGrounded = false;
    }

    update() {
        // Horizontal movement
        if (inputState.left) {
            this.velocity.x = -PLAYER_SPEED;
        } else if (inputState.right) {
            this.velocity.x = PLAYER_SPEED;
        } else {
            this.velocity.x = 0;
        }

        // Apply gravity
        this.velocity.y += GRAVITY;

        // Jumping
        if (inputState.jump && this.isGrounded) {
            this.velocity.y = -JUMP_FORCE;
            this.isGrounded = false;
        }

        // Update position based on velocity
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = 'red';
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
}
