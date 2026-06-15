// Seleção dos elementos do DOM
const themeToggleBtn = document.getElementById('theme-toggle');
const actionBtn = document.getElementById('action-btn');
const countSpan = document.getElementById('count');

// 1. Lógica de Alternância de Tema (Equilíbrio Dia/Noite - Claro/Escuro)
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// 2. Lógica de Interação Social (Contador de Apoio)
let supported = false;

actionBtn.addEventListener('click', () => {
    let currentCount = parseInt(countSpan.textContent);
    
    if (!supported) {
        // Se ainda não apoiou, adiciona o apoio
        countSpan.textContent = currentCount + 1;
        actionBtn.textContent = 'Obrigado pelo apoio!';
        actionBtn.style.backgroundColor = '#8d6e63'; // Muda para cor terra (confirmado)
        supported = true;
    } else {
        // Se clicar novamente, remove o apoio (permite alternar)
        countSpan.textContent = currentCount - 1;
        actionBtn.textContent = 'Apoiado!';
        actionBtn.style.backgroundColor = ''; // Retorna ao verde padrão
        supported = false;
    }
});