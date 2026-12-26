# Bernardo Sant' Ana — Data Science & Analytics

Portfólio profissional bilíngue (PT/EN), com foco em Ciência de Dados, Análise de Dados, Machine Learning e Inteligência Artificial.

**[Acessar o portfólio](https://bernardosantdev.github.io/)**

## Funcionalidades

- Modo escuro padrão e tema claro, com preferência salva.
- Versões em português e inglês, incluindo conteúdo dinâmico.
- Projetos com filtros, links para repositórios e demonstrações.
- Linha do tempo de experiências, formação, cursos e certificados.
- Competências técnicas e comportamentais, idiomas, contato e currículo em PDF.
- Menu responsivo, navegação por teclado e respeito à preferência por movimento reduzido.

## Executar localmente

O site é estático, sem dependências de execução. Use um servidor HTTP local para que os módulos JavaScript, arquivos JSON e SVG funcionem.

```bash
git clone https://github.com/BernardoSantDev/bernardosantdev.github.io.git
cd bernardosantdev.github.io
python -m http.server 8000
```

Abra `http://localhost:8000`. Também é possível usar a extensão Live Server no VS Code.

## Testes

Execute `python -m unittest discover -s tests -v` para validar os dados, links internos, SVG, traduções e o PDF.

## Organização

```
index.html
assets/             # Ícones, ilustrações conceituais e currículo
css/                # Estilos separados por componente e seção
data/               # Projetos, experiências, formação, certificados, skills e traduções
js/                 # Módulos de conteúdo, navegação, preferências e animações
```

Para atualizar os cards, edite `data/projects.json`; para atualizar as seções profissionais, edite os arquivos JSON correspondentes. As traduções estáticas estão em `data/translations/`. Não há chaves de API nem dados de pesquisa privados no site.

## Publicação

O repositório utiliza GitHub Pages e os arquivos estáticos da branch `main`. Após os commits, confirme o deploy em **Actions** ou **Settings → Pages**.

## Contato

- [GitHub](https://github.com/BernardoSantDev)
- [LinkedIn](https://www.linkedin.com/in/bernardossantana/)
- [E-mail](mailto:bernardossjf@gmail.com)
