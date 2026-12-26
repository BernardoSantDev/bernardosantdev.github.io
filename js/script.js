/* Inicialização dos módulos e atualização do conteúdo por idioma. */
import { initNavigation } from './navigation.js?v=20261226';
import { loadProjects, renderProjects } from './projects.js?v=20261226';
import { initProjectFilters } from './filters.js';
import { loadExperiences, renderExperiences } from './experiences.js?v=20261226';
import { loadEducation, renderEducation } from './education.js';
import { loadCertifications, renderCertifications, loadSkills, renderSkills } from './profile.js?v=20261226';
import { initTheme, initLanguage } from './preferences.js?v=20261226';
import { initMotion } from './motion.js?v=20261226';

const updateNavigation = initNavigation();
initTheme();

const sections = [
    { load: loadProjects, render: renderProjects, selector: '#project-error' },
    { load: loadExperiences, render: renderExperiences, selector: '#experiencias' },
    { load: loadEducation, render: renderEducation, selector: '#education-content' },
    { load: loadCertifications, render: renderCertifications, selector: '#certifications-content' },
    { load: loadSkills, render: renderSkills, selector: '#skills-content' }
];
let filters;
let language = 'pt';

function renderAll(nextLanguage) {
    language = nextLanguage;
    for (const section of sections) {
        if (section.data) {
            section.render(section.data, language);
        } else if (section.error) {
            const target = document.querySelector(section.selector);
            if (section.selector === '#project-error') {
                target.hidden = false;
                target.textContent = language === 'en' ? 'Could not load projects.' : 'Não foi possível carregar os projetos.';
            } else {
                const message = document.createElement('p');
                message.setAttribute('role', 'alert');
                message.textContent = language === 'en' ? 'Could not load this section.' : 'Não foi possível carregar esta seção.';
                target.replaceChildren(message);
            }
        }
    }
    if (sections[0].data) {
        filters ??= initProjectFilters(updateNavigation);
        filters.setLanguage(language);
        filters.refresh();
    }
    updateNavigation();
}

async function init() {
    await Promise.all(sections.map(async section => {
        try { section.data = await section.load(); }
        catch (error) { section.error = true; console.error(error); }
    }));
    renderAll(language);
    await initLanguage(renderAll);
    initMotion();
}

init();
