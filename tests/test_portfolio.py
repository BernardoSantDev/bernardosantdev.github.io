"""Valida os dados e os arquivos estáticos do portfólio sem dependências externas."""
import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]

def read_json(name):
    return json.loads((ROOT / 'data' / name).read_text(encoding='utf-8'))

class Markup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.refs = []
        self.keys = set()
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if 'id' in d:
            self.ids.append(d['id'])
        for attribute in ('href', 'src'):
            if d.get(attribute):
                self.refs.append(d[attribute])
        for attribute in ('data-i18n', 'data-i18n-label'):
            if attribute in d:
                self.keys.add(d[attribute])

class PortfolioTests(unittest.TestCase):
    def setUp(self):
        self.markup = Markup()
        self.markup.feed((ROOT / 'index.html').read_text(encoding='utf-8'))
        self.symbols = {}
        for path in ('assets/icons/sprite.svg', 'assets/images/illustrations.svg'):
            self.symbols[path] = {n.get('id') for n in ElementTree.parse(ROOT / path).iter() if n.get('id')}
    def test_markup_and_links(self):
        self.assertEqual(len(self.markup.ids), len(set(self.markup.ids)))
        for ref in self.markup.refs:
            parsed = urlparse(ref)
            if parsed.scheme or parsed.netloc:
                continue
            if not parsed.path:
                self.assertIn(parsed.fragment, self.markup.ids)
                continue
            self.assertTrue((ROOT / parsed.path).is_file(), ref)
            if parsed.fragment and parsed.path in self.symbols:
                self.assertIn(parsed.fragment, self.symbols[parsed.path])
    def test_translations(self):
        pt, en = read_json('translations/pt.json'), read_json('translations/en.json')
        self.assertEqual(set(pt), set(en))
        self.assertTrue(self.markup.keys <= set(pt))
        self.assertIn('header.close-menu', pt)
    def test_projects(self):
        projects = read_json('projects.json')
        self.assertEqual(len(projects), 7)
        self.assertEqual(len({p['id'] for p in projects}), len(projects))
        for project in projects:
            self.assertIn(project['art'], self.symbols['assets/images/illustrations.svg'])
            for field in ('title', 'category', 'description', 'deliverable'):
                self.assertTrue(project[field]['pt'] and project[field]['en'])
            for tech in project['technologies']:
                if tech.get('icon'):
                    self.assertIn(tech['icon'], self.symbols['assets/icons/sprite.svg'])
            self.assertTrue(any('github.com/BernardoSantDev/' in link['url'] for link in project['links']))
            for link in project['links']:
                self.assertEqual(urlparse(link['url']).scheme, 'https')
        obs = next(p for p in projects if p['id'] == '02')
        self.assertEqual(obs['status']['pt'], 'Concluído')
        self.assertIn('https://observatorio-estagios-8qlq.onrender.com', [link['url'] for link in obs['links']])
    def test_profile(self):
        courses = read_json('certifications.json')
        self.assertEqual(len(courses), 4)
        self.assertEqual(sum(c['hours'] for c in courses), 239.5)
        self.assertEqual(sum(bool(c.get('url')) for c in courses), 2)
        self.assertEqual(len(read_json('education.json')['degrees']), 2)
        self.assertEqual(sum(len(i['roles']) for i in read_json('experiences.json')['institutions']), 4)
        skills = read_json('skills.json')
        self.assertEqual(len(skills['languages']), 2)
        self.assertEqual(len(skills['hard']), 8)
        for group in skills['hard'] + skills['soft']:
            self.assertIn(group['icon'], self.symbols['assets/icons/sprite.svg'])
    def test_imports(self):
        for file in (ROOT / 'js').glob('*.js'):
            for ref in re.findall(r"from\s+['\"]([^'\"]+)['\"]", file.read_text()):
                self.assertTrue((file.parent / urlparse(ref).path).is_file(), ref)
        for ref in re.findall(r'@import url\("([^"]+)"\)', (ROOT / 'css/style.css').read_text()):
            self.assertTrue((ROOT / 'css' / urlparse(ref).path).is_file(), ref)
    def test_curriculum(self):
        self.assertTrue((ROOT / 'assets/curriculo.pdf').read_bytes().startswith(b'%PDF'))

if __name__ == '__main__':
    unittest.main()
