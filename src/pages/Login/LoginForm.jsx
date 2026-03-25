import { useState } from 'react';
import apiClient from '../../utils/apiClient';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, Form, Input, Spin } from 'antd';
import messageApi from '../../utils/messageApi';
import { useTranslation } from 'react-i18next';
import { IoMdCheckmarkCircleOutline } from 'react-icons/io';
import Cookies from 'js-cookie';
import { sanitizeInput } from '../../utils/validation';

const LoginForm = () => {
    const { t } = useTranslation();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginLoading, setLoginLoading] = useState(false);
    const [loginSuccess, setLoginSuccess] = useState(false);

    const handleLogin = async () => {
        setLoginLoading(true);
        setLoginSuccess(false);

        try {
            const response = await apiClient.post(
                `${import.meta.env.VITE_LOGIN}`,
                {
                    username: sanitizeInput(username),
                    password,
                },
                { withCredentials: true }
            );

            if (response.data.sucesso) {
                const cookieOpts = { expires: 1, secure: true, sameSite: 'Strict', path: '/' };
                Cookies.set('user', JSON.stringify({ ID: response.data.user.ID }), cookieOpts);
                Cookies.set('token', response.data.token, cookieOpts);

                messageApi.success(t('login.login_sucesso'));

                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            } else {
                messageApi.error(response.data.mensagem);
            }
        } catch (error) {
            // handled by interceptor
        } finally {
            setLoginLoading(false);
        }
    };

    return (
        <div className="sec-geral-top">
            <div className="form main flex flex-col gap-4">
                <Form
                    name="normal_login"
                    className="login-form"
                    initialValues={{ remember: true }}
                    onFinish={() => handleLogin()}
                >
                    <p className="label-do-campo text-white pb-2">{t('login.username')}</p>
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: `${t('loginAlert.username')}` }]}
                    >
                        <Input
                            size="large"
                            className="!rounded-lg"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                            placeholder={t('login.username')}
                        />
                    </Form.Item>
                    <p className="label-do-campo text-white pb-2 mt-5">{t('login.password')}</p>
                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: `${t('loginAlert.password')}` }]}
                        hasFeedback
                    >
                        <Input.Password
                            size="large"
                            className="!rounded-lg"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            autoComplete="current-password"
                            placeholder={t('login.password')}
                        />
                    </Form.Item>
                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="bg-white mt-5 w-full text-black !font-normal rounded-lg hover:bg-white/90 flex items-center justify-center !border-0"
                            style={{ height: 48, fontSize: 15, fontWeight: 400 }}
                            disabled={loginLoading || loginSuccess}
                        >
                            {loginLoading ? (
                                <Spin indicator={<LoadingOutlined style={{ fontSize: 20 }} spin />} />
                            ) : loginSuccess ? (
                                <div className="inline-flex items-center text-lg">
                                    <IoMdCheckmarkCircleOutline className="text-green-500" style={{ fontSize: 24, marginRight: '8px' }} />
                                    <span className="font-bold text-[15px] mx-1">A entrar... Aguarde</span>
                                </div>
                            ) : (
                                <span className="font-bold text-[15px]">{t('login.submit')}</span>
                            )}
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default LoginForm;
