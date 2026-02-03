// --- PASSWORD ENTRY ---
function checkPassword() {
  const input = document.getElementById("password").value;
  const message = document.getElementById("passMessage");

  const correct = "sneharth"; // default password
  if(input.toLowerCase() === correct) {
    window.location.href = "home.html";
  } else {
    message.innerText = "Incorrect password! Try again 😘";
  }
}

// --- HOME PAGE NAV ---
function goQuiz() {
  window.location.href = "quiz.html";
}

// --- FLOATING HEARTS ---
setInterval(() => {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerText = "💖";
  h.style.left = Math.random()*100 + "vw";
  document.querySelectorAll(".hearts-container").forEach(c => c.appendChild(h));
  setTimeout(()=>h.remove(), 5000);
}, 400);

// --- LOVE QUIZ ---
const quiz = [
  {q:"When is our Anniversary?", a:["10th March","02nd June","07th February"], c:2},
  {q:"What is the most common thing that we do?", a:["Eat together","Fight with each other","Travel together"], c:1},
  {q:"Which is our first movie date?", a:["Ved","Tu Jhoothi Mai Makkar","Bhola"], c:0}
];
let qi = 0;

function loadQuiz() {
  if(!document.getElementById("question")) return;
  document.getElementById("question").innerText = quiz[qi].q;
  const opts = document.getElementById("options");
  opts.innerHTML = "";
  quiz[qi].a.forEach((o,i)=>{
    const btn = document.createElement("button");
    btn.innerText = o;
    btn.onclick = ()=> answerQuiz(i);
    opts.appendChild(btn);
  });
}

// --- SHOW NICE POPUPS ---
function showPopup(isCorrect) {
    const popup = document.createElement("div");
    popup.className = "popup-message " + (isCorrect ? "correct" : "wrong");
    popup.innerText = isCorrect ? "Hehe, for the first time you are right in our relationship!" : "Aghh, I will see you later after this!";

    document.body.appendChild(popup);

    // Animate
    setTimeout(() => {
        popup.style.opacity = 0;
        popup.style.transform = "translate(-50%, -50%) scale(0)";
    }, 1200);

    // Remove from DOM
    setTimeout(() => popup.remove(), 1500);
}

function answerQuiz(i) {
    if(i === quiz[qi].c) showPopup(true);
    else showPopup(false);

    qi++;
    setTimeout(()=>{
        if(qi<quiz.length) loadQuiz();
        else window.location.href="question.html";
    }, 1300);
}

// --- WILL YOU BE MY VALENTINE ---
function moveNo() {
  const noBtn = document.querySelector(".no");
  noBtn.style.transform = `translate(${Math.random()*200-100}px,${Math.random()*200-100}px)`;
}

function goYes() {
  window.location.href = "yes.html";
}

// --- YES PAGE CONFETTI ---
function startConfetti() {
  const canvas = document.getElementById("confetti");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const confetti = [];
  for(let i=0;i<150;i++){
    confetti.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*6+4,
      d: Math.random()*150+1,
      color:`rgb(${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)})`,
      tilt: Math.floor(Math.random()*10)-10
    });
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confetti.forEach(f=>{
      ctx.beginPath();
      ctx.moveTo(f.x+f.tilt,f.y);
      ctx.lineTo(f.x+f.tilt+f.r,f.y+f.r);
      ctx.strokeStyle=f.color;
      ctx.lineWidth=f.r/2;
      ctx.stroke();
      f.y += Math.cos(f.d)+1+f.r/2;
      if(f.y>canvas.height){ f.y=0; f.x=Math.random()*canvas.width;}
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// --- TYPEWRITER LOVE LETTER ---
const letter = `
My Dearest Parth,

Happy Valentine’s Day, my love ❤️
Today feels special not because the calendar says so, but because it gives me a reason to put into words everything my heart feels for you—things I carry silently every single day.

From the moment you came into my life, something shifted inside me. You didn’t just become a part of my world; you changed it. You brought calm where there was chaos, warmth where there was doubt, and a smile that appears even on my hardest days. Loving you feels natural, effortless, and deeply right—like my heart always knew it was meant to find yours.

Parth, you are my comfort and my excitement, my safe place and my biggest adventure. In your presence, I feel seen, heard, and understood in ways I never knew I needed. The way you care, the way you listen, the way you make even ordinary moments feel special—these are the little things that mean everything to me. I find pieces of you in my laughter, my thoughts, and even my dreams.

I love how you are strong yet gentle, confident yet kind. I love how you make me believe in myself, how you stand by me, and how you remind me that I don’t have to face the world alone. With you, love doesn’t feel like a grand promise—it feels like a quiet certainty.

No matter where life takes us, I want you to know this: my heart chooses you, every single day. In happiness and in struggle, in silence and in laughter, I want to walk beside you, holding your hand, growing together. You are not just my Valentine today—you are my forever feeling.

Thank you for being you, for loving me the way you do, and for existing in my life. I hope you always remember how deeply you are loved—by me.

Forever yours,
Sneha 💌✨
`;
let idx = 0;
function startTypewriter() {
  const t = document.getElementById("typedText");
  if(!t) return;
  if(idx<letter.length){
    t.innerHTML += letter.charAt(idx);
    idx++;
    setTimeout(startTypewriter,45);
  }
}

function goRestart() {
  window.location.href = "index.html";
}