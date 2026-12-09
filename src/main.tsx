import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7';
import App from './App';
import { queryClient } from './app/queryClient';
import './shared/ui/ui.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {/* nuqs reads and writes search params through React Router,
            so it must sit inside BrowserRouter. */}
        <NuqsAdapter>
          <App />
        </NuqsAdapter>
      </BrowserRouter>
      {/* Only included in development builds; shows the query cache. */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);
