
/* Importação dos módulos do portfólio */

import { initNavigation } from './navigation.js';
import { loadProjects, renderProjects } from './projects.js';
import { initProjectFilters } from './filters.js';
import { loadExperiences, renderExperiences } from './experiences.js';
import { loadEducation, renderEducation } from './education.js';

// Inicializa a navegação
const updateNavigation = initNavigation();

/* Inicialização dos projetos */

async function initProjects() {
    try {
        const projects = await loadProjects();

        renderProjects(projects);

        initProjectFilters(updateNavigation);

    } catch (error) {
        console.error(error);

        const message = document.querySelector('#project-error');

        message.textContent =
            'Não foi possível carregar os projetos. Execute o site com o Live Server.';

        message.hidden = false;
    }
}

/* Inicialização das experiências */

async function initExperiences() {
    try {
        const experiences = await loadExperiences();

        renderExperiences(experiences);

    } catch (error) {
        showSectionError(
            '#experiencias',
            'Não foi possível carregar as experiências.',
            error
        );
    }
}

/* Inicialização da formação acadêmica */

async function initEducation() {
    try {
        const education = await loadEducation();

        renderEducation(education);

    } catch (error) {
        showSectionError(
            '#formacao',
            'Não foi possível carregar a formação acadêmica.',
            error
        );
    }
}

/* Tratamento de erros das seções */

function showSectionError(selector, text, error) {
    console.error(error);

    const section = document.querySelector(selector);
    const message = document.createElement('p');

    message.textContent = text;
    message.setAttribute('role', 'alert');

    section.append(message);
}

/* Inicialização geral do portfólio */

async function init() {

    // Carrega os módulos de forma independente
    await Promise.all([
        initProjects(),
        initExperiences(),
        initEducation()
    ]);

    // Atualiza a navegação após a montagem das seções
    updateNavigation();
}

// Executa a inicialização
init();
