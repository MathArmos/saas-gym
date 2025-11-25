import { Outlet } from "react-router-dom";
import {Link, useLocation} from "react-router-dom";

import logo from "../../Assets/Images/logo.svg"

import { 
    SideBarContainer
} from "./style";

import { 
    SidebarButton, 
    SidebarButtonIcon, 
    SidebarButtonLabel 
} from "../Button/style";
import type { ReactNode } from "react";

type SidebarProps = {
    children?: ReactNode;
};

function Sidebar({children} : SidebarProps) {

    const { pathname } = useLocation();

    const menuItems = [
        { icon: "📊", label: "Dashboard", path: "/" },
        { icon: "👥", label: "Membros", path: "/membros" },
        { icon: "💰", label: "Pagamentos", path: "/pagamentos" },
        { icon: "💳", label: "Planos", path: "/planos" },
        { icon: "🏆", label: "Treinadores", path: "/treinadores" },
        { icon: "📅", label: "Agendamentos", path: "/agendamentos" },        
        { icon: "📈", label: "Relatórios", path: "/relatorios" },
        { icon: "⚙️", label: "Configurações", path: "/configuracoes" },
        { icon: "👤", label: "Perfil", path: "/perfil" },
    ];


    return (
        <SideBarContainer>
    <img src={logo} width={100} style={{ marginBottom: '24px' }}/>
    
    <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
        {menuItems.map(item => (
            <Link to={item.path} key={item.path} style={{ textDecoration: "none" }}>
                <SidebarButton isActive={pathname === item.path}>
                    <SidebarButtonIcon>{item.icon}</SidebarButtonIcon>
                    <SidebarButtonLabel>{item.label}</SidebarButtonLabel>
                </SidebarButton>
            </Link>
        ))}
    </div>
</SideBarContainer>
    );
}

export default Sidebar;