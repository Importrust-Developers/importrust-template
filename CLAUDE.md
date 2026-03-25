# Projeto Importrust

Tool interna da Importrust. Le o ficheiro IMPORTRUST-BLUEPRINT.md na pasta pai para conhecer todas as convencoes.

## Stack
- React 18 + Vite + Ant Design 5 + Tailwind 3
- Dark theme (fundo #000/#141414, texto branco)
- Font: Montserrat

## Estrutura
- `src/components/Elements/Title.jsx` — TitleSection (header de pagina)
- `src/pages/` — Paginas da app
- `src/utils/apiClient.js` — Axios com Bearer token
- `src/i18n/` — Traducoes PT/ES/EN
- `src/App.jsx` — Layout com sidebar + rotas

## Regras
- Usar TitleSection no topo de cada pagina
- Forms com Ant Design (Form, Row, Col, Input, Select)
- Layout com Tailwind (flex, grid, gap)
- API calls via apiClient (nao axios directo)
- Strings visiveis com t() do i18next
- Cores: verde #0d9f57/#52c41a, vermelho #FF1616, amarelo #F8A81B
- Separadores: `<hr className="border-gray-700 opacity-30 my-2" />`
