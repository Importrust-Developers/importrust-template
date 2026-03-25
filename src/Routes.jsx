import { Suspense, lazy } from 'react';
import { Routes, Route } from "react-router-dom";
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { temAcesso } from './core/constants/permissoes';

// Loading Component
const Loading = () => (
    <div className="flex w-full justify-center items-center py-20">
        <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
    </div>
);

// ============================================================
// LAZY IMPORTS — Adiciona as tuas páginas aqui
// ============================================================
const HomePage = lazy(() => import('./pages/HomePage'));
const SimuladorPoupancaPage = lazy(() => import('./pages/SimuladorPoupancaPage'));

// ============================================================
// ROUTES
// ============================================================
export function AppRoutes({ dataUser }) {

    const role = dataUser.role;

    return (
        <Suspense fallback={<Loading />}>
            <Routes>
                {dataUser.isAuthenticated && (
                    <>
                        {/* Dashboard */}
                        <Route path="/" element={<HomePage />} />

                        {/* ========== Simuladores ========== */}
                        {temAcesso(role, 'simuladores') && (
                            <>
                                <Route path="/simulador-poupanca" element={<SimuladorPoupancaPage dataUser={dataUser} />} />
                                {/* Adiciona mais rotas aqui */}
                            </>
                        )}
                    </>
                )}

                <Route path="*" element={<div className="flex justify-center items-center py-20 text-white/50">Página não encontrada</div>} />
            </Routes>
        </Suspense>
    );
}
