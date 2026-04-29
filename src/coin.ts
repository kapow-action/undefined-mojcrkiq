import { COIN_COLOR, COIN_SIZE } from './constants';

export class Coin {
    x: number;
    y: number;
    size: number;
    isCollected: boolean;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.size = COIN_SIZE;
        this.isCollected = false;
    }

    draw(ctx: CanvasRenderingContext2D) {
        if (this.isCollected) return;

        ctx.fillStyle = COIN_COLOR;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}
