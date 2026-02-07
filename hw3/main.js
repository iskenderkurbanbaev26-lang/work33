const field = document.getElementById("block");
const box = document.getElementById("box");

let x = 0, y = 0;
const speed = 5;

setInterval(() => {
  const maxX = block.clientWidth - box.offsetWidth;
  const maxY = block.clientHeight - box.offsetHeight;

  box.style.left = x + "px";
  box.style.top = y + "px";

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;
}, 16);

document.onkeydown = (e) => {
  if (e.key === "ArrowUp") y -= speed;
  if (e.key === "ArrowDown") y += speed;
  if (e.key === "ArrowLeft") x -= speed;
  if (e.key === "ArrowRight") x += speed;
};
