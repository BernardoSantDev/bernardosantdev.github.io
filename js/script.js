/* Inicialização do portfólio. */
import { initNavigation } from './navigation.js';
import { loadProjects, renderProjects } from './projects.js';

const updateNavigation = initNavigation();

// Carrega os dados e atualiza a navegação após inserir os cards.
async function init() {
    try {
        const projects = await loadProjects();
        renderProjects(projects);
        updateNavigation();
    } catch (error) {
        console.error(error);
        const message = document.querySelector('#project-error');
        message.textContent = 'Não foi possível carregar os projetos. Execute o site com o Live Server.';
        message.hidden = false;
    }
}

init();
