import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { mediaUrl } from './utils/basePath.ts';

// Theme images live in /public; resolve them through the base path (e.g. /halloween).
const rootStyle = document.documentElement.style;
rootStyle.setProperty('--kgt-bg-image', `url("${mediaUrl('/assets/kgt/background.jpg')}")`);
rootStyle.setProperty('--kgt-frame-image', `url("${mediaUrl('/assets/kgt/frame.png')}")`);

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <div className="kgt-snow" aria-hidden="true" />
  </>
);
