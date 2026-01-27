import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import { StyledButton } from "../Button/style";
import {
    SideBarContainer,
    Logo,
    Nav,
    ThemeToggleContainer
} from "./style";

import { useAuth } from "../../contexts/AuthContext";
import {
    UserCard,
    UserCardHeader,
    UserAvatar,
    UserInfo,
    UserName,
    UserEmail
} from "../../uikit";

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
    MdLightMode,
    MdDarkMode,
    MdLogout
} from "react-icons/md";

import { GiSpartanHelmet } from "react-icons/gi";

import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';

function Sidebar() {
    const { isAuthenticated, user, logout } = useAuth();
    const { pathname } = useLocation();
    const { theme, toggleTheme } = useTheme();

    const menuItems = [
    { icon: <MdDashboard size={22} />, label: "Dashboard", path: "/" },
    { icon: <MdPeople size={22} />, label: "Membros", path: "/membros" },
    { icon: <MdPayments size={22} />, label: "Pagamentos", path: "/pagamentos" },
    { icon: <MdCreditCard size={22} />, label: "Planos", path: "/planos" },
    { icon: <MdSportsKabaddi size={22} />, label: "Treinadores", path: "/treinadores" },
    { icon: <MdCalendarMonth size={22} />, label: "Agendamentos", path: "/agendamentos" },        
    { icon: <MdInsights size={22} />, label: "Relatórios", path: "/relatorios" },
    { icon: <MdSettings size={22} />, label: "Configurações", path: "/configuracoes" },
    { icon: <MdPerson size={22} />, label: "Perfil", path: "/perfil" },
];


    return (
        <SideBarContainer>
            {/* Logo */}
            <Logo>
                <div className="logo-icon">
                    <span><GiSpartanHelmet/></span>
                </div>
                <span className="logo-text">ACADEMIA EXEMPLO</span>
            </Logo>

            {/* User Card */}
            {isAuthenticated && (
                <UserCard variant="dark">
                    <UserCardHeader>
                        <UserAvatar variant="dark">
                            {user?.name.charAt(0).toUpperCase()}
                        </UserAvatar>
                        <UserInfo>
                            <UserName>{user?.name.split(' ')[0]}</UserName>
                            <UserEmail>{user?.email.split('@')[0]}</UserEmail>
                        </UserInfo>
                    </UserCardHeader>
                </UserCard>
            )}

            {/* Tenant Selector (apenas para SaasAdmin) */}
            {isAuthenticated && (
                <div style={{ padding: '0 16px', marginBottom: '16px' }}>
                    <TenantSelector />
                </div>
            )}

            {/* Menu Items */}
            <Nav>
                {menuItems.map(item => (
                    <Link 
                        to={item.path} 
                        key={item.path} 
                        style={{ textDecoration: "none" }}
                    >
                        <StyledButton 
                            variant="sidebar"
                            isActive={pathname === item.path}
                            fullWidth
                        >
                            <span className="button-icon">{item.icon}</span>
                            <span className="button-label">{item.label}</span>
                        </StyledButton>
                    </Link>
                ))}
            </Nav>

            {/* Theme Toggle */}
            <ThemeToggleContainer>
                <StyledButton 
                    variant="sidebar" 
                    fullWidth 
                    onClick={toggleTheme}
                >
                    <span className="button-icon">
                        {theme.name === 'dark' ? (
                            <MdLightMode size={22} />
                        ) : (
                            <MdDarkMode size={22} />
                        )}
                    </span>

                    <span className="button-label">
                        {theme.name === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </span>
                </StyledButton>

                {isAuthenticated && (
                    <StyledButton 
                        variant="sidebar" 
                        fullWidth 
                        onClick={logout}
                        style={{ marginTop: '8px' }}
                    >
                        <span className="button-icon">
                            <MdLogout size={22} />
                        </span>
                        <span className="button-label">Sair</span>
                    </StyledButton>
                )}
            </ThemeToggleContainer>
        </SideBarContainer>
    );
}

export default Sidebar;