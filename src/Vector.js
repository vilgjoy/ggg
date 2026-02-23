export default class Vector {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    // Subtrahera två vektorer (för att få fram en kant mellan två hörn)
    sub(v) {
        return new Vector(this.x - v.x, this.y - v.y);
    }

    // Skalärprodukt (Dot Product) - Huvudverktyget i SAT
    // Används för att "projicera" (kasta en skugga av) formen på en axel
    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    // Skapa en normal (en vektor som pekar 90 grader utåt)
    // Detta ger oss axlarna vi ska testa kollision mot
    normal() {
        return new Vector(-this.y, this.x);
    }

    // Normalisera (gör längden till 1, gör matten enklare)
    normalize() {
        const len = Math.sqrt(this.x * this.x + this.y * this.y);
        if (len === 0) return new Vector(0, 0);
        return new Vector(this.x / len, this.y / len);
    }
}