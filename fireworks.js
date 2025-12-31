const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

let w, h;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const duration = 2000;
const chars = "FIREWORKS";

function circle(x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function rocket(x, y, id, t) {
  ctx.fillStyle = "white";
  let r = 2 + 10 * t;
  circle(x, y, r);
}

function explosion(pts, x, y, id, t) {
  for (let i = 0; i < pts; i++) {
    const angle = (Math.PI * 2 * i) / pts;
    const radius = t * 150;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;

    ctx.fillStyle = `hsl(${id * 50}, 100%, 60%)`;
    circle(px, py, 2);
  }
}

function firework(time, i, pts) {
  let t = (time + i * 200) % duration;
  let id = i + chars.length * Math.floor(time / duration);
  t /= duration;

  let x = ((i + 1) * w) / 6;
  let y = h * (1 - t);

  if (t < 0.33) {
    rocket(x, y, id, t * 3);
  } else {
    explosion(pts, x, y, id, (t - 0.33) * 1.5);
  }
}

function animate(time) {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 5; i++) {
    firework(time, i, 40);
  }

  requestAnimationFrame(animate);
}

animate(0);
