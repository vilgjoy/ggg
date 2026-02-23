import Rectangle from './Rectangle.js'
import InputHandler from './InputHandler.js'
import { Collision } from './Collision.js'

export default class Game {
    constructor(width, height) {
        this.width = width
        this.height = height
        this.inputHandler = new InputHandler(this)
        this.paused = false
        this.gameObjects = []

        // switcha saker här (epilepsi-varning för stresstestet)
        const STRESS_TEST_MODE = false; // Ändra till true för att switcha till stresstest
        const ALGORITHM = 'OBB'; // 'AABB' eller 'OBB'

        if (STRESS_TEST_MODE) {
            this.initStressTest(200);
        } else {
            this.initDemo();
        }
        
        this.currentAlgorithm = ALGORITHM;
    }

    initDemo() {
        this.gameObjects = [
            new Rectangle(this, 50, 50, 100, 100, 'red'),
            new Rectangle(this, 200, 300, 150, 75, 'blue'),
            new Rectangle(this, 500, 150, 75, 150, 'green'),
        ];
        this.gameObjects[0].velocityX = 0.1;
        this.gameObjects[0].velocityY = 0.1;
        this.gameObjects[0].rotationSpeed = 0.001;
        this.gameObjects[1].velocityX = -0.15;
        this.gameObjects[1].rotationSpeed = -0.002;
    }

    initStressTest(count) {
        for (let i = 0; i < count; i++) {
            const w = 20 + Math.random() * 30;
            const h = 20 + Math.random() * 30;
            const x = Math.random() * (this.width - w);
            const y = Math.random() * (this.height - h);
            const color = `hsl(${Math.random() * 360}, 70%, 50%)`;
            const rect = new Rectangle(this, x, y, w, h, color);
            rect.velocityX = (Math.random() - 0.5) * 0.4;
            rect.velocityY = (Math.random() - 0.5) * 0.4;
            rect.rotationSpeed = (Math.random() - 0.5) * 0.005;
            this.gameObjects.push(rect);
        }
    }

    update(deltaTime) {
        if (this.paused) return;

        this.gameObjects.forEach(obj => obj.update(deltaTime));

        const t0 = performance.now();

        // Återställ färger (valfritt, men hjälper vid visuell analys)
        this.gameObjects.forEach(obj => obj.color = obj.originalColor);
        
        for (let i = 0; i < this.gameObjects.length; i++) {
            for (let j = i + 1; j < this.gameObjects.length; j++) {
                
                let hit = false;
                if (this.currentAlgorithm === 'AABB') {
                    hit = Collision.checkAABB(this.gameObjects[i], this.gameObjects[j]);
                } else {
                    hit = Collision.checkOBB(this.gameObjects[i], this.gameObjects[j]);
                }

                if (hit) {
                    this.gameObjects[i].color = 'white';
                    this.gameObjects[j].color = 'white';
                    
                    // Pausa bara om vi inte kör stresstest
                    if (this.gameObjects.length < 10) {
                        this.paused = true;
                        console.log('Krock detekterad!');
                    }
                }   
            }
        }
        
        const t1 = performance.now();
        if (this.gameObjects.length > 10) {
            console.log(`${this.currentAlgorithm} tid: ${(t1 - t0).toFixed(3)} ms`);
        }
    }

    draw(ctx) {
        this.gameObjects.forEach(obj => obj.draw(ctx))
    }
}
