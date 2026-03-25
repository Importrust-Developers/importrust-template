/**
 * Permissões por role — define que secções cada role pode aceder.
 *
 * Secções:
 *  painel, deals, finder, propostas, documentos, traducoes,
 *  simuladores, fiscal, utilitarios, admin
 */

const TODAS_SECCOES = [
    'painel', 'deals', 'finder', 'propostas', 'documentos',
    'traducoes', 'simuladores', 'fiscal', 'utilitarios', 'admin',
];

const PERMISSOES_POR_ROLE = {
    administrator: TODAS_SECCOES,
    business_developer: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'utilitarios'],
    national_market_manager: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'utilitarios'],
    utilizador: ['painel', 'deals', 'propostas', 'simuladores', 'utilitarios'],
    operations: ['painel', 'deals', 'documentos', 'traducoes', 'simuladores', 'fiscal', 'utilitarios'],
    operations_manager: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'fiscal', 'utilitarios'],
    customer_support_specialist: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'utilitarios'],
    sales_manager: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'utilitarios'],
    finance: ['painel', 'propostas', 'documentos', 'traducoes', 'simuladores', 'fiscal', 'utilitarios'],
    finance_manager: ['painel', 'propostas', 'documentos', 'traducoes', 'simuladores', 'fiscal', 'utilitarios'],
    manager: ['painel', 'deals', 'propostas', 'documentos', 'traducoes', 'simuladores', 'fiscal', 'utilitarios'],
    content: ['painel', 'propostas', 'simuladores', 'utilitarios'],
};

/**
 * Verifica se uma role tem acesso a uma secção.
 * @param {string} role - A role do utilizador
 * @param {string} seccao - A secção a verificar (ex: 'propostas', 'fiscal')
 * @returns {boolean}
 */
export const temAcesso = (role, seccao) => {
    const permissoes = PERMISSOES_POR_ROLE[role];
    if (!permissoes) return false;
    return permissoes.includes(seccao);
};

/**
 * Retorna todas as secções permitidas para uma role.
 * @param {string} role - A role do utilizador
 * @returns {string[]}
 */
export const obterPermissoes = (role) => {
    return PERMISSOES_POR_ROLE[role] || [];
};
