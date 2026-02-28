import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import TenantSelector from "../TenantSelector";

import {
    MdDashboard,
    MdPeople,
    MdPayments,
    MdCreditCard,
    MdSportsKabaddi,
    MdCalendarMonth,
    MdInsights,
    MdSettings,
    MdPerson,
    MdLogout,
    MdChevronRight,
} from "react-icons/md";

import { GiSpartanHelmet } from "react-icons/gi";

import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';

import {
    SideBarContainer,
    SidebarLogo,
    SidebarNav,
    NavGroupSection,
    NavGroupLabel,
    NavItem,
    SidebarFooter,
    SidebarUserCard,
    SidebarUserAvatar,
    SidebarUserInfo,
    SidebarUserName,
    SidebarUserRole,
} from "./style";

const menuGroups = [
    {
        label: "MAIN MENU",
        items: [
            { icon: <MdDashboard size={18} />, label: "Dashboard", path: "/" },
            { icon: <MdPeople size={18} />, label: "Membros", path: "/membros" },
            { icon: <MdPayments size={18} />, label: "Pagamentos", path: "/pagamentos" },
            { icon: <MdCreditCard size={18} />, label: "Planos", path: "/planos" },
        ],
    },
    {
        label: "INTEGRATIONS",
        items: [
            { icon: <MdSportsKabaddi size={18} />, label: "Treinadores", path: "/treinadores" },
            { icon: <MdCalendarMonth size={18} />, label: "Agendamentos", path: "/agendamentos" },
        ],
    },
    {
        label: "SYSTEM",
        items: [
            { icon: <MdInsights size={18} />, label: "Relatórios", path: "/relatorios" },
            { icon: <MdSettings size={18} />, label: "Configurações", path: "/configuracoes" },
            { icon: <MdPerson size={18} />, label: "Perfil", path: "/perfil" },
        ],
    },
];

function Sidebar() {
    const { isAuthenticated, user, logout } = useAuth();
    const { pathname } = useLocation();

    return (
        <SideBarContainer>
            {/* Logo */}
            <SidebarLogo>
                <div className="logo-icon">
                    <GiSpartanHelmet />
                </div>
                <span className="logo-text">ACADEMIA EXEMPLO</span>
            </SidebarLogo>

            {/* Tenant Selector (apenas para SaasAdmin) */}
            {isAuthenticated && (
                <div style={{ padding: '0 4px', marginBottom: '16px' }}>
                    <TenantSelector />
                </div>
            )}

            {/* Nav Groups */}
            <SidebarNav>
                {menuGroups.map((group) => (
                    <NavGroupSection key={group.label}>
                        <NavGroupLabel>{group.label}</NavGroupLabel>
                        {group.items.map((item) => (
                            <Link
                                to={item.path}
                                key={item.path}
                                style={{ textDecoration: "none" }}
                            >
                                <NavItem $isActive={pathname === item.path}>
                                    {item.icon}
                                    {item.label}
                                </NavItem>
                            </Link>
                        ))}
                    </NavGroupSection>
                ))}
            </SidebarNav>

            {/* Footer: User Card + Logout */}
            {isAuthenticated && (
                <SidebarFooter>
                    <SidebarUserCard>
                        <SidebarUserAvatar>
                            {user?.name.charAt(0).toUpperCase()}
                        </SidebarUserAvatar>
                        <SidebarUserInfo>
                            <SidebarUserName>{user?.name.split(' ')[0]}</SidebarUserName>
                            <SidebarUserRole>{user?.email.split('@')[0]}</SidebarUserRole>
                        </SidebarUserInfo>
                        <MdChevronRight size={18} color="#9CA3AF" />
                    </SidebarUserCard>

                    <NavItem onClick={logout} style={{ marginTop: '4px' }}>
                        <MdLogout size={18} />
                        Sair
                    </NavItem>
                </SidebarFooter>
            )}
        </SideBarContainer>
    );
}

export default Sidebar;
