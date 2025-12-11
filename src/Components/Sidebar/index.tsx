import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import { StyledButton } from "../Button/style";
import { 
    SideBarContainer, 
    Logo,
    Nav, 
    ThemeToggleContainer 
} from "./style";

function Sidebar() {
    const { pathname } = useLocation();
    const { theme, toggleTheme } = useTheme();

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
            {/* Logo */}
            <Logo>
                <div className="logo-icon">
                    <span>💪</span>
                </div>
                <span className="logo-text">ACADEMIA EXEMPLO</span>
            </Logo>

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
                        {theme.name === 'dark' ? '☀️' : '🌙'}
                    </span>
                    <span className="button-label">
                        {theme.name === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </span>
                </StyledButton>
            </ThemeToggleContainer>
        </SideBarContainer>
    );
}

export default Sidebar;