// Hiệu ứng click vào nút "Kết nối"
document.addEventListener("DOMContentLoaded", function () {
  const connectBtn = document.getElementById("connectBtn");

  connectBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Cảm ơn bạn đã quan tâm! Hãy kết nối với mình qua email: levanthien.dev@gmail.com nhé 😍");
  });
});

const texts = [
  "Đam mê trí tuệ nhân tạo và khát khao ứng dụng công nghệ vào đời sống",
  "Sinh viên UNETI – Không chỉ học tập mà còn sáng tạo và dẫn đầu",
  "Freelancer công nghệ – Biến ý tưởng táo bạo thành sản phẩm thực tế",
  "Không ngừng học hỏi, không ngừng tiến bước trên hành trình tri thức",
  "Khát vọng xây dựng những sản phẩm lập trình hữu ích cho cộng đồng",
  "Kết nối – Chia sẻ – Cùng nhau phát triển trong kỷ nguyên số",
  "Tin rằng sáng tạo chính là chìa khóa mở ra cánh cửa thành công",
  "Giữ vững tinh thần học hỏi suốt đời để chinh phục những đỉnh cao mới"
];

let index = 0;   // chỉ số câu hiện tại
let charIndex = 0; 
let currentText = "";
let isDeleting = false; 
const typingElement = document.getElementById("typing");
const typingSpeed = 100; // tốc độ gõ
const deletingSpeed = 50; // tốc độ xóa
const delayBetweenTexts = 1200; // thời gian dừng giữa 2 câu

function typeEffect() {
  if (index >= texts.length) index = 0;
  currentText = texts[index];

  if (!isDeleting && charIndex <= currentText.length) {
    typingElement.textContent = currentText.substring(0, charIndex++);
    setTimeout(typeEffect, typingSpeed);
  } else if (isDeleting && charIndex >= 0) {
    typingElement.textContent = currentText.substring(0, charIndex--);
    setTimeout(typeEffect, deletingSpeed);
  } else if (!isDeleting && charIndex > currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, delayBetweenTexts);
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    index++;
    setTimeout(typeEffect, typingSpeed);
  }
}

// chạy hiệu ứng
typeEffect();

// Lấy canvas và context
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let numStars = 50;

// Resize canvas full màn hình
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Khởi tạo sao
function createStars() {
  stars = [];
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * canvas.width
    });
  }
}
createStars();

// Vẽ sao
function drawStars() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  for (let i = 0; i < numStars; i++) {
    let star = stars[i];

    // Hiệu ứng 3D
    let k = 128.0 / star.z;
    let x = (star.x - canvas.width / 2) * k + canvas.width / 2;
    let y = (star.y - canvas.height / 2) * k + canvas.height / 2;

    if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height) {
      // Reset lại sao khi bay ra ngoài
      stars[i] = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: canvas.width
      };
    } else {
      let size = (1 - star.z / canvas.width) * 3; // kích thước thay đổi theo khoảng cách
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Di chuyển sao (z giảm để tạo hiệu ứng bay tới)
    star.z -= 0.5;
    if (star.z <= 0) {
      star.z = canvas.width;
    }
  }
}

// Animation loop
function animate() {
  drawStars();
  requestAnimationFrame(animate);
}
animate();

document.addEventListener("click", function () {
  const music = document.getElementById("bgMusic");

  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});
