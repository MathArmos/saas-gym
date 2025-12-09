import styled from "styled-components";

interface NavButtonContainerProps {
    $isActive: boolean;
}

export const SideBarContainer = styled.div`
    width: 260px;
    background: linear-gradient(180deg, #0F172A 0%, #0f172a 100%);
    color: white;
    padding: 20px;
    box-shadow: 2px 0 10px rgba(0,0,0,0.1);
    height: 100vh;
    overflow-y: auto;
    gap: 50px;
`;


export const Logo = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 20px;
    margin-bottom: 40 px;

    .logo-icon {
        width: 40px;
        height: 40px;
        background: #7C3AED;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;

        .logo-text {
            color: white;
            font-size: 24px;
            font-weight: bold;
        }
    }
`;

export const Nav = styled.nav`
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 12px;
`

export const NavButtonContainer = styled.button<NavButtonContainerProps>`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 14px 16px;
    background: ${props => props.$isActive ? '#A78BFA' : 'transparent'};
    border: ${props => props.$isActive ? '2px solid #A78BFA' : '2px solid transparent'};
    border-radius: 8px;
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: left;
    width: 100%;

    .icon {
        font-size: 20px;
        width: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
  
    .label {
        font-weight: 500;
        flex: 1;
    }
  
    &:hover {
        background: ${props => props.$isActive ? '#6D28D9' : '#374151'};
    }

    &:active {
        transform: scale(0.98);
    }
`




