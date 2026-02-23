export default class GameObject {
    constructor(game, x = 0, y = 0, width = 0, height = 0) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.angle = 0; // behövs också
    }

    update(deltaTime) {}
    draw(ctx) {}

    // denna måste finnas för att Collision.js ska funka
    getVertices() {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const hw = this.width / 2;
        const hh = this.height / 2;

        const rotate = (x, y) => {
            return {
                x: cx + (x * Math.cos(this.angle) - y * Math.sin(this.angle)),
                y: cy + (x * Math.sin(this.angle) + y * Math.cos(this.angle))
            };
        };

        return [
            rotate(-hw, -hh),
            rotate(hw, -hh),
            rotate(hw, hh),
            rotate(-hw, hh)
        ];
    }
}