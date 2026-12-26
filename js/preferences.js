/* Preferências do visitante, com armazenamento opcional. */
import { loadJSON } from './utils.js?v=20261226';

function readPreference(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* O site funciona sem armazenamento. */ }
}

export function initTheme() {
    const root = document.documentElement;
    const button = document.querySelector('#theme-toggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function setTheme(value) {
        root.dataset.theme = value;
        button.setAttribute('aria-pressed', String(value === 'light'));
        meta.content = value === 'light' ? '#fafafa' : '#0a0a0a';
        savePreference('portfolio-theme', value);
    }
    setTheme(readPreference('portfolio-theme') === 'light' ? 'light' : 'dark');
    button.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
}

export async function initLanguage(onChange) {
    const buttons = document.querySelectorAll('[data-language]');
    const translations = {};
    let current = 'pt';
    let request = 0;
    async function setLanguage(language) {
        const id = ++request;
        try {
            translations[language] ??= await loadJSON('translations/' + language + '.json');
            if (id !== request) return;
            current = language;
            const dictionary = translations[language];
            document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
            document.querySelectorAll('[data-i18n]').forEach(node => {
                const value = dictionary[node.dataset.i18n];
                if (value !== undefined) node.textContent = value;
            });
            document.querySelectorAll('[data-i18n-label]').forEach(node => {
                const value = dictionary[node.dataset.i18nLabel];
                if (value !== undefined) {
                    node.setAttribute('aria-label', value);
                    if (node.hasAttribute('title')) node.title = value;
                }
            });
            buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
            savePreference('portfolio-language', language);
            onChange(language);
        } catch (error) {
            console.error('Falha ao carregar idioma.', error);
        }
    }
    buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
    await setLanguage(readPreference('portfolio-language') === 'en' ? 'en' : 'pt');
    return () => current;
}
