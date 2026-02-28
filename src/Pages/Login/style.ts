import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
  padding: 20px;
  font-family: 'Poppins', sans-serif;
`;

export const LoginWrapper = styled.div`
  display: flex;
  gap: 24px;
  max-width: 1200px;
  width: 100%;
  
  @media (max-width: 968px) {
    flex-direction: column;
    max-width: 500px;
  }
`;

export const HeroCard = styled.div`
  flex: 6;
  background: linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%);
  border-radius: 20px;
  padding: 60px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
  animation: ${slideInLeft} 0.6s ease-out;
  
  @media (max-width: 968px) {
    display: none;
  }
`;

export const HeroIcon = styled.div`
  font-size: 120px;
  margin-bottom: 30px;
  animation: ${fadeIn} 0.8s ease-out 0.2s both;
`;

export const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 16px;
  animation: ${fadeIn} 0.8s ease-out 0.3s both;
`;

export const HeroSubtitle = styled.p`
  font-size: 20px;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 40px;
  font-weight: 500;
  animation: ${fadeIn} 0.8s ease-out 0.4s both;
`;

export const HeroFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: ${fadeIn} 0.8s ease-out 0.5s both;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
  font-size: 16px;
  
  svg {
    font-size: 24px;
    opacity: 0.9;
  }
`;

export const LoginCard = styled.div`
  flex: 4;
  background: #ffffff;
  border-radius: 20px;
  padding: 50px 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  animation: ${slideInRight} 0.6s ease-out;
  
  @media (max-width: 968px) {
    animation: ${fadeIn} 0.6s ease-out;
  }
`;

export const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

export const LoginLogo = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const LoginTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #1F2937;
  margin-bottom: 8px;
`;

export const LoginSubtitle = styled.p`
  font-size: 14px;
  color: #6B7280;
`;

export const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #374151;
`;

export const Input = styled.input`
  padding: 14px 16px;
  border: 2px solid #E5E7EB;
  border-radius: 10px;
  font-size: 15px;
  font-family: 'Poppins', sans-serif;
  color: #1F2937;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #A78BFA;
    box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.1);
  }
  
  &::placeholder {
    color: #9CA3AF;
  }
`;

export const LoginButton = styled.button<{ $loading?: boolean }>`
  padding: 14px;
  background: linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  cursor: ${props => props.$loading ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.$loading ? 0.7 : 1};
  transition: all 0.3s ease;
  margin-top: 10px;

  &:hover {
    transform: ${props => props.$loading ? 'none' : 'translateY(-2px)'};
    box-shadow: ${props => props.$loading ? 'none' : '0 10px 25px rgba(139, 92, 246, 0.3)'};
  }

  &:active {
    transform: ${props => props.$loading ? 'none' : 'translateY(0)'};
  }
`;

export const TestCredentials = styled.div`
  margin-top: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%);
  border-radius: 12px;
  border: 1px solid #D1D5DB;
`;

export const TestTitle = styled.p`
  font-size: 12px;
  color: #6B7280;
  text-align: center;
  margin-bottom: 8px;
  font-weight: 600;
`;

export const TestInfo = styled.p`
  font-size: 13px;
  color: #8B5CF6;
  text-align: center;
  font-family: 'Courier New', monospace;
  font-weight: 600;
`;
