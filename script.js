// script.js — interactions: theme toggle, typing animation, nav toggle, and scroll reveal

// Theme toggle (persists to localStorage)
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
function applyTheme(theme){
  if(theme === 'light') root.classList.add('light');
  else root.classList.remove('light');
  localStorage.setItem('theme', theme);
}
const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(saved);
themeToggle.addEventListener('click', ()=>{
  const isLight = root.classList.toggle('light');
  applyTheme(isLight ? 'light' : 'dark');
  themeToggle.querySelector('i').classList.toggle('fa-sun', isLight);
  themeToggle.querySelector('i').classList.toggle('fa-moon', !isLight);
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', ()=>{
  navLinks.classList.toggle('hidden');
});

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Typing animation
const typedEl = document.getElementById('typed');
const phrases = [
  'AI & Data Science Student',
  'Future Software Engineer',
  'Tech Enthusiast'
];
let tIdx = 0, charIdx = 0, deleting = false;
function tick(){
  const current = phrases[tIdx];
  if(!deleting){
    typedEl.textContent = current.slice(0, ++charIdx);
    if(charIdx === current.length){
      deleting = true;
      setTimeout(tick, 1000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if(charIdx === 0){
      deleting = false;
      tIdx = (tIdx + 1) % phrases.length;
    }
  }
  setTimeout(tick, deleting ? 60 : 120);
}
tick();

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      if(window.innerWidth <= 900) navLinks.classList.add('hidden');
    }
  });
});

// Simple scroll reveal using IntersectionObserver
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Accessibility: close mobile nav on resize
window.addEventListener('resize', ()=>{
  if(window.innerWidth > 900) navLinks.classList.remove('hidden');
});
