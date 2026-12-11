import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const identityTokens = ['invite_token', 'recovery_token', 'confirmation_token', 'email_change_token', 'access_token'];
const hashParams = new URLSearchParams(window.location.hash.slice(1));

if (window.location.pathname === '/' && identityTokens.some(token => hashParams.has(token))) {
  window.location.replace('/admin/' + window.location.hash);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
