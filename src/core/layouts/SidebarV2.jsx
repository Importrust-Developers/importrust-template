import { useMemo, useCallback, useState, useEffect } from 'react';
import { Avatar, Popover, Segmented, Menu } from 'antd';
import messageApi from '../../utils/messageApi';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PiHouse } from 'react-icons/pi';
import { FiUser, FiMail, FiCopy, FiLogOut, FiDollarSign, FiTool } from 'react-icons/fi';
import Cookies from 'js-cookie';
import { temAcesso } from '../constants/permissoes';
import logoIcon from '../../assets/logo-icon-branco-2.svg';

// ─── Secções da barra de ícones ───
// Adiciona as tuas secções aqui
const SECTIONS = [
    { key: 'ferramentas', icon: <FiTool size={20} />, label: 'Ferramentas' },
];

// ─── Mapa de rotas → secção (para auto-selecção) ───
const ROUTE_TO_SECTION = {
    '/': null,
};

const SidebarV2 = ({ dataUser, onWidthChange }) => {
    const { t } = useTranslation();
    const location = useLocation();

    const [activeSection, setActiveSection] = useState(null);

    const userData = useMemo(() => dataUser?.userData?.data || {}, [dataUser]);
    const userId = dataUser?.userData?.ID;
    const role = dataUser.role;

    // ─── Auto-detect secção activa pela rota ───
    useEffect(() => {
        const path = location.pathname;

        if (ROUTE_TO_SECTION[path] !== undefined) {
            setActiveSection(ROUTE_TO_SECTION[path]);
            return;
        }

        // Simuladores paths
        if (['/simulador-poupanca'].some(p => path.startsWith(p))) {
            setActiveSection('ferramentas');
            return;
        }
    }, [location.pathname]);

    // Notify parent about width changes
    useEffect(() => {
        const width = activeSection ? 284 : 64;
        onWidthChange?.(width);
    }, [activeSection, onWidthChange]);

    const handleSectionClick = (key) => {
        setActiveSection(prev => prev === key ? null : key);
    };

    // ─── Logout ───
    const handleLogout = useCallback(() => {
        Cookies.remove("token");
        Cookies.remove("user");
        Cookies.remove("language");
        window.location.href = "/";
    }, []);

    const handleShareContact = useCallback(() => {
        const referralCode = userData?.referral_code;
        if (!referralCode) { messageApi.warning(t("partilhar_form.erro_partilhar_form")); return; }
        navigator.clipboard.writeText(referralCode)
            .then(() => messageApi.success(t("partilhar_form.sucesso_copiar")))
            .catch(() => messageApi.error(t("partilhar_form.erro_copiar")));
    }, [userData?.referral_code, t]);

    // Idiomas
    const paisesDisponiveis = userData?.pais || [];
    const currentLanguage = dataUser.language || 'pt';
    const handleLanguageChange = useCallback((lang) => {
        Cookies.set('language', lang, { expires: 15, secure: true, sameSite: 'Strict', path: '/' });
        window.location.href = '/';
    }, []);

    // ─── Perfil popover ───
    const menuContent = useMemo(() => (
        <div className="w-84 perfil-menu">
            <div className="px-5 py-2">
                <span className="flex items-center gap-2 mt-1 text-black"><FiUser size={16} color="#000" />ID: {userId}</span>
                <span className="flex items-center gap-2 text-black"><FiMail size={16} color="#000" />{userData?.user_email}</span>
            </div>
            {paisesDisponiveis.length > 1 && (
                <>
                    <hr style={{ borderColor: "#555", opacity: 0.3 }} />
                    <div className="px-5 py-2 flex items-center justify-between">
                        <span className="text-black text-xs">País</span>
                        <Segmented value={currentLanguage} onChange={handleLanguageChange} size="small"
                            options={paisesDisponiveis.map(p => ({ value: p, label: p === 'pt' ? '🇵🇹' : p === 'es' ? '🇪🇸' : p }))}
                        />
                    </div>
                </>
            )}
            <hr style={{ borderColor: "#555", opacity: 0.3 }} />
            <Menu items={[
                { key: 'share', onClick: handleShareContact, label: <span className="flex items-center gap-2"><FiCopy size={16} color="#000" />{t("partilhar_form.partilhar")}</span> },
                { type: 'divider', style: { borderColor: '#555', opacity: 0.3 } },
                { key: 'logout', onClick: handleLogout, label: <span className="flex items-center gap-2 text-[#E22D57]"><FiLogOut size={16} color="#E22D57" />{t("logout")}</span> },
            ]} />
        </div>
    ), [handleShareContact, handleLogout, handleLanguageChange, t, userData, userId, paisesDisponiveis, currentLanguage]);

    // ─── Conteúdo de cada secção ───
    const buildSectionContent = () => {
        if (!activeSection) return null;

        switch (activeSection) {
            case 'ferramentas': return buildFerramentas();
            default: return null;
        }
    };

    const isActive = (path) => location.pathname === path;

    const MenuItem = ({ to, icon, label, badge, external }) => {
        const active = !external && isActive(to);
        const content = (
            <div className={`sb2-menu-item ${active ? 'sb2-menu-item-active' : ''}`}>
                <span className="sb2-menu-icon">{icon}</span>
                <span className="sb2-menu-label">{label}</span>
                {badge && <span className="sb2-badge">{badge}</span>}
            </div>
        );
        if (external) return <a href={to} target="_blank" rel="noopener noreferrer" className="no-underline">{content}</a>;
        return <Link to={to} className="no-underline">{content}</Link>;
    };

    const SectionTitle = ({ title }) => (
        <div className="sb2-group-title">{title}</div>
    );

    // ─── Itens fixos (sempre visíveis no topo do painel) ───
    const FixedItems = () => (
        <>
            <MenuItem to="/" icon={<PiHouse size={16} />} label={t('menu.painel')} />
            {/* Adiciona aqui os itens fixos que queres sempre visíveis */}
        </>
    );

    // ─── FERRAMENTAS ───
    // Adiciona as tuas páginas aqui nos menus
    const buildFerramentas = () => (
        <>
            {temAcesso(role, 'simuladores') && (
                <>
                    <SectionTitle title="SIMULADORES" />
                    <MenuItem to="/simulador-poupanca" icon={<FiDollarSign size={16} />} label={t('simulador_poupanca.titulo')} />
                    {/* Adiciona mais simuladores aqui */}
                </>
            )}
        </>
    );

    // ─── Filtrar secções visíveis ───
    const visibleSections = useMemo(() => {
        return SECTIONS.filter(s => {
            if (s.key === 'ferramentas') return temAcesso(role, 'simuladores');
            return true;
        });
    }, [role]);

    return (
        <>
            <style>{sidebarStyles}</style>
            <div className="sb2-container">
                {/* ─── BARRA DE ÍCONES (esquerda) ─── */}
                <div className="sb2-rail">
                    {/* Logo */}
                    <Link to="/" className="sb2-logo">
                        <img src={logoIcon} alt="Logo" className="w-7 h-8 object-contain" />
                    </Link>

                    {/* Secções principais */}
                    <div className="sb2-rail-sections">
                        {visibleSections.map(section => (
                            <button
                                key={section.key}
                                className={`sb2-rail-btn ${activeSection === section.key ? 'sb2-rail-btn-active' : ''}`}
                                onClick={() => handleSectionClick(section.key)}
                                title={section.label}
                            >
                                {section.icon}
                                <span className="sb2-rail-label">{section.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Bottom: Perfil */}
                    <div className="sb2-rail-bottom">
                        <Popover placement="rightBottom" content={menuContent} trigger="click" overlayClassName="popover-perfil">
                            <button className="sb2-rail-btn sb2-rail-avatar" title={userData?.display_name}>
                                <Avatar size={32} src={userData?.foto_perfil} className="bg-white/10" />
                                <span className="sb2-rail-label">{userData?.display_name?.split(' ')[0] || 'PM'}</span>
                            </button>
                        </Popover>
                    </div>
                </div>

                {/* ─── PAINEL EXPANDIDO (direita) ─── */}
                <div className={`sb2-panel ${activeSection ? 'sb2-panel-open' : ''}`}>
                    <div className="sb2-panel-inner">
                        {/* Fixed items (always on top) */}
                        <div className="sb2-panel-fixed">
                            <FixedItems />
                        </div>

                        {/* Section header */}
                        <div className="sb2-panel-header">
                            <span className="text-white/80 text-[13px] font-semibold">
                                {SECTIONS.find(s => s.key === activeSection)?.label || ''}
                            </span>
                        </div>

                        {/* Panel content */}
                        <div className="sb2-panel-content">
                            {buildSectionContent()}
                        </div>

                        {/* Panel footer */}
                        <div className="sb2-panel-footer">
                            <span className="text-[10px] text-white/20">
                                v.{import.meta.env.VITE_VERSION}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SidebarV2;

// ─── STYLES ───
const sidebarStyles = `
/* Container */
.sb2-container {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    display: flex;
    z-index: 100;
}

/* ─── Rail (barra de ícones) ─── */
.sb2-rail {
    width: 64px;
    height: 100vh;
    background: #000;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 12px 0;
    border-right: 1px solid rgba(255,255,255,0.06);
    z-index: 101;
    flex-shrink: 0;
}

.sb2-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin-bottom: 12px;
    border-radius: 10px;
    transition: background 0.2s;
}
.sb2-logo:hover {
    background: rgba(255,255,255,0.05);
}

.sb2-rail-sections {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: 100%;
    padding: 0 6px;
}

.sb2-rail-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    width: 52px;
    height: 52px;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;
    border-radius: 10px;
    transition: all 0.2s ease;
    padding: 0;
}
.sb2-rail-btn:hover {
    background: rgba(255,255,255,0.06);
    color: #fff;
}
.sb2-rail-btn-active {
    background: rgba(255,255,255,0.08);
    color: #fff;
}

.sb2-rail-label {
    font-size: 9px;
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 50px;
    text-align: center;
    color: #fff;
}

.sb2-rail-bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: 100%;
    padding: 0 6px;
    border-top: 1px solid rgba(255,255,255,0.06);
    padding-top: 8px;
}

.sb2-rail-avatar {
    height: auto;
    padding: 6px 0;
}

/* ─── Panel (painel expandido) ─── */
.sb2-panel {
    width: 0;
    height: 100vh;
    background: #000;
    overflow: hidden;
    transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    border-right: 1px solid rgba(255,255,255,0.06);
}
.sb2-panel-open {
    width: 220px;
}

.sb2-panel-inner {
    width: 220px;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.sb2-panel-fixed {
    padding: 8px 0 4px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
}

.sb2-panel-header {
    padding: 16px 16px 12px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    min-height: 52px;
    display: flex;
    align-items: center;
}

.sb2-panel-content {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 8px 0;
    scrollbar-width: none;
}
.sb2-panel-content::-webkit-scrollbar {
    display: none;
}

.sb2-panel-footer {
    padding: 10px 16px;
    border-top: 1px solid rgba(255,255,255,0.06);
}

/* ─── Group titles ─── */
.sb2-group-title {
    padding: 12px 16px 4px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase;
    user-select: none;
}

/* ─── Menu items ─── */
.sb2-menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    margin: 1px 8px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
    color: #fff;
    text-decoration: none;
}
.sb2-menu-item:hover {
    background: rgba(255,255,255,0.06);
    color: #fff;
}
.sb2-menu-item-active {
    background: rgba(255,255,255,0.08);
    color: #fff;
}

.sb2-menu-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.sb2-menu-label {
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.sb2-badge {
    margin-left: auto;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 4px;
    background: rgba(255, 152, 0, 0.15);
    color: #ff9800;
    white-space: nowrap;
}
`;
