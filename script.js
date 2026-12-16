
//文字が下からふわっと出てくる
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0,
    rootMargin: "0px"
  });

  targets.forEach(target => observer.observe(target));
});


//スクロールをなめらかにする
let currentY = window.scrollY;
let targetY = window.scrollY;
const ease = 0.075; // 小さいほどゆっくり滑らか（0.05〜0.15が目安）

window.addEventListener(
  "wheel",
  (e) => {
    // ブラウザ標準の即時スクロールを抑止
    e.preventDefault();

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    targetY = Math.max(0, Math.min(targetY + e.deltaY, maxScroll));
  },
  { passive: false }
);

function smoothScroll() {
  currentY += (targetY - currentY) * ease;

  // 目標との差がごくわずかになったらピタッと止める
  if (Math.abs(targetY - currentY) < 0.5) {
    currentY = targetY;
  }

  window.scrollTo(0, currentY);
  requestAnimationFrame(smoothScroll);
}

smoothScroll();


//サイドバー関連
const menuBlur = document.getElementById('menuBlur');
const menuDisplay = document.getElementById('menu');

function showMenu(){
  menuBlur.style.opacity = 1;
  menuDisplay.style.opacity = 1;
  menuDisplay.style.left = `75%`;
  menuBlur.style.zIndex = 130;
  menuDisplay.style.zIndex = 131;
}

function hideMenu(){
  menuBlur.style.opacity = 0;
  menuDisplay.style.opacity = 0;
  menuDisplay.style.left = `100%`;
  setTimeout(() => {
    menuBlur.style.zIndex = -2;
    menuDisplay.style.zIndex = -1;
  }, 800);
}


//写真スクロール
const MovingImgs = [
  document.getElementById('MovingImg1'),
  document.getElementById('MovingImg2'),
  document.getElementById('MovingImg3'),
  document.getElementById('MovingImg4'),
];

let MovingFixedX = [
  0,0,0,0
];

let screenWidth = document.documentElement.clientWidth;

let movingX = 0;
function moving(){
  screenWidth = document.documentElement.clientWidth;
  for(let i = 0; i < MovingImgs.length; i++){
    let aaaaa = (screenWidth * ((1/3) * i + MovingFixedX[i] * (4/3)))- movingX;
    if(aaaaa < screenWidth * (-1/3)){
      MovingFixedX[i] ++;
      aaaaa = (screenWidth * ((1/3) * i + MovingFixedX[i] * (4/3)))- movingX;
    }
    MovingImgs[i].style.left = `${(screenWidth * ((1/3)* i + MovingFixedX[i] * (4/3)))- movingX}px`;
  }

  movingX += screenWidth * 0.001;
  requestAnimationFrame(moving);
}
requestAnimationFrame(moving);
