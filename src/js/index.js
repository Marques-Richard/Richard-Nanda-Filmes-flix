// =====================================
// FUNÇÃO PARA ROLAR O CARROSSEL
// =====================================

function scrollCarrossel(botao, direcao) {
    // Encontra o container de scroll mais próximo
    const wrapper = botao.closest('.carrossel-wrapper');
    if (!wrapper) {
        console.error('Wrapper não encontrado!');
        return;
    }
    
    const scrollContainer = wrapper.querySelector('.filmes-scroll');
    if (!scrollContainer) {
        console.error('Container de scroll não encontrado!');
        return;
    }
    
    // Calcula a largura do card + gap
    const primeiroCard = scrollContainer.querySelector('.filme-card');
    if (!primeiroCard) {
        console.error('Nenhum card encontrado!');
        return;
    }
    
    const cardWidth = primeiroCard.offsetWidth;
    const gap = 15;
    const scrollAmount = (cardWidth + gap) * 2;
    
    if (direcao === 'left') {
        scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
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
// VERIFICAR BOTÕES DE SCROLL
// =====================================

function verificarScrollButtons() {
    document.querySelectorAll('.carrossel-wrapper').forEach(wrapper => {
        const scrollContainer = wrapper.querySelector('.filmes-scroll');
        const leftBtn = wrapper.querySelector('.btn-scroll-left');
        const rightBtn = wrapper.querySelector('.btn-scroll-right');
        
        if (scrollContainer && leftBtn && rightBtn) {
            const hasScroll = scrollContainer.scrollWidth > scrollContainer.clientWidth;
            if (window.innerWidth <= 768) {
                leftBtn.style.display = hasScroll ? 'flex' : 'none';
                rightBtn.style.display = hasScroll ? 'flex' : 'none';
            } else {
                leftBtn.style.display = 'flex';
                rightBtn.style.display = 'flex';
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    verificarScrollButtons();
    window.addEventListener('resize', verificarScrollButtons);
    console.log('🚀 FR-flix carregado com sucesso!');
    console.log(`📊 Total de filmes: ${document.querySelectorAll('.filme-card').length}`);
});

// =====================================
// PREVENT DEFAULT LINKS VAZIOS
// =====================================

document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => e.preventDefault());
});