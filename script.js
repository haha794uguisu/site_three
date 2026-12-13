
//文字が下からふわっと出てくる
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll('.fade-up');
  console.log('対象要素の数:', targets.length);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      console.log('交差状態:', entry.isIntersecting, entry.target);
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
console.log(screenWidth);
function moving(){
    screenWidth = document.documentElement.clientWidth;
    for(let i = 0; i < MovingImgs.length; i++){
        let aaaaa = (screenWidth * ((1/3) * i + MovingFixedX[i] * (4/3)))- movingX;
        if(aaaaa < screenWidth * (-1/3)){
            MovingFixedX[i] ++;
            aaaaa = (screenWidth * ((1/3) * i + MovingFixedX[i] * (4/3)))- movingX
            console.log(MovingFixedX);
            console.log(aaaaa)
        }
        MovingImgs[i].style.left = `${(screenWidth * ((1/3)* i + MovingFixedX[i] * (4/3)))- movingX}px`;
    }

    movingX += screenWidth * 0.001;
    requestAnimationFrame(moving);
}
requestAnimationFrame(moving);