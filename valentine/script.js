const noBtn = document.getElementById("noBtn");
const stage = document.getElementById("stage");

function moveNo() {
  const rect = stage.getBoundingClientRect();
  const x = Math.random() * (rect.width - 100);
  const y = Math.random() * (rect.height - 50);
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

if (noBtn) {
  noBtn.addEventListener("mouseenter", moveNo);
  noBtn.addEventListener("click", () => {
    alert("Hehe 😅 try Yes!");
  });
}

const yesBtn = document.getElementById("yesBtn");
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
  });
}
