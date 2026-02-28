import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { TenantProvider } from './contexts/TenantContext';
import { DataProvider } from './contexts/DataContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SkeletonLoader } from './Components/Common';
import { MainContent, TitlePage, Container } from './uikit';

import {
    createBrowserRouter,
    RouterProvider
} from 'react-router-dom';

import Layout from "./Components/Layout";
import ProtectedRoute from './Components/ProtectedRoute';
import { ErrorBoundary } from './Components/ErrorBoundary';

const Login = lazy(() => import("./Pages/Login"));
const Plan = lazy(() => import("./Pages/Plan"));
const Members = lazy(() => import("./Pages/Members"));
const Payments = lazy(() => import("./Pages/Payments"));
const Trainers = lazy(() => import("./Pages/Trainers"));
const Home = lazy(() => import("./Pages/Home"));
const Reports = lazy(() => import("./Pages/Reports"));

const LoadingFallback = () => (
    <MainContent>
        <TitlePage>Carregando...</TitlePage>
        <Container>
            <SkeletonLoader rows={8} height="60px" gap="8px" />
        </Container>
    </MainContent>
);

const router = createBrowserRouter([
    {
        element: (
            <ProtectedRoute>
                <Layout />
            </ProtectedRoute>
        ),
        children: [
            { path: "/", element: <Suspense fallback={<LoadingFallback />}><Home /></Suspense> },
            { path: "/planos", element: <Suspense fallback={<LoadingFallback />}><Plan /></Suspense> },
            { path: "/membros", element: <Suspense fallback={<LoadingFallback />}><Members/></Suspense> },
            { path: "/treinadores", element: <Suspense fallback={<LoadingFallback />}><Trainers /></Suspense> },
            { path: "/agendamentos", element: <h1>Agendamentos</h1> },
            { path: "/pagamentos", element: <Suspense fallback={<LoadingFallback />}><Payments/></Suspense> },
            { path: "/relatorios", element: <Suspense fallback={<LoadingFallback />}><Reports /></Suspense> },
            { path: "/configuracoes", element: <h1>Configurações</h1> },
            { path: "/perfil", element: <h1>Perfil</h1> },
        ]
    },
    { path: "/login", element: <Suspense fallback={<LoadingFallback />}><Login /></Suspense> }
]);

createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <ThemeProvider>
            <AuthProvider>
                <TenantProvider>
                    <DataProvider>
                        <ErrorBoundary>
                            <RouterProvider router={router} />
                        </ErrorBoundary>
                        <ToastContainer
                            position="top-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                            theme="dark"
                        />
                    </DataProvider>
                </TenantProvider>
            </AuthProvider>
        </ThemeProvider>
    </React.StrictMode>
);