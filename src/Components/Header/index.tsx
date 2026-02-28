import { useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { MdSearch, MdNotifications, MdDarkMode, MdLightMode } from "react-icons/md";

import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';

import {
    TopBar,
    PageTitle,
    TopBarRight,
    SearchWrapper,
    SearchInput,
    NotificationButton,
    NotificationDot,
    HeaderUserAvatar,
} from "./style";

const pageTitles: Record<string, string> = {
    '/': 'Financial Overview',
    '/membros': 'Membros',
    '/pagamentos': 'Pagamentos',
    '/planos': 'Planos',
    '/treinadores': 'Treinadores',
    '/agendamentos': 'Agendamentos',
    '/relatorios': 'Relatórios',
    '/configuracoes': 'Configurações',
    '/perfil': 'Perfil',
};

function Header() {
    const { pathname } = useLocation();
    const { user } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const title = pageTitles[pathname] ?? 'Dashboard';

    return (
        <TopBar>
            <PageTitle>{title}</PageTitle>

            <TopBarRight>
                <SearchWrapper>
                    <MdSearch size={18} />
                    <SearchInput placeholder="Search..." />
                </SearchWrapper>

                <NotificationButton onClick={toggleTheme} title={theme.name === 'light' ? 'Ativar dark mode' : 'Ativar light mode'}>
                    {theme.name === 'light' ? <MdDarkMode size={20} /> : <MdLightMode size={20} />}
                </NotificationButton>

                <NotificationButton>
                    <MdNotifications size={20} />
                    <NotificationDot />
                </NotificationButton>

                <HeaderUserAvatar>
                    {user?.name.charAt(0).toUpperCase()}
                </HeaderUserAvatar>
            </TopBarRight>
        </TopBar>
    );
}

export default Header;
