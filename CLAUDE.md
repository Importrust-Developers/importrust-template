# Projeto Importrust — Template

Tool interna da Importrust. Este template segue EXACTAMENTE os mesmos padrões visuais e de código do `dashboard.importrust`.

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
- `src/core/styles/dark-theme.css` — Dark theme (variáveis CSS + overrides escuros)
- `src/core/styles/index.css` — Estilos core (Ant Design overrides, componentes reutilizáveis)
- `src/styles/index.css` — Tailwind directives + body/html base + scrollbar + chrome autofill fix

## Regras de Estilo (OBRIGATÓRIO)

### Layout e Componentes
- Usar TitleSection no topo de cada pagina
- Forms com Ant Design (Form, Row, Col, Input, Select, DatePicker, etc.)
- Layout com Tailwind (flex, grid, gap)
- Tabelas com Ant Design `<Table>` — NÃO criar tabelas HTML customizadas
- Filtros com Ant Design (Select, RangePicker, Input.Search)
- Botões com Ant Design `<Button>` — SEM border-radius 9999px (pill), usar o default do Ant Design
- Modals com Ant Design `<Modal>`

### Cores
- Verde: #0d9f57 / #52c41a
- Vermelho: #FF1616
- Amarelo: #F8A81B
- Fundo principal: #000
- Fundo cards/content: #141414
- Borders: #303030
- Texto principal: #fff
- Texto secundário: #959595
- Hover focus: #49aa19 (verde para borders de inputs)

### CSS
- NÃO usar `box-shadow: none !important` global — só nos form elements focados
- NÃO usar inline styles (excepto valores dinâmicos calculados)
- Preferir Tailwind para layout, spacing, tipografia
- CSS Modules apenas para animações complexas ou pseudo-elements
- Separadores: `<hr className="border-gray-700 opacity-30 my-2" />`
- Estilos de dark theme vão em `src/core/styles/dark-theme.css`
- Estilos de componentes Ant Design vão em `src/core/styles/index.css`

### API e Dados
- API calls via apiClient (NÃO axios directo)
- Strings visiveis com t() do i18next
- Variáveis de ambiente com prefixo VITE_

### Padrão de Tabelas (seguir o dashboard)
- Usar `<Table>` do Ant Design com columns + dataSource
- Header: fundo #1a1a1a, texto #959595, uppercase, font-size 12px
- Rows: border-bottom #1a1a1a, hover #27272a
- Pagination integrada do Ant Design
- Filtros acima da tabela com Row/Col do Ant Design

### Padrão de Forms (seguir o dashboard)
- Usar `<Form>` do Ant Design com layout="vertical"
- Labels: cor #959595, font-size 13px
- Inputs: fundo #141414, border #303030, texto branco
- Focus border: #49aa19 (verde)
- Spacing com `<Row gutter={[16, 16]}>` + `<Col>`

### Criar uma página nova (OBRIGATÓRIO)
Ao criar uma nova página, faz SEMPRE estes 3 passos:

1. Criar o ficheiro em `src/pages/NomeDaPagina.jsx`
2. Registar a rota em `src/Routes.jsx` (lazy import + Route)
3. Adicionar à sidebar em `src/core/layouts/SidebarV2.jsx` dentro de `buildFerramentas()` + actualizar o useEffect de detecção de secção

Todas as páginas ficam dentro do grupo **Ferramentas** na sidebar.

### Padrão de Filtros (seguir o dashboard)
- Row com Select, RangePicker, Input.Search
- Componentes dark: usar className="dark-range-picker" para DatePicker/RangePicker
- Select com fundo #141414 (já configurado no ConfigProvider)
