/* Inicializa a navegação e retorna uma função para atualizar o link ativo. */
export function initNavigation() {
    /*
       01. NAVEGAÇÃO MOBILE
    */

    // Seleciona os elementos do menu
    const menuToggle = document.querySelector('#menu-toggle');
    const navigation = document.querySelector('#navigation');

    // Controla o estado de abertura do menu
    function setMenu(open) {
        menuToggle.setAttribute('aria-expanded', String(open));
        navigation.classList.toggle('is-open', open);
        const en = document.documentElement.lang === 'en';
        menuToggle.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Fechar menu') : (en ? 'Open menu' : 'Abrir menu'));
        menuToggle.dataset.i18nLabel = open ? 'header.close-menu' : 'header.open-menu';
    }

    // Alterna entre abrir e fechar o menu
    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenu(!isOpen);
    });

    // Fecha o menu ao clicar em um link de navegação
    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            setMenu(false);
        });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', event => {
        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            setMenu(false);
        }
    });

    // Fecha o menu ao pressionar a tecla Escape
    document.addEventListener('keydown', event => {
        if (
            event.key === 'Escape' &&
            menuToggle.getAttribute('aria-expanded') === 'true'
        ) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Fecha o menu mobile ao retornar para a versão desktop
    window.matchMedia('(min-width: 761px)')
        .addEventListener('change', event => {
            if (event.matches) {
                setMenu(false);
            }
        });


    /*
       02. NAVEGAÇÃO ATIVA
    */

    // Seleciona todos os links de navegação
    const navLinks = [...navigation.querySelectorAll('a')];

    // Obtém as seções correspondentes aos links
    const sections = navLinks.map(link => {
        return document.querySelector(link.getAttribute('href'));
    });

    // Controla as atualizações durante a rolagem
    let scrollQueued = false;

    // Identifica e destaca a seção atual
    function updateActiveNavigation() {
        scrollQueued = false;
        let active = '';

        const offset = document.querySelector('.site-header').offsetHeight + 110;

        // Identifica a seção atualmente visualizada
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= offset) {
                active = '#' + section.id;
            }
        }

        // Destaca a seção de contato ao chegar ao final da página
        if (
            window.scrollY > 0 &&
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 4
        ) {
            active = '#contato';
        }

        // Atualiza o estado dos links de navegação
        navLinks.forEach(link => {
            if (link.getAttribute('href') === active) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    // Monitora a rolagem da página
    window.addEventListener('scroll', () => {
        if (!scrollQueued) {
            scrollQueued = true;
            requestAnimationFrame(updateActiveNavigation);
        }
    }, { passive: true });

    // Atualiza a navegação ao redimensionar a janela
    window.addEventListener('resize', updateActiveNavigation, { passive: true });

    updateActiveNavigation();
    return updateActiveNavigation;
}

