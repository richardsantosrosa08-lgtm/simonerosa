const elemInformacoes = document.querySelector(".informacoes");
const elemBotaoInformacoes = document.querySelector(".button-informacoes");

// Botão de informações
elemBotaoInformacoes.addEventListener("click", function () {
  elemInformacoes.classList.toggle("visivel");

  if (elemInformacoes.classList.contains("visivel")) {
    elemBotaoInformacoes.textContent = "Ocultar Informações";
  } else {
    elemBotaoInformacoes.textContent = "Exibir Informações";
  }
});

// Toggle de modo claro/escuro
document.getElementById("modo").addEventListener("change", () => {
  document.body.classList.toggle("light");
});

// Scroll reveal
const elementos = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    } else {
      entry.target.classList.remove('active'); // remove quando sai da tela
    }
  });
}, { threshold: 0.2 });

elementos.forEach(el => observer.observe(el));