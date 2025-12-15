import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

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
    } catch (error) {
      alert('Erro ao fazer login! Use: admin@academia.example / 123456');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: '#1a1919'
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#2a2a2a',
        padding: '40px',
        borderRadius: '12px',
        width: '400px',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5)'
      }}>
        <h1 style={{ 
          color: '#A78BFA', 
          marginBottom: '8px',
          fontSize: '32px',
          textAlign: 'center'
        }}>
          🏋️‍♂️ Academia Exemplo
        </h1>
        <p style={{
          color: '#888',
          textAlign: 'center',
          marginBottom: '32px',
          fontSize: '14px'
        }}>
          Sistema de Gerenciamento
        </p>
        
        <div style={{ marginBottom: '16px' }}>
          <label style={{ 
            color: '#fff', 
            display: 'block', 
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            Email
          </label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@academia.example"
            required
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #444',
              background: '#1a1a1a',
              color: '#fff',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ 
            color: '#fff', 
            display: 'block', 
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            Senha
          </label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
            required
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #444',
              background: '#1a1a1a',
              color: '#fff',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        <button 
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '6px',
            border: 'none',
            background: loading ? '#6b4fa3' : '#8B5CF6',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <div style={{
          marginTop: '24px',
          padding: '16px',
          background: '#1a1a1a',
          borderRadius: '6px',
          border: '1px solid #333'
        }}>
          <p style={{ 
            color: '#888', 
            fontSize: '12px', 
            marginBottom: '8px',
            textAlign: 'center'
          }}>
            🧪 Credenciais de Teste:
          </p>
          <p style={{ 
            color: '#A78BFA', 
            fontSize: '13px',
            textAlign: 'center',
            fontFamily: 'monospace'
          }}>
            admin@academia.example / 123456
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;