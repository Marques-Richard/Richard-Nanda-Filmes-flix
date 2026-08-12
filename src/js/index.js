// =====================================
// FUNÇÃO PARA ROLAR O CARROSSEL - VERSÃO GARANTIDA
// =====================================

function scrollCarrossel(botao, direcao) {
    // Pega o container pai
    const wrapper = botao.parentElement;
    const scrollContainer = wrapper.querySelector('.filmes-scroll');
    
    if (!scrollContainer) {
        console.error('Container não encontrado');
        return;
    }
    
    // Calcula a largura para rolar (2 cards)
    const primeiroCard = scrollContainer.querySelector('.filme-card');
    if (!primeiroCard) return;
    
    const cardLargura = primeiroCard.offsetWidth + 15; // 15px é o gap
    const rolar = cardLargura * 2;
    
    // Rola
    if (direcao === 'left') {
        scrollContainer.scrollLeft -= rolar;
    } else {
        scrollContainer.scrollLeft += rolar;
    }
}

// =====================================
// SISTEMA DE BUSCA
// =====================================

document.getElementById('formBusca').addEventListener('submit', function(e) {
    e.preventDefault();

    const termoBusca = document.getElementById('inputBusca').value.toLowerCase().trim();
    const filmes = document.querySelectorAll('.filme-card');
    let totalEncontrados = 0;

    filmes.forEach(filme => {
        const titulo = filme.getAttribute('data-titulo').toLowerCase();
        const categoria = filme.getAttribute('data-categoria').toLowerCase();

        if (titulo.includes(termoBusca) || categoria.includes(termoBusca) || termoBusca === '') {
            filme.style.display = 'block';
            filme.style.opacity = '1';
            totalEncontrados++;
        } else {
            filme.style.display = 'none';
            filme.style.opacity = '0';
        }
    });

    let msgElement = document.getElementById('resultado-busca');
    if (!msgElement) {
        msgElement = document.createElement('div');
        msgElement.id = 'resultado-busca';
        msgElement.style.cssText = `
            color: #fff;
            text-align: center;
            padding: 20px;
            font-size: 1.2rem;
            margin: 20px 0;
            transition: opacity 0.5s ease;
        `;
        const primeiroContainer = document.querySelector('.container');
        if (primeiroContainer) primeiroContainer.prepend(msgElement);
    }

    if (termoBusca === '') {
        msgElement.textContent = '🎬 Mostrando todos os filmes';
        msgElement.style.color = '#888';
    } else if (totalEncontrados > 0) {
        msgElement.textContent = `🎯 Encontrados ${totalEncontrados} resultados para "${termoBusca}"`;
        msgElement.style.color = '#00ff88';
    } else {
        msgElement.textContent = `😕 Nenhum filme encontrado para "${termoBusca}"`;
        msgElement.style.color = '#ff4444';
    }

    clearTimeout(window.timeoutBusca);
    window.timeoutBusca = setTimeout(() => {
        msgElement.style.opacity = '0';
        setTimeout(() => {
            msgElement.textContent = '';
            msgElement.style.opacity = '1';
        }, 500);
    }, 5000);
});

// =====================================
// MODAL - PREENCHER DADOS
// =====================================

document.querySelectorAll('.btn-detalhes').forEach(botao => {
    botao.addEventListener('click', function() {
        const card = this.closest('.filme-card');
        if (!card) return;

        const titulo = card.getAttribute('data-titulo') || 'Título não disponível';
        const categoria = card.getAttribute('data-categoria') || 'categoria';
        const imagem = card.querySelector('img')?.src || '';
        const alt = card.querySelector('img')?.alt || '';

        document.getElementById('modalTitulo').textContent = titulo;
        document.getElementById('modalTituloDetalhe').textContent = titulo;
        document.getElementById('modalImagem').src = imagem;
        document.getElementById('modalImagem').alt = alt;

        const categorias = {
            'acao': 'Ação',
            'aventura': 'Aventura',
            'ficcao': 'Ficção Científica',
            'romance': 'Romance',
            'series': 'Séries',
            'assistidos': 'Assistidos'
        };
        document.getElementById('modalCategoria').textContent = categorias[categoria] || categoria;
    });
});

// =====================================
// SCROLL SUAVE NAVBAR
// =====================================

document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        }
    });
});

// =====================================
// FECHAR NAVBAR MOBILE
// =====================================

document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.getElementById('navbarScroll');
        if (navbarCollapse) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
        }
    });
});

// =====================================
// TOUCH DEVICES
// =====================================

if ('ontouchstart' in window) {
    document.querySelectorAll('.filme-card').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
}

// =====================================
// CONTADOR ASSISTIDOS
// =====================================

function contarAssistidos() {
    const assistidos = document.querySelectorAll('.assistido');
    const contador = document.getElementById('contador-assistidos');
    if (contador) {
        contador.textContent = `${assistidos.length} filmes assistidos`;
    }
}

document.addEventListener('DOMContentLoaded', contarAssistidos);

// =====================================
// ANIMAÇÃO AO ROLAR
// =====================================

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.categoria').forEach(categoria => {
        categoria.style.opacity = '0';
        categoria.style.transform = 'translateY(30px)';
        categoria.style.transition = 'all 0.8s ease';
        observer.observe(categoria);
    });
}

// =====================================
// PREVENT DEFAULT LINKS VAZIOS
// =====================================

document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => e.preventDefault());
});

console.log('🚀 FR-flix carregado com sucesso!');
console.log(`📊 Total de filmes: ${document.querySelectorAll('.filme-card').length}`);






// =====================================
// CARROSSEL INFINITO - CLONE DOS CARDS
// =====================================

function carrosselInfinito() {
    // Pega todos os carrosséis
    const carrosseis = document.querySelectorAll('.filmes-scroll');
    
    carrosseis.forEach(carrossel => {
        // Pega todos os cards do carrossel
        const cards = carrossel.querySelectorAll('.filme-card');
        if (cards.length === 0) return;
        
        // Clona os cards para criar o efeito infinito
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            carrossel.appendChild(clone);
        });
        
        // Ajusta a posição inicial para o meio
        const cardWidth = cards[0].offsetWidth + 15;
        const scrollAmount = cardWidth * cards.length;
        carrossel.scrollLeft = scrollAmount / 2;
        
        // Função para loop infinito
        function verificarLoop() {
            const maxScroll = carrossel.scrollWidth - carrossel.clientWidth;
            
            // Se chegou no final, volta para o início suavemente
            if (carrossel.scrollLeft >= maxScroll - 10) {
                carrossel.scrollTo({
                    left: carrossel.scrollWidth / 2 - carrossel.clientWidth,
                    behavior: 'auto'
                });
            }
            
            // Se chegou no início, vai para o final
            if (carrossel.scrollLeft <= 10) {
                carrossel.scrollTo({
                    left: carrossel.scrollWidth / 2,
                    behavior: 'auto'
                });
            }
        }
        
        // Verifica a cada 100ms
        setInterval(verificarLoop, 100);
    });
}

// Executa após a página carregar
document.addEventListener('DOMContentLoaded', carrosselInfinito);