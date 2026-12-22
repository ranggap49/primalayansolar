import {createRoot} from 'react-dom/client';
import {installResizeObserverGuard} from './utils/resizeObserverGuard';
import App from './App.tsx';
import './index.css';

installResizeObserverGuard();

createRoot(document.getElementById('root')!).render(<App />);
