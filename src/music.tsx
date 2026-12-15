import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import MusicApp from './components/music/MusicApp';

/** Trang nghe thử nhạc cưới – được build từ nhac/index.html, chạy tại /nhac/. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MusicApp />
  </StrictMode>,
);
