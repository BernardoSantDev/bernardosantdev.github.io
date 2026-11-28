
/* Inicialização do portfólio */

import { initNavigation } from './navigation.js';
import { loadProjects, renderProjects } from './projects.js';
import { initProjectFilters } from './filters.js';

// Inicializa a navegação
const updateNavigation = initNavigation();

// Inicializa os componentes do portfólio
async function init() {

    try {

        // Carrega os dados dos projetos
        const projects = await loadProjects();

        // Renderiza os cards
        renderProjects(projects);

        // Inicializa os filtros interativos
        initProjectFilters(updateNavigation);

    } catch (error) {

        // Trata possíveis erros de carregamento
        console.error(error);

        const message = document.querySelector('#project-error');

        message.textContent =
            'Não foi possível carregar os projetos. Execute o site com o Live Server.';

        message.hidden = false;
    }
}

// Executa a inicialização
init();
