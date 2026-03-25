# Projeto Importrust — Template

Instruções para QUALQUER agente AI (Claude, Codex, Cursor, Copilot, etc.).
Este template segue EXACTAMENTE os mesmos padrões visuais e de código do `dashboard.importrust`.

## Stack
- React 18 + Vite + Ant Design 5 + Tailwind 3
- Dark theme (fundo #000/#141414, texto branco)
- Font: Montserrat

## Estrutura de Ficheiros
```
src/
├── components/Elements/Title.jsx  — TitleSection (header de pagina)
├── pages/                         — Paginas da app (lazy-loaded)
├── utils/apiClient.js             — Axios com Bearer token
├── core/
│   ├── styles/dark-theme.css      — Dark theme CSS
│   ├── styles/index.css           — Ant Design overrides
│   ├── layouts/SidebarV2.jsx      — Sidebar
│   └── layouts/header.jsx         — Header mobile
├── i18n/                          — Traduções PT/ES/EN
├── styles/index.css               — Tailwind + body/html base
└── App.jsx                        — Layout + rotas + ConfigProvider
```

## REGRAS OBRIGATÓRIAS

### Componentes UI — USAR SEMPRE Ant Design
- **Tabelas**: `<Table>` do Ant Design com columns + dataSource. NUNCA tabelas HTML.
- **Forms**: `<Form>` layout="vertical" com `<Row gutter={[16, 16]}>` + `<Col>`.
- **Botões**: `<Button>` do Ant Design. SEM pill style (border-radius 9999px).
- **Modals**: `<Modal>` do Ant Design.
- **Filtros**: `<Select>`, `<RangePicker>`, `<Input.Search>` do Ant Design.
- **Inputs**: `<Input>`, `<InputNumber>`, `<Select>`, `<DatePicker>` do Ant Design.
- **Tabs**: `<Tabs>` do Ant Design.
- **Notificações**: usar `messageApi` de `src/utils/messageApi.js`.

### Layout
- Usar TitleSection no topo de cada pagina
- Layout com Tailwind (flex, grid, gap)
- Separadores: `<hr className="border-gray-700 opacity-30 my-2" />`

### Cores do Tema
| Elemento | Cor |
|----------|-----|
| Fundo principal | #000 |
| Fundo cards/content | #141414 |
| Borders | #303030 |
| Texto principal | #fff |
| Texto secundário | #959595 |
| Verde (sucesso, switch, focus) | #52c41a / #0d9f57 |
| Verde (input focus border) | #49aa19 |
| Vermelho (erro, marca) | #FF1616 |
| Amarelo (express, aviso) | #F8A81B |
| Hover backgrounds | #27272a / #353535 |

### CSS — Regras
- NÃO usar `box-shadow: none !important` como reset global
- NÃO usar inline styles (excepto valores dinâmicos calculados)
- Preferir Tailwind para layout, spacing, tipografia
- Estilos de dark theme → `src/core/styles/dark-theme.css`
- Overrides Ant Design → `src/core/styles/index.css`
- NÃO adicionar estilos em `src/styles/index.css` (só Tailwind directives + base)

### API e i18n
- API calls via `apiClient` de `src/utils/apiClient.js` — NUNCA axios directo
- Todas as strings visíveis ao utilizador com `t()` do i18next
- Variáveis de ambiente com prefixo `VITE_`

### Padrão de Tabelas
```jsx
<Table
  columns={columns}
  dataSource={data}
  rowKey="id"
  pagination={{ pageSize: 10 }}
/>
```
- Header: fundo #1a1a1a, texto #959595, uppercase, 12px, font-weight 600
- Row hover: #27272a
- Border bottom: #1a1a1a

### Padrão de Forms
```jsx
<Form layout="vertical">
  <Row gutter={[16, 16]}>
    <Col xs={24} md={12}>
      <Form.Item label={t('campo.label')} name="campo">
        <Input />
      </Form.Item>
    </Col>
  </Row>
</Form>
```
- Labels: #959595, 13px
- Inputs: fundo #141414, border #303030
- Focus: border #49aa19

### Padrão de Filtros
```jsx
<Row gutter={[16, 16]} className="mb-4">
  <Col xs={24} md={8}>
    <Select placeholder={t('filtros.tipo')} className="w-full" allowClear />
  </Col>
  <Col xs={24} md={8}>
    <RangePicker className="dark-range-picker w-full" />
  </Col>
</Row>
```

### Criar uma página nova (OBRIGATÓRIO)
Ao criar uma nova página, faz SEMPRE estes 3 passos:

1. **Criar o ficheiro** em `src/pages/NomeDaPagina.jsx`
2. **Registar a rota** em `src/Routes.jsx`:
   - Adicionar o lazy import no topo
   - Adicionar o `<Route>` dentro do grupo de ferramentas
3. **Adicionar à sidebar** em `src/core/layouts/SidebarV2.jsx`:
   - Adicionar o `<MenuItem>` dentro de `buildFerramentas()`
   - Adicionar o path ao array de detecção de secção no `useEffect` (para highlight automático)

Todas as páginas ficam dentro do grupo **Ferramentas** na sidebar.

Exemplo completo:

```jsx
// 1. Routes.jsx — lazy import
const MinhaNovaPage = lazy(() => import('./pages/MinhaNovaPage'));

// 1. Routes.jsx — rota
<Route path="/minha-nova-pagina" element={<MinhaNovaPage dataUser={dataUser} />} />

// 2. SidebarV2.jsx — dentro de buildFerramentas()
<MenuItem to="/minha-nova-pagina" icon={<FiTool size={16} />} label="Minha Página" />

// 3. SidebarV2.jsx — no useEffect de detecção
if (['/simulador-poupanca', '/minha-nova-pagina'].some(p => path.startsWith(p))) {
  setActiveSection('ferramentas'); return;
}
```

### Naming Conventions
- Componentes/Páginas: PascalCase (`PropostaActions.jsx`)
- Hooks: camelCase com `use` (`useAuth.js`)
- Utils: camelCase (`formatDate.js`)
- Constantes: UPPER_SNAKE_CASE (`API_BASE_URL`)
- Variáveis ambiente: `VITE_` prefix

### Código
- Functional components com arrow functions
- Props destructuring
- Export default
- Comentários e código em inglês
- UI text via i18n (nunca hardcoded)
