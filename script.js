const reasons = [
  ["01","🌷","Nụ cười của Baby có thể làm một ngày bình thường trở nên tươi sáng."],
  ["02","☁️","Em có nét đáng yêu rất tự nhiên, chẳng cần cố gắng."],
  ["03","🧸","Những lúc trẻ con một chút lại càng khiến em gần gũi."],
  ["04","✨","Em có cá tính và màu sắc riêng, không cần giống bất kỳ ai."],
  ["05","💗","Sự quan tâm nhỏ bé của em cũng có thể khiến người khác ấm lòng."],
  ["06","🌸","Những biểu cảm rất riêng làm em trở nên khó quên."],
  ["07","🫧","Ở cạnh em, những câu chuyện bình thường cũng có thể vui hơn."],
  ["08","🌙","Em xứng đáng được lắng nghe và thấu hiểu."],
  ["09","🍓","Em có quyền nghỉ ngơi, yếu mềm và yêu thương chính mình."],
  ["10","💌","Vì đơn giản, em là Khánh Ngọc — và điều đó đã đủ đặc biệt."]
];
const grid = document.getElementById("reasonsGrid");
reasons.forEach(([number, icon, text]) => {
  const card = document.createElement("article");
  card.className = "reason-card";
  card.innerHTML = `<div class="reason-number">${number}</div><div class="reason-icon">${icon}</div><p>${text}</p>`;
  grid.appendChild(card);
});

const modal = document.getElementById("letterModal");
document.getElementById("openLetter").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("closeLetter").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", e => { if (e.target.dataset.close) modal.classList.remove("open"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.remove("open"); });

const compliments = [
  "Baby không cần cố gắng tỏa sáng — em vốn đã có ánh sáng của riêng mình. ♡",
  "Mong hôm nay có thật nhiều điều nhỏ xinh tìm đến với Khánh Ngọc.",
  "Đừng quên tự khen mình một chút nhé. Baby đã cố gắng nhiều rồi!",
  "Nụ cười của em rất đáng quý. Hãy giữ nó vì chính em trước tiên nhé.",
  "Nếu hôm nay hơi mệt, hãy nghỉ ngơi. Em không cần phải mạnh mẽ mọi lúc.",
  "Khánh Ngọc là phiên bản duy nhất, và đó là điều thật tuyệt. 🌷",
  "Chúc Baby một ngày nhẹ nhàng như mây và ngọt ngào như dâu."
];
let last = -1;
document.getElementById("surpriseButton").addEventListener("click", () => {
  let next;
  do { next = Math.floor(Math.random() * compliments.length); } while (next === last);
  last = next;
  const message = document.getElementById("surpriseMessage");
  message.animate([{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"translateY(0)"}], {duration:350});
  message.textContent = compliments[next];
  burstHearts(7);
});

function burstHearts(count=1) {
  const layer = document.getElementById("hearts-layer");
  for (let i=0; i<count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > .5 ? "♡" : "♥";
    heart.style.left = `${Math.random()*100}%`;
    heart.style.fontSize = `${14+Math.random()*22}px`;
    heart.style.animationDuration = `${3.2+Math.random()*2.5}s`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
}
setInterval(() => { if (Math.random() > .35) burstHearts(1); }, 2300);

document.querySelectorAll(".photo-card input").forEach(input => {
  input.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return alert("Hãy chọn một tệp hình ảnh nhé!");
    const img = event.target.parentElement.querySelector("img");
    const reader = new FileReader();
    reader.onload = e => { img.src = e.target.result; };
    reader.readAsDataURL(file);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navLinks").classList.remove("show");
}));

// Nút nhạc: không tự phát âm thanh để tránh làm phiền khi vừa mở trang.
document.getElementById("musicButton").addEventListener("click", () => {
  alert("Bạn có thể thêm nhạc nền yêu thích bằng thẻ audio trong index.html nhé!");
});
