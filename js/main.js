// Interações mínimas: menu mobile, scroll suave e validação simples do formulário
document.addEventListener('DOMContentLoaded', function(){
  // ano no footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if(toggle && nav){
    toggle.addEventListener('click',()=>{
      nav.classList.toggle('open');
      if(nav.classList.contains('open')){
        nav.style.display = 'block';
      } else {
        nav.style.display = '';
      }
    });
  }

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  })

  // form validation basic
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if(!name){
        feedback.textContent = 'Por favor, informe seu nome.';feedback.style.color='crimson';return;
      }
      if(!validateEmail(email)){
        feedback.textContent = 'Por favor, informe um email válido.';feedback.style.color='crimson';return;
      }
      // Simula envio
      feedback.style.color='green';
      feedback.textContent = 'Mensagem enviada! Obrigado — retornaremos em breve.';
      form.reset();
    })
  }

  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});