import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { UrlProvider } from './context/UrlContext';

const App: React.FC = () => (
  <UrlProvider>
    <AppRoutes />
  </UrlProvider>
);

export default App;
