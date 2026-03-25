import { useEffect, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import logo from '../../assets/logo-branco-2.svg';
import icon from '../../assets/icon.webp';
import LoginForm from './LoginForm';
import styles from './Login.module.css';

const frases = [
    { destaque: 'Cria propostas chave na mão', texto: 'em segundos' },
    { destaque: 'Simula ISV e IUC', texto: 'de qualquer viatura europeia' },
    { destaque: 'Gera documentação', texto: 'automaticamente' },
    { destaque: 'Calcula financiamento', texto: 'em segundos' },
    { destaque: 'Traduz documentos', texto: 'de qualquer idioma' },
    { destaque: 'Partilha propostas', texto: 'com clientes num clique' },
];

const Login = () => {
    const { t } = useTranslation();
    const [fraseIndex, setFraseIndex] = useState(0);
    const [textoVisivel, setTextoVisivel] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isFading, setIsFading] = useState(false);

    const fraseAtual = frases[fraseIndex];
    const textoCompleto = fraseAtual.texto;

    const tick = useCallback(() => {
        if (!isDeleting) {
            if (textoVisivel.length < textoCompleto.length) {
                setTextoVisivel(textoCompleto.slice(0, textoVisivel.length + 1));
            } else {
                setTimeout(() => setIsDeleting(true), 3000);
                return;
            }
        } else {
            if (textoVisivel.length > 0) {
                setTextoVisivel(textoCompleto.slice(0, textoVisivel.length - 1));
            } else {
                setIsFading(true);
                setTimeout(() => {
                    setIsDeleting(false);
                    setFraseIndex((prev) => (prev + 1) % frases.length);
                    setTimeout(() => setIsFading(false), 50);
                }, 400);
                return;
            }
        }
    }, [textoVisivel, isDeleting, textoCompleto]);

    useEffect(() => {
        if (isFading) return;
        const speed = isDeleting ? 40 : 90;
        const timer = setTimeout(tick, speed);
        return () => clearTimeout(timer);
    }, [tick, isDeleting, isFading]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <div className={styles.loginPage}>
            {/* ESQUERDA — Typing animation */}
            <div className={styles.leftPanel}>
                <div className={styles.leftLogo}>
                    <a href="https://importrust.com/" target="_blank" rel="noopener noreferrer">
                        <img src={logo} alt="Importrust" />
                    </a>
                </div>

                <div className={styles.typingArea}>
                    <p className={`${styles.typingHighlight} ${isFading ? styles.fadeOut : styles.fadeIn}`}>{fraseAtual.destaque}</p>
                    <span className={styles.typingText}>{textoVisivel}</span>
                    {!isDeleting && textoVisivel.length < textoCompleto.length && (
                        <span className={styles.typingCursor}>
                            <img src={icon} alt="" />
                        </span>
                    )}
                </div>

                <div className={styles.leftFooter}>
                    <span>importrust.com</span>
                </div>
            </div>

            {/* DIREITA — Login form */}
            <div style={{ padding: '15px 0px 0px 15px', flex: 3 }}>
                <div className={styles.rightInner}>
                    <div className={styles.loginCard}>
                        <div className={styles.loginHeader}>
                            <span>{t('login.login')}</span>
                            <span>{t('login.bemVindo')}</span>
                        </div>

                        <LoginForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
