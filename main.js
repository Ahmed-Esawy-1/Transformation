// Letter & Background
const letter = document.getElementById("letter");
const letterInput = document.getElementById("letterInput");
const fontSize = document.getElementById("fontSize");
const fontSizeNum = document.getElementById("fontSizeNum");
const color = document.getElementById("color");
const fontSelector = document.getElementById("fontSelector");
// Translate
const tx = document.getElementById("tx");
const txn = document.getElementById("txn");
const ty = document.getElementById("ty");
const tyn = document.getElementById("tyn");
// Scale
const sx = document.getElementById("sx");
const sxn = document.getElementById("sxn");
const sy = document.getElementById("sy");
const syn = document.getElementById("syn");
// Rotate
const rot = document.getElementById("rot");
const rotn = document.getElementById("rotn");
// Skew
const kx = document.getElementById("kx");
const kxn = document.getElementById("kxn");
const ky = document.getElementById("ky");
const kyn = document.getElementById("kyn");
// Origin
const origin = document.getElementById("origin");
// Grid
const gridCheck = document.getElementById("gridCheck");
const grid = document.getElementById("grid");


// What is Letter display
letterInput.addEventListener("input", () => {
  let v = letterInput.value;
  letterInput.value = v[0] ?? "";
  letter.textContent = v[0] ?? "F";
});
// Letter Font Family
fontSelector.addEventListener("change", () => {
  letter.style.fontFamily = fontSelector.value;
});
// Letter Font Size
fontSize.addEventListener("input", () => {
  fontSizeNum.value = fontSize.value;
  letter.style.fontSize = fontSize.value + "px";
});
fontSizeNum.addEventListener("input", () => {
  fontSize.value = fontSizeNum.value;
  letter.style.fontSize = fontSizeNum.value + "px";
});
// Letter Color
color.addEventListener("input", () => {
  letter.style.color = color.value;
});
// Handel Transform Inputs
function bindRange(range, num) {
  range.addEventListener("input", () => {
    num.value = range.value;
    updateLetter();
  });
  num.addEventListener("input", () => {
    range.value = num.value;
    updateLetter();
  });
}
function updateLetter() {
  letter.style.transformOrigin = origin.value;
  letter.style.transform = `translate(${tx.value}px, ${ty.value}px) rotate(${rot.value}deg) skew(${kx.value}deg, ${ky.value}deg) scale(${sx.value}, ${sy.value})`;
}
bindRange(tx, txn, "tx");
bindRange(ty, tyn, "ty");
bindRange(sx, sxn, "sx");
bindRange(sy, syn, "sy");
bindRange(rot, rotn, "rot");
bindRange(kx, kxn, "kx");
bindRange(ky, kyn, "ky");
// Origin
origin.addEventListener("change", updateLetter);
// Grid
gridCheck.addEventListener("change", () => {
  grid.style.display = gridCheck.checked ? "block" : "none";
});


// Reset Input
document.getElementById("reset").addEventListener("click", () => {
  // Letter
  letterInput.value = "F";
  letter.textContent = "F";
  fontSelector.value = "system-ui";
  letter.style.fontFamily = "system-ui";
  fontSize.value = 200;
  fontSizeNum.value = 200;
  letter.style.fontSize = "200px";
  letter.style.color = "#7c3aed";
  color.value = "#7c3aed";
  // transform
  tx.value = ty.value = 0;
  txn.value = tyn.value = 0;

  sx.value = sy.value = 1;
  sxn.value = syn.value = 1;

  rot.value = 0;
  rotn.value = 0;

  kx.value = ky.value = 0;
  kxn.value = kyn.value = 0;

  origin.value = "50% 50%";
  // grid
  gridCheck.checked = false;
  grid.style.display = "none";

  updateLetter();
});

// Drag to translate
let dragging = false,
  startX = 0,
  startY = 0,
  startTX = 0,
  startTY = 0;
letter.addEventListener("pointerdown", (e) => {
  dragging = true;
  letter.setPointerCapture(e.pointerId);
  startX = e.clientX;
  startY = e.clientY;
  startTX = parseFloat(tx.value);
  startTY = parseFloat(ty.value);
  letter.style.cursor = "grabbing";
});
window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  tx.value = Math.round(startTX + dx);
  txn.value = tx.value;
  ty.value = Math.round(startTY + dy);
  tyn.value = ty.value;
  updateLetter();
});
window.addEventListener("pointerup", (e) => {
  if (dragging) {
    dragging = false;
    letter.releasePointerCapture(e.pointerId);
    letter.style.cursor = "grab";
  }
});

// initial
letter.style.fontSize = fontSize.value + "px";
letter.style.color = color.value;
letter.style.fontFamily = fontSelector.value;
updateLetter();
