// --- Skill Bars Animation ---
window.addEventListener('scroll', () => {
    const skills = document.querySelectorAll('.skill-fill');
    skills.forEach(skill => {
        const top = skill.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if(top < windowHeight -50){
            skill.style.width = skill.getAttribute('data-width');
        }
    });
});

// --- Particle Animation for Hero Section ---
const canvas = document.getElementById('heroParticles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particlesArray = [];
class Particle {
    constructor(){
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }
    update(){
        this.x += this.speedX;
        this.y += this.speedY;
        if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw(){
        ctx.fillStyle = 'rgba(140,82,255,0.7)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fill();
    }
}

function initParticles(){
    particlesArray.length = 0;
    for(let i=0; i<100; i++){
        particlesArray.push(new Particle());
    }
}

function animateParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p => {p.update(); p.draw();});
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

initParticles();
animateParticles();



// Animate section separators when in view
const separators = document.querySelectorAll('.section-separator');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

separators.forEach(separator => observer.observe(separator));



const items = document.querySelectorAll(".timeline-item");

function showTimeline() {
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < triggerBottom) {
      item.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", showTimeline);
showTimeline();

const cursorDot = document.querySelector('.custom-cursor-dot');
const cursorOutline = document.querySelector('.custom-cursor-outline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;
const delay = 8;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});

function animateOutline() {
    outlineX += (mouseX - outlineX) / delay;
    outlineY += (mouseY - outlineY) / delay;
    cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
    requestAnimationFrame(animateOutline);
}

animateOutline();

const nameElement = document.getElementById("name");
const text = nameElement.textContent;
nameElement.textContent = "";

text.split("").forEach((char, index) => {
  const span = document.createElement("span");
  span.textContent = char;
  span.style.animationDelay = `${index * 0.1}s`; // stagger animation
  nameElement.appendChild(span);
});


const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');

    // Swap the icon
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
});



const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "linear-gradient(90deg, #8c52ff, #ff52c8)";
progressBar.style.zIndex = "1000";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrollPercent + "%";
});

function launchConfetti() {
  for(let i=0; i<30; i++){
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    setTimeout(()=> confetti.remove(), 3000);
  }
}
document.querySelector(".resume-btn").addEventListener("click", launchConfetti);


function typeWriter(element, text, speed = 100) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}
const heroText = document.querySelector("#hero .hero-left p");
heroText.textContent = "";
typeWriter(heroText, "Aspiring Full Stack Developer", 70);

const skills = document.querySelectorAll('.skill');
const container = document.querySelector('.skill-progress-container');
const skillName = container.querySelector('.skill-name');
const progressFill = container.querySelector('.progress-fill');

skills.forEach(skill => {
  skill.addEventListener('click', () => {
    const level = skill.getAttribute('data-level'); // get skill level
    skillName.textContent = skill.textContent; // show skill name
    progressFill.style.width = level + '%'; // animate progress
    container.style.display = 'block'; // show the progress bar container
  });
});


// function floatingShapes() {
//   for(let i=0; i<20; i++){
//     const shape = document.createElement("div");
//     shape.classList.add("floating-shape");
//     shape.style.left = Math.random() * 100 + "vw";
//     shape.style.animationDuration = (Math.random() * 5 + 5) + "s";
//     document.body.appendChild(shape);
//     setTimeout(() => shape.remove(), 10000);
//   }
// }
// setInterval(floatingShapes, 3000);


const topBtn = document.createElement("button");
topBtn.textContent = "⬆";
topBtn.className = "scroll-top";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

let views = localStorage.getItem("views") || 0;
views++;
localStorage.setItem("views", views);
const counter = document.createElement("p");
counter.textContent = `👀 ${views} people visited this site`;
document.querySelector("footer").appendChild(counter);

document.addEventListener("click", () => {
  for(let i=0;i<10;i++){
    const emoji = document.createElement("div");
    emoji.textContent = ["˚","✧","⊹","⋆","⊹"][Math.floor(Math.random()*5)];
    emoji.className = "emoji-rain";
    emoji.style.left = Math.random()*100 + "vw";
    document.body.appendChild(emoji);
    setTimeout(()=> emoji.remove(),3000);
  }
});

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop default redirect
  formStatus.textContent = "Sending...";

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formStatus.style.color = "green";
      formStatus.textContent = "Message sent successfully!";
      form.reset(); // clear inputs
    } else {
      formStatus.style.color = "red";
      formStatus.textContent = "Oops! Something went wrong. Try again.";
    }
  } catch (error) {
    formStatus.style.color = "red";
    formStatus.textContent = "Network error. Please try later.";
  }
});




// const line = document.querySelector('.moving-line');

// window.addEventListener('scroll', () => {
//   const y = window.scrollY;

//   let angle;
//   if (y < 1300) {
//     angle = -15; // slant right
//   } else if (y < 1900) {
//     angle = 15; // slant left
//   } else if (y < 2400) {
//     angle = -15;
//   } else {
//     angle = 15;
//   }

//   line.style.transform = `rotate(${angle}deg) translate(${y * 0.5}px, ${y * 0.2}px)`;
// });


