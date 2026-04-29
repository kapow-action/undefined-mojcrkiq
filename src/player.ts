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
        // Update horizontal velocity based on input
        if (inputState.left) {
            this.velocity.x = -PLAYER_SPEED;
        } else if (inputState.right) {
            this.velocity.x = PLAYER_SPEED;
        } else {
            this.velocity.x = 0;
        }

        // Update vertical velocity based on gravity
        this.velocity.y += GRAVITY;

        // Handle jump input
        if (inputState.jump && this.isGrounded) {
            this.velocity.y = -JUMP_FORCE;
            this.isGrounded = false;
        }
        
        // NOTE: Position is NOT updated here. The game loop in main.ts handles position updates
        // and collision resolution, which is a more robust pattern.
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = 'red';
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
}
