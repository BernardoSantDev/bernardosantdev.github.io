
/* Configuração dos elementos SVG */

const svgNamespace = 'http://www.w3.org/2000/svg';

// Retorna o texto no idioma selecionado
function translate(value, language) {
    if (typeof value === 'string') return value;

    return value[language] ?? value.pt;
}

// Cria um elemento HTML
function createElement(tag, className = '', text = '') {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text) element.textContent = text;

    return element;
}

/* Criação do ícone de graduação */

function createEducationIcon() {
    const svg = document.createElementNS(svgNamespace, 'svg');

    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.65');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    const path = document.createElementNS(svgNamespace, 'path');

    path.setAttribute(
        'd',
        'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v8'
    );

    svg.append(path);

    return svg;
}

/* Criação do cabeçalho da seção */

function createHeading(data, language) {
    const heading = createElement('div', 'section-heading');
    const index = createElement('div', 'section-index');

    index.append(
        createElement('span', '', '04'),
        createElement('span', 'index-line')
    );

    const content = createElement('div');

    content.append(
        createElement('h2', '', translate(data.title, language)),
        createElement('p', '', translate(data.subtitle, language))
    );

    heading.append(index, content);

    return heading;
}

/* Criação dos cards de formação acadêmica */

function createEducationCard(degree, language) {
    const card = createElement('article', 'education-card');

    card.dataset.degree = degree.id;

    // Cabeçalho com ícone e situação da graduação
    const top = createElement('div', 'education-top');

    top.append(
        createEducationIcon(),
        createElement(
            'span',
            'micro',
            translate(degree.status, language)
        )
    );

    // Nome da graduação
    const title = createElement(
        'h3',
        '',
        translate(degree.title, language)
    );

    // Instituição de ensino
    const institution = createElement(
        'div',
        'org',
        translate(degree.institution, language)
    );

    // Tipo de formação
    const degreeType = createElement(
        'span',
        'micro',
        translate(degree.degree, language)
    );

    // Período da graduação
    const period = createElement(
        'span',
        'date',
        translate(degree.period, language)
    );

    // Descrição da formação
    const description = createElement(
        'p',
        '',
        translate(degree.description, language)
    );

    card.append(
        top,
        title,
        institution,
        degreeType,
        period,
        description
    );

    return card;
}

/* Renderização da formação acadêmica */

export function renderEducation(data, language = 'pt') {
    const section = document.querySelector('#formacao');

    // Cria um contêiner exclusivo para as graduações
    let container = section.querySelector('#education-content');

    if (!container) {
        container = createElement('div');
        container.id = 'education-content';

        section.replaceChildren(container);
    }

    // Cria a grade de graduações
    const grid = createElement('div', 'education-grid');

    for (const degree of data.degrees) {
        grid.append(
            createEducationCard(degree, language)
        );
    }

    // Atualiza somente o conteúdo da formação acadêmica
    container.replaceChildren(
        createHeading(data, language),
        grid
    );
}

/* Carregamento da base de dados */

export async function loadEducation() {
    const response = await fetch(
        new URL('../data/education.json', import.meta.url)
    );

    if (!response.ok) {
        throw new Error(
            `Falha ao carregar a formação acadêmica: ${response.status}`
        );
    }

    const data = await response.json();

    // Valida a estrutura dos dados
    if (!Array.isArray(data.degrees)) {
        throw new Error(
            'Formato inválido da base de formação acadêmica.'
        );
    }

    return data;
}
