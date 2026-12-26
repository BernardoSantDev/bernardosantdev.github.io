/* Renderização dos projetos a partir dos dados estruturados. */
const svgNamespace = 'http://www.w3.org/2000/svg';
const icons = 'assets/icons/sprite.svg';
const illustrations = 'assets/images/illustrations.svg';

// Cria um ícone reutilizável sem inserir HTML arbitrário.
function createIcon(id) {
    const svg = document.createElementNS(svgNamespace, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(svgNamespace, 'use');
    use.setAttribute('href', `${icons}#${id}`);
    svg.append(use);
    return svg;
}

// Seleciona o texto no idioma desejado, com português como alternativa.
function translate(value, language) {
    return value[language] ?? value.pt;
}

// Monta um card a partir do modelo declarado no HTML.
function createCard(project, total, language) {
    const template = document.querySelector('#project-template');
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.featured = String(project.featured);
    card.dataset.filter = project.categories.join(' ');
    card.dataset.projectId = project.id;

    const [artId, artLabel] = card.querySelectorAll('.art-top span');
    artId.textContent = `BS / ${project.id}`;
    artLabel.textContent = translate(project.category, language);
    card.querySelector('.project-art use').setAttribute('href', `${illustrations}#${project.art}`);
    card.querySelector('.art-bottom span:first-child').textContent = language === 'en' ? 'PROJECT ARCHIVE' : 'ARQUIVO DE PROJETOS';
    card.querySelector('.art-bottom span:last-child').textContent = `${project.id} / ${String(total).padStart(2, '0')}`;

    card.querySelector('.project-category').textContent = translate(project.category, language);
    card.querySelector('h3').textContent = translate(project.title, language);
    card.querySelector('.project-desc').textContent = translate(project.description, language);
    card.querySelector('.deliverable').textContent = translate(project.deliverable, language);

    if (project.status) {
        const status = document.createElement('span');
        status.className = 'project-status';
        status.textContent = translate(project.status, language);
        card.querySelector('.project-meta').append(status);
    }

    // Cria as etiquetas de tecnologias.
    const chips = card.querySelector('.chips');
    for (const technology of project.technologies) {
        const chip = document.createElement('span');
        chip.className = 'chip';
        if (technology.icon) chip.append(createIcon(technology.icon));
        chip.append(technology.name);
        chips.append(chip);
    }

    // Cria os links externos de cada projeto.
    const links = card.querySelector('.project-links');
    for (const link of project.links) {
        const url = new URL(link.url);
        if (url.protocol !== 'https:') continue;
        const anchor = document.createElement('a');
        anchor.className = 'link-arrow';
        anchor.href = url.href;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        if (link.icon) anchor.append(createIcon(link.icon));
        const label = document.createElement('span');
        label.textContent = translate(link.label, language);
        anchor.append(label, createIcon('i-arrow'));
        links.append(anchor);
    }
    return card;
}

// Atualiza a grade e o contador de projetos.
export function renderProjects(projects, language = 'pt') {
    const grid = document.querySelector('#project-grid');
    const fragment = document.createDocumentFragment();
    for (const project of projects) {
        fragment.append(createCard(project, projects.length, language));
    }
    grid.replaceChildren(fragment);
    const total = String(projects.length).padStart(2, '0');
    document.querySelector('#project-count').textContent = `${total} / ${total}`;
}

// Carrega a base de dados local; os filtros serão implementados na etapa 08.
export async function loadProjects() {
    const response = await fetch(new URL('../data/projects.json?v=20261226', import.meta.url));
    if (!response.ok) throw new Error(`Falha ao carregar os projetos: ${response.status}`);
    const projects = await response.json();
    if (!Array.isArray(projects)) throw new Error('Formato inválido da base de projetos.');
    return projects;
}

