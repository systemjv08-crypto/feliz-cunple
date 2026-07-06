/*=========================================================
                UNIVERSO - PARTE 1/3
=========================================================*/

const universe = document.getElementById("universe");
const uctx = universe.getContext("2d");

const fireworks = document.getElementById("fireworks");
const fctx = fireworks.getContext("2d");

const textCanvas = document.getElementById("textCanvas");
const tctx = textCanvas.getContext("2d");

function resizeCanvas() {

    universe.width = fireworks.width = textCanvas.width = window.innerWidth;
    universe.height = fireworks.height = textCanvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/*=========================================================
                    MOUSE
=========================================================*/

const mouse = {

    x: window.innerWidth / 2,
    y: window.innerHeight / 2

};

window.addEventListener("mousemove", e => {

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});

/*=========================================================
                    ESTRELLAS
=========================================================*/

const stars = [];

class Star {

    constructor() {

        this.reset();

        this.y = Math.random() * universe.height;

    }

    reset() {

        this.x = Math.random() * universe.width;
        this.y = -20;

        this.size = Math.random() * 2 + 0.5;

        this.speed = Math.random() * 1.2 + 0.3;

        this.alpha = Math.random();

        this.depth = Math.random() * 0.5 + 0.5;

    }

    update() {

        this.y += this.speed;

        if (this.y > universe.height + 20) {

            this.reset();

        }

    }

    draw() {

        const px = this.x + (mouse.x - universe.width / 2) * 0.01 * this.depth;

        const py = this.y + (mouse.y - universe.height / 2) * 0.01 * this.depth;

        uctx.beginPath();

        uctx.fillStyle = `rgba(255,255,255,${this.alpha})`;

        uctx.arc(px, py, this.size, 0, Math.PI * 2);

        uctx.fill();

    }

}

for (let i = 0; i < 350; i++) {

    stars.push(new Star());

}

/*=========================================================
                POLVO ESPACIAL
=========================================================*/

const dust = [];

class Dust {

    constructor() {

        this.x = Math.random() * universe.width;

        this.y = Math.random() * universe.height;

        this.r = Math.random() * 80 + 30;

        this.speed = Math.random() * 0.2 + 0.05;

        this.color = Math.random() > 0.5
            ? "255,180,0"
            : "120,100,255";

    }

    update() {

        this.y += this.speed;

        if (this.y - this.r > universe.height) {

            this.y = -this.r;

            this.x = Math.random() * universe.width;

        }

    }

    draw() {

        const g = uctx.createRadialGradient(

            this.x,
            this.y,
            0,

            this.x,
            this.y,
            this.r

        );

        g.addColorStop(0, `rgba(${this.color},0.08)`);

        g.addColorStop(1, "transparent");

        uctx.fillStyle = g;

        uctx.beginPath();

        uctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);

        uctx.fill();

    }

}

for (let i = 0; i < 25; i++) {

    dust.push(new Dust());

}

/*=========================================================
                ANIMACIÓN PRINCIPAL
=========================================================*/

function animateUniverse() {

    uctx.clearRect(0, 0, universe.width, universe.height);

    stars.forEach(star => {

        star.update();
        star.draw();

    });

    dust.forEach(cloud => {

        cloud.update();
        cloud.draw();

    });

    requestAnimationFrame(animateUniverse);

}

animateUniverse();

/*=========================================================
        CONTINÚA EN LA PARTE 2/3
=========================================================*/