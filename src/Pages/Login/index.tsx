import React, { useState } from 'react';
import { isAxiosError } from 'axios';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { GiSpartanHelmet } from 'react-icons/gi';
import { FiCheck } from 'react-icons/fi';
import {
  LoginContainer,
  LoginWrapper,
  HeroCard,
  HeroIcon,
  HeroTitle,
  HeroSubtitle,
  HeroFeatures,
  FeatureItem,
  LoginCard,
  LoginHeader,
  LoginLogo,
  LoginTitle,
  LoginSubtitle,
  LoginForm,
  FormGroup,
  Label,
  Input,
  LoginButton,
  TestCredentials,
  TestTitle,
  TestInfo
} from './style';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      navigate('/membros');
    } catch (error: unknown) {
      const message = isAxiosError(error)
        ? (error.response?.data?.error ?? 'Erro ao fazer login. Verifique suas credenciais.')
        : 'Erro ao fazer login. Verifique suas credenciais.';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginWrapper>
        <HeroCard>
          <HeroIcon>
            <GiSpartanHelmet color="#ffffff" />
          </HeroIcon>
          <HeroTitle>ACADEMIA EXEMPLO</HeroTitle>
          <HeroSubtitle>Transforme sua academia em uma máquina de guerra!</HeroSubtitle>
          <HeroFeatures>
            <FeatureItem>
              <FiCheck />
              <span>Gestão completa de membros</span>
            </FeatureItem>
            <FeatureItem>
              <FiCheck />
              <span>Controle de pagamentos</span>
            </FeatureItem>
            <FeatureItem>
              <FiCheck />
              <span>Relatórios em tempo real</span>
            </FeatureItem>
            <FeatureItem>
              <FiCheck />
              <span>Acesso de qualquer lugar</span>
            </FeatureItem>
          </HeroFeatures>
        </HeroCard>

        <LoginCard>
          <LoginHeader>
            <LoginLogo>⚔️</LoginLogo>
            <LoginTitle>Bem-vindo</LoginTitle>
            <LoginSubtitle>Faça login para continuar</LoginSubtitle>
          </LoginHeader>

          <LoginForm onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Senha</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </FormGroup>

            <LoginButton type="submit" $loading={loading} disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </LoginButton>
          </LoginForm>

          {/* TODO: Remover em produção */}
          <TestCredentials>
            <TestTitle>CREDENCIAIS DE TESTE</TestTitle>
            <TestInfo>Crie um SaasAdmin no banco</TestInfo>
          </TestCredentials>
        </LoginCard>
      </LoginWrapper>
    </LoginContainer>
  );
}

export default Login;
