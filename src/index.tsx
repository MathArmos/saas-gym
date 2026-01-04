import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
    createBrowserRouter,
    RouterProvider
} from 'react-router-dom';

import Login from "./Pages/Login";
import Plan from "./Pages/Plan";
import Layout from "./Components/Layout";
import Members from "./Pages/Members";
import Payments from "./Pages/Payments";
import Trainers from "./Pages/Trainers";
import ProtectedRoute from './Components/ProtectedRoute';
import Home from "./Pages/Home";

const router = createBrowserRouter([
    {
        element: (
            <ProtectedRoute>
                <Layout />
            </ProtectedRoute>
        ),
        children: [
            { path: "/", element: <Home /> },
            { path: "/planos", element: <Plan /> },
            { path: "/membros", element: <Members/> },
            { path: "/treinadores", element: <Trainers /> },
            { path: "/agendamentos", element: <h1>Agendamentos</h1> },
            { path: "/pagamentos", element: <Payments/> },
            { path: "/relatorios", element: <h1>Relatórios</h1> },
            { path: "/configuracoes", element: <h1>Configurações</h1> },
            { path: "/perfil", element: <h1>Perfil</h1> },
        ]
    },
    { path: "/login", element: <Login /> }
]);

createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <ThemeProvider>
            <AuthProvider>
                <DataProvider>
                    <RouterProvider router={router} />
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
            </AuthProvider>
        </ThemeProvider>
    </React.StrictMode>
);