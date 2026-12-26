/* Cursos, competências e idiomas: conteúdo separado da apresentação. */
import { createIcon, element, translate, loadJSON, externalLink } from './utils.js?v=20261226';

export function renderCertifications(courses, language) {
    const target = document.querySelector('#certifications-content');
    const en = language === 'en';
    const title = element('h3', 'subsection-title', en ? 'Courses & certifications' : 'Cursos e certificações');
    const hours = new Intl.NumberFormat(en ? 'en-US' : 'pt-BR').format(courses.reduce((sum, course) => sum + course.hours, 0));
    const info = element('p', 'micro', en ? courses.length + ' completed courses · ' + hours + ' hours' : courses.length + ' cursos concluídos · ' + hours + ' horas');
    const grid = element('div', 'certificate-grid');
    for (const course of courses) {
        const card = element('article', 'certificate-card');
        const metadata = element('div', 'certificate-meta');
        metadata.append(element('span', 'date', translate(course.period, language)), element('span', 'mono', new Intl.NumberFormat(en ? 'en-US' : 'pt-BR').format(course.hours) + 'h'));
        card.append(metadata, element('h4', '', translate(course.title, language)), element('p', 'certificate-org', course.institution));
        if (course.description) card.append(element('p', '', translate(course.description, language)));
        if (course.url) card.append(externalLink(course.url, en ? 'View certificate' : 'Ver certificado', 'link-arrow'));
        grid.append(card);
    }
    target.replaceChildren(title, info, grid);
}

function skillCard(group, language) {
    const card = element('article', 'skill-card');
    const heading = element('h4');
    heading.append(createIcon(group.icon), document.createTextNode(translate(group.title, language)));
    const chips = element('div', 'chips');
    for (const skill of group.skills) chips.append(element('span', 'chip', translate(skill, language)));
    card.append(heading, chips);
    return card;
}

export function renderSkills(data, language) {
    const en = language === 'en';
    const container = document.querySelector('#skills-content');
    const hard = element('div', 'skill-grid');
    const soft = element('div', 'skill-grid soft-grid');
    data.hard.forEach(group => hard.append(skillCard(group, language)));
    data.soft.forEach(group => soft.append(skillCard(group, language)));
    const languages = element('div', 'languages-grid');
    data.languages.forEach(item => {
        const row = element('div', 'language-card');
        row.append(element('strong', '', translate(item.name, language)), element('span', 'mono', translate(item.level, language)));
        languages.append(row);
    });
    container.replaceChildren(
        element('h3', 'subsection-title', en ? 'Technical skills' : 'Competências técnicas'), hard,
        element('h3', 'subsection-title', en ? 'Soft skills' : 'Competências comportamentais'), soft,
        element('h3', 'subsection-title', en ? 'Languages' : 'Idiomas'), languages
    );
}

export const loadCertifications = () => loadJSON('certifications.json');
export const loadSkills = () => loadJSON('skills.json');
