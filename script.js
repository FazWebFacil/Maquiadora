document.addEventListener('DOMContentLoaded', () => {

    const mobileMenu = document.getElementById('mobileMenu');
    const navMenu = document.getElementById('navMenu');

    // ===========================================
    // 0. LÓGICA DO MENU HAMBURGER
    // ===========================================
    mobileMenu.addEventListener('click', () => {
        // Alterna a classe 'active' para abrir/fechar o menu
        navMenu.classList.toggle('active');
        
        // Alterna o ícone (Hamburger <-> X)
        const icon = mobileMenu.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times'); // fa-times é o ícone 'X'
    });
    
    // Fechar o menu ao clicar em um link (apenas em mobile)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                navMenu.classList.remove('active');
                // Reverte o ícone para o hamburger
                const icon = mobileMenu.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });


    // ===========================================
    // 1. EFEITO DE SCROLL SUAVE
    // ===========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Garante o scroll suave para links internos
            if (this.getAttribute('href') !== '#contato') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    // ===========================================
    // 2. INTEGRAÇÃO DO FORMULÁRIO COM WHATSAPP
    // ===========================================
    const form = document.getElementById('form-agendamento');
    const whatsappNumber = '5511999999999'; // *** SUBSTITUA PELO NÚMERO DE WHATSAPP REAL ***

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = form.querySelector('input[name="nome"]').value;
        const email = form.querySelector('input[name="email"]').value;
        const telefone = form.querySelector('input[name="telefone"]').value;
        const servico = form.querySelector('select[name="servico"]').value;
        const mensagem = form.querySelector('textarea[name="mensagem"]').value;

        // Monta a mensagem formatada para o WhatsApp
        let whatsappMessage = `Olá, Camila! Gostaria de agendar um horário.

*Detalhes do Contato:*
*Nome:* ${nome}
*E-mail:* ${email}
*Telefone:* ${telefone}

*Serviço Desejado:* ${servico}

*Mensagem:*
${mensagem}`;

        // Codifica a mensagem e cria o link
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappLink = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

        // Abre a conversa do WhatsApp
        window.open(whatsappLink, '_blank');

        alert('Sua solicitação foi enviada para o WhatsApp de Camila Rodrigues! Você será redirecionado para a conversa.');
        form.reset();
    });

    // ===========================================
    // 3. REVEAL ON SCROLL (INTERSECTION OBSERVER)
    // ===========================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Adiciona a classe 'show' quando o elemento entra na viewport
                entry.target.classList.add('show');
                // Opcional: Para executar a animação apenas uma vez, descomente a linha abaixo:
                // observer.unobserve(entry.target);
            } else {
                // Opcional: Para que a animação seja executada sempre que o elemento sair da viewport, descomente a linha abaixo:
                // entry.target.classList.remove('show');
            }
        });
    }, {
        // Opções do observador (rootMargin define uma "margem" para disparar o evento)
        rootMargin: '0px',
        threshold: 0.1 // Dispara quando 10% do item está visível
    });
    
    // Seleciona todos os elementos que queremos animar (títulos, textos principais, cards)
    const animatableElements = document.querySelectorAll(
        '.hero-texto h1, .hero-texto p, .hero-botoes, .estatisticas div, ' +
        '#sobre .sobre-texto h2, #sobre .sobre-texto p, .sobre-imagem, .detalhe-item, ' +
        '#servicos h2, .subtitulo, .card-servico, .card-personalizado, ' +
        '.portfolio-grid img, ' + 
        '.card-depoimento, ' +
        '.contato-info, .contato-formulario, .footer-grid div'
    );
    
    // Para cada elemento selecionado, adicionamos a classe 'hidden' e observamos
    animatableElements.forEach((el) => {
        el.classList.add('hidden');
        observer.observe(el);
    });
});