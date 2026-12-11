import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import { Loading } from './components/Section';
import Portfolio from './sections/Portfolio';
import './styles/global.css';
import './styles/editorial.css';
import './styles/refresh.css';

const NotFound = lazy(() => import('./sections/NotFound'));
const legacyPaths = ['about', 'projects', 'experience', 'skills', 'contact'];
const baseUrl = import.meta.env.BASE_URL;

const initialUrl = new URL(window.location.href);
const initialPath = initialUrl.pathname;
let pathEnd = initialPath.length;
while (pathEnd > 1 && initialPath[pathEnd - 1] === '/') pathEnd -= 1;
if (pathEnd !== initialPath.length && initialPath !== baseUrl) {
  initialUrl.pathname = initialPath.slice(0, pathEnd);
  window.history.replaceState(window.history.state, '', initialUrl);
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={baseUrl} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            {legacyPaths.map(id => <Route key={id} path={'/' + id} element={<Navigate replace to={'/#' + id} />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  </ErrorBoundary>,
);
