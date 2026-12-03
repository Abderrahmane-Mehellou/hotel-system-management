import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'

import queryClient from './api/queryClient'
import { setupApiInterceptors } from './api/setupInterceptors'

import { AuthProvider } from './context/AuthProvider'

import './index.css'
import App from './App.jsx'
import i18n from './i18n'

async function bootstrap() {
    ;(await i18n.isInitialized)
        ? Promise.resolve()
        : new Promise((resolve) => {
              i18n.on('initialized', resolve)
          })

    createRoot(document.getElementById('root')).render(
        <StrictMode>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </BrowserRouter>
            </QueryClientProvider>
        </StrictMode>
    )
}

setupApiInterceptors()

bootstrap()
