import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Layout, App as AntdApp, ConfigProvider, message as antdMessage } from 'antd';
import apiClient from './utils/apiClient';
import i18n from "i18next";
import './core/styles/dark-theme.css';
import './core/styles/index.css';
import SidebarV2 from './core/layouts/SidebarV2';
import CustomHeader from './core/layouts/header';
import MobileSidebarDrawer from './core/layouts/MobileSidebarDrawer';
import CustomFooter from './core/layouts/footer';
import Loading from './components/Elements/Loading';
import { AppRoutes } from './Routes';
import Login from './pages/Login/Login';
import Cookies from 'js-cookie';
import ptPT from 'antd/locale/pt_PT';
import esES from 'antd/locale/es_ES';
import dayjs from 'dayjs';
import 'dayjs/locale/pt';
import 'dayjs/locale/es';
import { useBreakpoint } from './utils/responsive';
import { useMediaQuery } from 'react-responsive';
import messageApi, { setMessageInstance } from './utils/messageApi';

const { Content } = Layout;
const antdLocales = { pt: ptPT, es: esES };

// Opções de segurança para cookies
const COOKIE_OPTIONS = {
    expires: 15,
    secure: true,
    sameSite: 'Strict',
    path: '/'
};

// Função para definir cookies com dados mínimos (segurança)
const setAuthCookies = (token, user, language) => {
    Cookies.set('token', token, COOKIE_OPTIONS);
    Cookies.set('user', JSON.stringify({ ID: user.ID }), COOKIE_OPTIONS);
    Cookies.set('language', language, COOKIE_OPTIONS);
};

export default function App() {

    const navigate = useNavigate();

    const [messageApiInstance, contextHolder] = antdMessage.useMessage();
    setMessageInstance(messageApiInstance);

    // Estado para os dados do usuário
    const [dataUser, setDataUser] = useState({
        isAuthenticated: false,
        userData: null,
        validToken: false,
        validLogin: false,
        saveToken: '',
        idTokenAuthenticated: '',
        cargo_select: '',
    });

    const [loading, setLoading] = useState(true);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [sidebarV2Width, setSidebarV2Width] = useState(64);

    const { isMobile, isTablet, isDesktop } = useBreakpoint();
    const isTooSmall = useMediaQuery({ maxWidth: 1099 });

    // Configurar dayjs locale
    useEffect(() => {
        const lang = dataUser.language || 'pt';
        dayjs.locale(lang);
    }, [dataUser.language]);

    // Função para verificar o token e autenticar o usuário
    const authenticateUser = async (isInitialLoad = false) => {
        if (isInitialLoad) {
            setLoading(true);
        }

        const token = Cookies.get('token');
        const loggedInUser = Cookies.get('user');

        if (token && loggedInUser) {
            const userId = JSON.parse(loggedInUser).ID;

            try {
                const response = await apiClient.post(
                    `${import.meta.env.VITE_LOGIN_VALIDATE}`,
                    { version: `${import.meta.env.VITE_VERSION}` }
                );

                if (response.data.sucesso) {
                    const user = response.data.user;

                    const savedLanguage = Cookies.get('language');
                    const paisesDoUser = user.data.pais || [];
                    const userLanguage = (savedLanguage && paisesDoUser.includes(savedLanguage))
                        ? savedLanguage
                        : (paisesDoUser.length > 0 ? paisesDoUser[0] : 'pt');

                    try {
                        i18n.changeLanguage(userLanguage);
                    } catch (i18nError) {
                        i18n.changeLanguage('pt');
                    }

                    setAuthCookies(token, user, userLanguage);

                    setDataUser({
                        isAuthenticated: true,
                        userData: user,
                        validLogin: true,
                        saveToken: token,
                        idTokenAuthenticated: userId,
                        language: userLanguage,
                        role: user.data.cargo_select === 'admin' ? 'administrator' : user.data.cargo_select,
                        cargo_select: user.data.cargo_select,
                    });
                } else {
                    messageApi.warning(response.data.mensagem);
                    handleLogout();
                }
            } catch (error) {
                handleLogout();
            } finally {
                setLoading(false);
            }
        } else {
            if (isInitialLoad) {
                setLoading(false);
            }
            if (dataUser.isAuthenticated) {
                handleLogout();
            }
        }
    };

    // Autenticar na carga inicial
    useEffect(() => {
        authenticateUser(true);
    }, []);

    // Função para limpar sessão
    const handleLogout = () => {
        Cookies.remove('token');
        Cookies.remove('user');
        Cookies.remove('language');

        setDataUser(prev => ({
            ...prev,
            isAuthenticated: false,
            userData: null,
            validToken: false
        }));

        navigate('/');
    };

    // Close mobile drawer when switching to desktop
    useEffect(() => {
        if (isDesktop) {
            setMobileDrawerOpen(false);
        }
    }, [isDesktop]);

    // Ajustar a linguagem se já estiver armazenada
    useEffect(() => {
        const storedLanguage = Cookies.get('language');
        if (storedLanguage) {
            i18n.changeLanguage(storedLanguage);
        }
    }, []);

    // Revalidar a sessão a cada 15 minutos
    useEffect(() => {
        if (dataUser.isAuthenticated) {
            const interval = setInterval(() => {
                authenticateUser(false);
            }, 15 * 60 * 1000);

            return () => clearInterval(interval);
        }
    }, [dataUser.isAuthenticated]);

    if (loading) {
        return (
            <div className="flex h-screen justify-center items-center bg-[#121212]">
                <Loading />
            </div>
        );
    }

    if (isTooSmall && dataUser.isAuthenticated) {
        return (
            <div className="flex flex-col h-screen justify-center items-center bg-[#121212] px-8 text-center gap-6">
                <img src="/src/assets/Logo_Branco.svg" alt="Importrust" style={{ width: 160 }} />
                <p className="text-gray-500 text-sm m-0">Por favor, acede a partir de um computador ou aumenta o tamanho da janela.</p>
            </div>
        );
    }

    return (
        <ConfigProvider
            locale={antdLocales[dataUser.language] || ptPT}
            theme={{
                token: {
                    colorBgContainer: '#1a1a1a',
                    colorBgElevated: '#1f1f1f',
                    colorText: '#ffffff',
                    colorTextPlaceholder: 'rgba(255, 255, 255, 0.35)',
                    colorBorder: '#303030',
                },
                components: {
                    Select: {
                        selectorBg: '#141414',
                        optionSelectedBg: '#3f3f3f',
                        colorIcon: '#ffffff',
                        hoverBorderColor: '#303030',
                        activeBorderColor: '#303030',
                    },
                    AutoComplete: {
                        activeBorderColor: '#303030',
                        hoverBorderColor: '#303030',
                    },
                    Input: {
                        activeBorderColor: '#303030',
                        hoverBorderColor: '#303030',
                        colorBgContainer: '#1a1a1a',
                    },
                    InputNumber: {
                        activeBorderColor: '#303030',
                        hoverBorderColor: '#303030',
                        colorBgContainer: '#1a1a1a',
                        handleBg: '#1f1f1f',
                        handleActiveBg: '#3f3f3f',
                    },
                    DatePicker: {
                        activeBorderColor: '#303030',
                        hoverBorderColor: '#303030',
                        colorBgContainer: '#141414',
                    },
                    Checkbox: {
                        colorPrimary: '#52c41a',
                        colorPrimaryHover: '#73d13d',
                    },
                    Switch: {
                        colorPrimary: '#52c41a',
                        colorPrimaryHover: '#73d13d',
                    },
                    Slider: {
                        trackBg: '#49aa19',
                        trackHoverBg: '#5cc922',
                        handleColor: '#ffffff',
                        handleActiveColor: '#ffffff',
                        railBg: 'rgba(255, 255, 255, 0.12)',
                        railHoverBg: 'rgba(255, 255, 255, 0.2)',
                    },
                    Segmented: {
                        itemSelectedBg: '#3f3f3f',
                        itemSelectedColor: '#ffffff',
                        trackBg: '#1f1f1f',
                        itemColor: 'rgba(255, 255, 255, 0.65)',
                    },
                },
            }}
        >
            <AntdApp>
                {contextHolder}
                <Layout style={{ minHeight: '100vh' }}>
                    {!dataUser.isAuthenticated ? (
                        <div className="max-w-screen-xl m-auto">
                            <div className="w-full flex flex-col justify-center items-center gap-4 p-2 h-screen">
                                <div className="w-full flex flex-col gap-2 md:gap-4 text-white">
                                    <Login />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Desktop: sidebar */}
                            {isDesktop && (
                                <SidebarV2
                                    dataUser={dataUser}
                                    onWidthChange={setSidebarV2Width}
                                />
                            )}

                            {/* Mobile/Tablet: drawer */}
                            {!isDesktop && (
                                <MobileSidebarDrawer
                                    open={mobileDrawerOpen}
                                    onClose={() => setMobileDrawerOpen(false)}
                                    dataUser={dataUser}
                                />
                            )}

                            <Layout
                                className="site-layout"
                                style={{
                                    marginLeft: isDesktop ? sidebarV2Width : 0,
                                    transition: 'margin-left 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                            >
                                {/* Header visível em mobile/tablet */}
                                {!isDesktop && (
                                    <CustomHeader
                                        dataUser={dataUser}
                                        onToggle={() => setMobileDrawerOpen(true)}
                                        isMobile={!isDesktop}
                                    />
                                )}

                                <div style={{ padding: '15px 0px 0px 15px' }}>
                                    <Content className="main-content">
                                        <div className="content-wrapper w-full m-auto flex flex-col justify-center items-center gap-4" style={{ maxWidth: 1450 }}>
                                            <div className="w-full grid gap-4 p-4 lg:p-0">
                                                <AppRoutes dataUser={dataUser} />
                                            </div>
                                        </div>
                                    </Content>
                                </div>

                                <CustomFooter />
                            </Layout>
                        </>
                    )}
                </Layout>
            </AntdApp>
        </ConfigProvider>
    );
}
