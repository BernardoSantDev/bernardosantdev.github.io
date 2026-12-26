
/* Configuração dos ícones SVG */

const svgNamespace = 'http://www.w3.org/2000/svg';
const icons = 'assets/icons/sprite.svg';

// Retorna o texto no idioma selecionado
function translate(value, language) {
    if (typeof value === 'string') return value;
    return value[language] ?? value.pt;
}

// Cria um elemento HTML com classe e texto opcionais
function createElement(tag, className = '', text = '') {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text) element.textContent = text;

    return element;
}

// Cria os ícones utilizados nas experiências
function createIcon(id) {
    const svg = document.createElementNS(svgNamespace, 'svg');

    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    // Cria o ícone acadêmico ainda não disponível no arquivo de ícones
    if (id === 'i-graduation') {
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '1.65');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');

        const path = document.createElementNS(svgNamespace, 'path');

        path.setAttribute(
            'd',
            'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v8'
        );

        svg.append(path);
    } else {
        const use = document.createElementNS(svgNamespace, 'use');

        use.setAttribute('href', `${icons}#${id}`);

        svg.append(use);
    }

    return svg;
}

// Cria links externos
function createLink(label, url) {
    const address = new URL(url);

    if (address.protocol !== 'https:') {
        throw new Error('Protocolo de link não permitido.');
    }

    const link = createElement('a', 'inline-link', label);

    link.href = address.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    link.append(createIcon('i-arrow'));

    return link;
}

/* Cabeçalho da seção */

function createHeading(data, language) {
    const heading = createElement('div', 'section-heading');
    const index = createElement('div', 'section-index');

    index.append(
        createElement('span', '', '03'),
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

/* Indicadores profissionais */

function createMetrics(metrics, language) {
    const container = createElement('div', 'metrics');

    for (const metric of metrics) {
        const card = createElement('div', 'metric');

        card.append(
            createElement(
                'strong',
                '',
                translate(metric.value, language)
            ),
            createElement(
                'span',
                '',
                translate(metric.label, language)
            )
        );

        container.append(card);
    }

    return container;
}

/* Informações complementares */

function createExtra(role, language) {
    const extra = createElement('div', 'experience-extra');

    // Adiciona o orientador da pesquisa
    if (role.supervisor) {
        const label = language === 'en'
            ? 'Supervisor: '
            : 'Orientador: ';

        extra.append(
            label,
            createLink(
                role.supervisor.name,
                role.supervisor.url
            )
        );
    }

    // Adiciona o projeto relacionado
    if (role.project) {
        if (role.supervisor) extra.append(' · ');

        extra.append(
            createLink(
                translate(role.project.label, language),
                role.project.url
            )
        );
    }

    return extra;
}

/* Construção de cada cargo */

function createRole(role, language) {
    const article = createElement('article', 'timeline-item');

    const dot = createElement('div', 'timeline-dot');
    dot.setAttribute('aria-hidden', 'true');

    const heading = createElement('div', 'role-heading');

    heading.append(
        createElement('h4', '', translate(role.title, language)),
        createElement('span', 'date', translate(role.period, language))
    );

    article.append(dot, heading);

    // Adiciona os parágrafos de descrição
    for (const paragraph of role.description) {
        article.append(
            createElement('p', '', translate(paragraph, language))
        );
    }

    // Adiciona os indicadores quando disponíveis
    if (role.metrics?.length) {
        article.append(createMetrics(role.metrics, language));
    }

    // Adiciona informações complementares
    if (role.extra) {
        article.append(
            createElement(
                'p',
                'experience-extra',
                translate(role.extra, language)
            )
        );
    }

    // Adiciona os links relacionados à experiência
    if (role.supervisor || role.project) {
        article.append(createExtra(role, language));
    }

    return article;
}

/* Agrupamento das experiências por instituição */

function createInstitution(institution, language) {
    const group = createElement('div', 'experience-group');
    const header = createElement('div', 'institution');
    const iconContainer = createElement('div', 'institution-icon');

    iconContainer.append(createIcon(institution.icon));

    const information = createElement('div');

    information.append(
        createElement(
            'h3',
            '',
            translate(institution.name, language)
        ),
        createElement(
            'p',
            'micro',
            translate(institution.subtitle, language)
        )
    );

    // Adiciona o período total na instituição
    if (institution.period) {
        information.append(
            createElement(
                'span',
                'date',
                translate(institution.period, language)
            )
        );
    }

    header.append(iconContainer, information);

    // Constrói a linha do tempo
    const timeline = createElement('div', 'timeline');

    for (const role of institution.roles) {
        timeline.append(createRole(role, language));
    }

    group.append(header, timeline);

    return group;
}

/* Renderização completa da seção */

export function renderExperiences(data, language = 'pt') {
    const section = document.querySelector('#experiencias');
    const fragment = document.createDocumentFragment();

    fragment.append(createHeading(data, language));

    for (const institution of data.institutions) {
        fragment.append(
            createInstitution(institution, language)
        );
    }

    section.replaceChildren(fragment);
}

/* Carregamento dos dados das experiências */

export async function loadExperiences() {
    const response = await fetch(
        new URL('../data/experiences.json?v=20261226', import.meta.url)
    );

    if (!response.ok) {
        throw new Error(
            `Falha ao carregar as experiências: ${response.status}`
        );
    }

    const data = await response.json();

    if (!Array.isArray(data.institutions)) {
        throw new Error('Formato inválido da base de experiências.');
    }

    return data;
}

