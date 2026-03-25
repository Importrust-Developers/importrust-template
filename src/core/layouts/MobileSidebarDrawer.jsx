import { useMemo, useCallback } from 'react';
import { Drawer, Menu, Avatar, Popover, Segmented } from 'antd';
import messageApi from '../../utils/messageApi';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PiHouse } from 'react-icons/pi';
import { FiUser, FiMail, FiCopy, FiLogOut, FiDollarSign } from 'react-icons/fi';
import Cookies from 'js-cookie';
import { temAcesso } from '../constants/permissoes';
import logo from '../../assets/Logo_Branco.svg';

const MenuGroup = ({ title, children }) => (
    <div className="mb-2">
        <div className="px-6 py-2 text-[11px] uppercase tracking-wider text-gray-500 font-semibold">
            {title}
        </div>
        {children}
    </div>
);

const MobileSidebarDrawer = ({ open, onClose, dataUser }) => {
    const { t } = useTranslation();
    const location = useLocation();

    const userData = useMemo(() => dataUser?.userData?.data || {}, [dataUser]);
    const userId = dataUser?.userData?.ID;

    const handleLogout = useCallback(() => {
        Cookies.remove("token");
        Cookies.remove("user");
        Cookies.remove("language");
        window.location.href = "/";
    }, []);

    const handleShareContact = useCallback(() => {
        const referralCode = userData?.referral_code;
        if (!referralCode) {
            messageApi.warning(t("partilhar_form.erro_partilhar_form"));
            return;
        }
        navigator.clipboard
            .writeText(referralCode)
            .then(() => messageApi.success(t("partilhar_form.sucesso_copiar")))
            .catch(() => messageApi.error(t("partilhar_form.erro_copiar")));
    }, [userData?.referral_code, t]);

    const paisesDisponiveis = userData?.pais || [];
    const currentLanguage = dataUser.language || 'pt';

    const handleLanguageChange = useCallback((lang) => {
        Cookies.set('language', lang, { expires: 15, secure: true, sameSite: 'Strict', path: '/' });
        window.location.reload();
    }, []);

    const menuContent = useMemo(() => (
        <div className="w-84 perfil-menu">
            <div className="px-5 py-2">
                <span className="flex items-center gap-2 mt-1">
                    <FiUser size={16} color="#000" />
                    ID: {userId}
                </span>
                <span className="flex items-center gap-2">
                    <FiMail size={16} color="#000" />
                    {userData?.user_email}
                </span>
            </div>
            {paisesDisponiveis.length > 1 && (
                <>
                    <hr style={{ borderColor: "#555", opacity: 0.3 }} />
                    <div className="px-5 py-2 flex items-center justify-between">
                        <span className="text-black text-xs">País</span>
                        <Segmented
                            value={currentLanguage}
                            onChange={handleLanguageChange}
                            size="small"
                            options={paisesDisponiveis.map(p => ({
                                value: p,
                                label: p === 'pt' ? '🇵🇹' : p === 'es' ? '🇪🇸' : p,
                            }))}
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

    const handleMenuClick = () => {
        onClose();
    };

    const role = dataUser.role;

    const menuItems = useMemo(() => [
        { key: '/', icon: <PiHouse />, label: <Link to="/" onClick={handleMenuClick}>{t('menu.painel')}</Link> },
    ], [t]);

    // Adiciona as tuas páginas aqui
    const simuladoresItems = useMemo(() => [
        { key: '/simulador-poupanca', icon: <FiDollarSign />, label: <Link to="/simulador-poupanca" onClick={handleMenuClick}>{t('simulador_poupanca.titulo')}</Link> },
    ], [t]);

    return (
        <Drawer
            placement="left"
            width={280}
            onClose={onClose}
            open={open}
            styles={{
                header: { display: 'none' },
                body: { padding: 0, background: '#141414' },
            }}
            className="mobile-sidebar-drawer"
        >
            <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto">
                    {/* Logo */}
                    <div className="flex py-3 px-5 mb-4">
                        <Link to="/" onClick={handleMenuClick}>
                            <img src={logo} alt="Logo" className="w-36 h-10 object-contain cursor-pointer" />
                        </Link>
                    </div>

                    {/* Menu Principal */}
                    <Menu
                        theme="dark"
                        mode="inline"
                        selectedKeys={[location.pathname]}
                        className="text-xs border-none mb-4"
                        items={menuItems}
                    />

                    {/* Simuladores */}
                    {temAcesso(role, 'simuladores') && (
                        <MenuGroup title="Simuladores">
                            <Menu
                                theme="dark"
                                mode="inline"
                                selectedKeys={[location.pathname]}
                                className="text-xs border-none"
                                items={simuladoresItems}
                            />
                        </MenuGroup>
                    )}
                </div>

                {/* Versão */}
                <div className="px-5 pt-3">
                    <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-white/10 bg-white/[0.03]">
                        <span className="text-[11px] font-medium text-white/40">
                            v{import.meta.env.VITE_VERSION}
                        </span>
                    </div>
                </div>

                {/* Perfil do utilizador */}
                <div className="px-5 py-3 border-t border-[#333]">
                    <Popover placement="topRight" content={menuContent} trigger="click">
                        <div className="flex gap-2 items-center cursor-pointer text-white">
                            <Avatar className="bg-white" size={37} src={userData?.foto_perfil} />
                            <div className="flex flex-col overflow-hidden" style={{ maxWidth: 180 }}>
                                <span className="text-xs font-semibold truncate">{userData?.display_name}</span>
                                <span className="text-xs text-gray-400 truncate">{userData?.cargo}</span>
                            </div>
                        </div>
                    </Popover>
                </div>
            </div>
        </Drawer>
    );
};

export default MobileSidebarDrawer;
