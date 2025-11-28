// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Botão CTA principal
document.getElementById("cta-btn").addEventListener("click", () => {
  const contactSection = document.getElementById("contact");
  contactSection.scrollIntoView({ behavior: 'smooth' });
});

// Formulário de contato
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;
  
  // Validação básica
  if (!name || !email || !message) {
    alert("Por favor, preencha todos os campos obrigatórios!");
    return;
  }
  
  // Simular envio
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");
  
  form.style.display = "none";
  successMessage.style.display = "block";
  
  // Limpar formulário
  form.reset();
  
  // Mostrar formulário novamente após 5 segundos
  setTimeout(() => {
    form.style.display = "block";
    successMessage.style.display = "none";
  }, 5000);
});

// Adicionar animação ao navbar ao fazer scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});