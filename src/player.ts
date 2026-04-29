import { GRAVITY, PLAYER_SPEED, JUMP_FORCE } from './constants';
import { inputState } from './input';

export class Player {
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  width: number;
  height: number;
  onGround: boolean;

  constructor(x: number, y: number) {
    this.position = { x, y };
    this.velocity = { x: 0, y: 0 };
    this.width = 30;
    this.height = 50;
    this.onGround = false;
  }

  update(ctx: CanvasRenderingContext2D) {
    // Handle horizontal movement
    if (inputState.left) {
      this.velocity.x = -PLAYER_SPEED;
    } else if (inputState.right) {
      this.velocity.x = PLAYER_SPEED;
    } else {
      // Decelerate
      this.velocity.x *= 0.9;
    }

    // Handle jumping
    if (inputState.jump && this.onGround) {
      this.velocity.y = -JUMP_FORCE;
      this.onGround = false;
    }

    // Apply gravity
    this.velocity.y += GRAVITY;

    // Update position
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    // Simple ground collision for now (replace with level collision later)
    if (this.position.y + this.height >= ctx.canvas.height) {
      this.position.y = ctx.canvas.height - this.height;
      this.velocity.y = 0;
      this.onGround = true;
    } else {
        this.onGround = false;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = 'red';
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}
