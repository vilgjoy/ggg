import Vector from './Vector.js';

export class Collision {
    static checkAABB(obj1, obj2) {
        const v1 = obj1.getVertices();
        const v2 = obj2.getVertices();

        // hitta minsta och största X och Y för objekt 1
        const r1MinX = Math.min(...v1.map(v => v.x));
        const r1MaxX = Math.max(...v1.map(v => v.x));
        const r1MinY = Math.min(...v1.map(v => v.y));
        const r1MaxY = Math.max(...v1.map(v => v.y));

        // hitta minsta och största X och Y för objekt 2
        const r2MinX = Math.min(...v2.map(v => v.x));
        const r2MaxX = Math.max(...v2.map(v => v.x));
        const r2MinY = Math.min(...v2.map(v => v.y));
        const r2MaxY = Math.max(...v2.map(v => v.y));

        // om något av dessa är sant finns ett mellanrum = boom
        if (r1MaxX < r2MinX || r1MinX > r2MaxX || 
            r1MaxY < r2MinY || r1MinY > r2MaxY) {
            return false; // krock
        }
        return true; // om vi når hit överlappar de = boom
    }

    static checkOBB(obj1, obj2) {
        const v1 = obj1.getVertices();
        const v2 = obj2.getVertices();

        const axes = [];
        
        // hämta axlar för objekt 1
        axes.push(...Collision.getAxes(v1));
        // hämta axlar för objekt 2
        axes.push(...Collision.getAxes(v2));

        // loopa igenom varje axel
        for (let axis of axes) {
            const p1 = Collision.project(v1, axis);
            const p2 = Collision.project(v2, axis);

            if (!Collision.overlap(p1, p2)) {
                return false; // separating axis found, no krock
            }
        }

        return true; 
    }

    static getAxes(vertices) {
        const axes = [];
        for (let i = 0; i < vertices.length; i++) {
            const p1 = vertices[i];
            const p2 = vertices[(i + 1) % vertices.length]; 
            
            const v1 = new Vector(p1.x, p1.y);
            const v2 = new Vector(p2.x, p2.y);

            const edge = v1.sub(v2);
            
            axes.push(edge.normal().normalize());
        }
        return axes;
    }

    static project(vertices, axis) {
        let min = Infinity;
        let max = -Infinity;

        for (let v of vertices) {
            const vec = new Vector(v.x, v.y);
            const projection = vec.dot(axis); 
            
            if (projection < min) min = projection;
            if (projection > max) max = projection;
        }
        return { min, max };
    }

    static overlap(p1, p2) {
        return !(p1.max < p2.min || p2.max < p1.min);
    }
}