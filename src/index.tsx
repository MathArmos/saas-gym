import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from './contexts/ThemeContext'; // ✅ Import do Context

import {
    createBrowserRouter,
    RouterProvider
} from 'react-router-dom';

import App from "./Pages/Home";
import Login from "./Pages/Login";
import Plan from "./Pages/Plan";
import Layout from "./Components/Layout";
import Members from "./Pages/Members";

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: "/", element: <App /> },
            { path: "/planos", element: <Plan /> },
            { path: "/membros", element: <Members/> },
            { path: "/treinadores", element: <h1>Treinadores</h1> },
            { path: "/agendamentos", element: <h1>Agendamentos</h1> },
            { path: "/pagamentos", element: <h1>Pagamentos</h1> },
            { path: "/relatorios", element: <h1>Relatórios</h1> },
            { path: "/configuracoes", element: <h1>Configurações</h1> },
            { path: "/perfil", element: <h1>Perfil</h1> },
        ]
    },
    { path: "/login", element: <Login /> }
]);

createRoot(document.getElementById('root') as HTMLElement).render(
    <ThemeProvider>  
        <RouterProvider router={router} />
    </ThemeProvider>
);