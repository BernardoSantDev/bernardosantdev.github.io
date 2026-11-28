
/* Categorias disponíveis para filtragem */

const categories = [
    { id: 'all', pt: 'Todos', en: 'All' },
    { id: 'data', pt: 'Dados', en: 'Data' },
    { id: 'engineering', pt: 'Engenharia de dados', en: 'Data engineering' },
    { id: 'research', pt: 'Pesquisa', en: 'Research' },
    { id: 'ai', pt: 'IA', en: 'AI' },
    { id: 'software', pt: 'Software', en: 'Software' }
];

/* Inicialização dos filtros */

export function initProjectFilters(onChange = () => {}) {

    // Seleciona os elementos da seção de projetos
    const toolbar = document.querySelector('.project-toolbar');
    const grid = document.querySelector('#project-grid');
    const counter = document.querySelector('#project-count');

    // Define a categoria inicial
    let activeCategory = 'all';

    // Cria o contêiner dos filtros
    const filters = document.createElement('div');

    filters.className = 'filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Filtrar projetos');

    // Cria os botões de cada categoria
    categories.forEach(category => {

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'filter-button';
        button.dataset.category = category.id;
        button.textContent = category.pt;

        button.setAttribute('aria-controls', 'project-grid');

        button.setAttribute(
            'aria-pressed',
            String(category.id === activeCategory)
        );

        filters.append(button);
    });

    // Insere os filtros antes do contador
    toolbar.prepend(filters);

    // Aplica a categoria selecionada aos projetos
    function applyFilter(category) {

        activeCategory = category;

        const cards = [...grid.querySelectorAll('.project-card')];

        let visibleCount = 0;

        cards.forEach(card => {

            const projectCategories =
                (card.dataset.filter || '').split(' ');

            const isVisible =
                category === 'all' ||
                projectCategories.includes(category);

            // Exibe ou oculta o card
            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        // Atualiza o estado dos botões
        filters.querySelectorAll('.filter-button')
            .forEach(button => {

                const isActive =
                    button.dataset.category === activeCategory;

                button.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );
            });

        // Atualiza o contador de projetos
        const visible = String(visibleCount).padStart(2, '0');
        const total = String(cards.length).padStart(2, '0');

        counter.textContent = `${visible} / ${total}`;

        // Atualiza a navegação após a mudança de layout
        onChange();
    }

    // Identifica o botão selecionado pelo usuário
    filters.addEventListener('click', event => {

        const button = event.target.closest('.filter-button');

        if (!button) return;

        applyFilter(button.dataset.category);
    });

    // Prepara os filtros para a futura tradução
    function setLanguage(language) {

        const selectedLanguage =
            language === 'en' ? 'en' : 'pt';

        filters.setAttribute(
            'aria-label',
            selectedLanguage === 'en'
                ? 'Filter projects'
                : 'Filtrar projetos'
        );

        filters.querySelectorAll('.filter-button')
            .forEach(button => {

                const category = categories.find(
                    item => item.id === button.dataset.category
                );

                button.textContent = category[selectedLanguage];
            });
    }

    // Aplica a configuração inicial
    applyFilter(activeCategory);

    // Disponibiliza funções para as próximas etapas
    return {
        refresh: () => applyFilter(activeCategory),
        setLanguage
    };
}
