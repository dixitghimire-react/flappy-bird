const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 600;

let gameStarted = false;
let gameOver = false;
let score = 0;

const gravity = 0.5;
const jump = -8;

let bird = {
    x: 80,
    y: 200,
    width: 30,
    height: 30,
    velocity: 0
};

let pipes = [];
const pipeWidth = 60;
const pipeGap = 150;
const pipeSpeed = 2;

function createPipe() {
    const topHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;
    pipes.push({
        x: canvas.width,
        top: topHeight,
        bottom: canvas.height - topHeight - pipeGap
    });
}

function drawBird() {
    ctx.fillStyle = "yellow";
    ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
}

function drawPipes() {
    ctx.fillStyle = "green";
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
        ctx.fillRect(pipe.x, canvas.height - pipe.bottom, pipeWidth, pipe.bottom);
    });
}

function update() {
    if (!gameStarted || gameOver) return;

    bird.velocity += gravity;
    bird.y += bird.velocity;

    pipes.forEach(pipe => {
        pipe.x -= pipeSpeed;

        // Collision detection
        if (
            bird.x < pipe.x + pipeWidth &&
            bird.x + bird.width > pipe.x &&
            (bird.y < pipe.top ||
            bird.y + bird.height > canvas.height - pipe.bottom)
        ) {
            gameOver = true;
            document.getElementById("startMessage").innerText = "Game Over! Click to Restart";
        }

        // Score
        if (pipe.x + pipeWidth === bird.x) {
            score++;
            document.getElementById("score").innerText = score;
        }
    });

    // Ground / ceiling collision
    if (bird.y + bird.height > canvas.height || bird.y < 0) {
        gameOver = true;
        document.getElementById("startMessage").innerText = "Game Over! Click to Restart";
    }

    // Remove offscreen pipes
    pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBird();
    drawPipes();
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

function startGame() {
    if (!gameStarted) {
        gameStarted = true;
        document.getElementById("startMessage").style.display = "none";
        setInterval(createPipe, 2000);
    }

    if (gameOver) {
        // Reset game
        bird.y = 200;
        bird.velocity = 0;
        pipes = [];
        score = 0;
        gameOver = false;
        document.getElementById("score").innerText = score;
        document.getElementById("startMessage").style.display = "none";
    }

    bird.velocity = jump;
}

document.addEventListener("click", startGame);
document.addEventListener("keydown", e => {
    if (e.code === "Space") startGame();
});

loop();