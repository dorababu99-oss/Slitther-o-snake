const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snake = [{ x: 200, y: 200 }];
let dir = { x: 2, y: 0 };
let food = randomFood();

function randomFood() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height
  };
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const head = {
    x: snake[0].x + dir.x,
    y: snake[0].y + dir.y
  };

  snake.unshift(head);

  const dx = head.x - food.x;
  const dy = head.y - food.y;

  if (Math.sqrt(dx * dx + dy * dy) < 10) {
    food = randomFood();
  } else {
    snake.pop();
  }

  drawCircle(food.x, food.y, 6, "red");

  snake.forEach((p, i) => {
    drawCircle(p.x, p.y, 8, i === 0 ? "lime" : "green");
  });

  requestAnimationFrame(update);
}

document.addEventListener("touchmove", e => {
  const t = e.touches[0];
  dir.x = (t.clientX - snake[0].x) * 0.02;
  dir.y = (t.clientY - snake[0].y) * 0.02;
});

document.addEventListener("mousemove", e => {
  dir.x = (e.clientX - snake[0].x) * 0.02;
  dir.y = (e.clientY - snake[0].y) * 0.02;
});

update();
