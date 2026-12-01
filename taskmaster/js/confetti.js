/*CONFETTI*/
function burst() {
  if (reduceMotion) return;
  const box = $("confetti");
  const colors = ["#0e7c66", "#e8a317", "#e4572e", "#3d5a80", "#98c1d9"];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("i");
    piece.style.background = colors[i % colors.length];
    box.appendChild(piece);
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 140;
    const x = Math.cos(angle) * dist;
    const y = Math.sin(angle) * dist + 60; // +60 makes pieces fall a little
    piece.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + x + "px, " + y + "px) rotate(" + Math.random() * 720 + "deg)", opacity: 0 }
      ],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }
    ).onfinish = function () { piece.remove(); };
  }
}
