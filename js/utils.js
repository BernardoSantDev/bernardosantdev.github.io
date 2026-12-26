/* Funções compartilhadas pelos módulos de conteúdo. */
export function translate(value, language) {
    return typeof value === 'string' ? value : value?.[language] ?? value?.pt ?? '';
}

export function element(tag, className = '', text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
}

export function createIcon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    use.setAttribute('href', 'assets/icons/sprite.svg#' + id);
    svg.append(use);
    return svg;
}

export function externalLink(url, label, className) {
    const link = element('a', className, label);
    const address = new URL(url);
    if (address.protocol !== 'https:') throw new Error('Protocolo não permitido.');
    link.href = address.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(createIcon('i-arrow'));
    return link;
}

export async function loadJSON(path) {
    const response = await fetch(new URL('../data/' + path + '?v=20261226', import.meta.url));
    if (!response.ok) throw new Error('Falha ao carregar ' + path + ': ' + response.status);
    return response.json();
}
