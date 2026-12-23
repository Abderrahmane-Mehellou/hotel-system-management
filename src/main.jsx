import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'

import queryClient from './api/queryClient'
import { setupApiInterceptors } from './api/setupInterceptors'

import { AuthProvider } from './context/AuthProvider'
import { HotelProvider } from './context/HotelProvider'

import './index.css'
import App from './App.jsx'
import i18n from './i18n'

async function bootstrap() {
    if (!i18n.isInitialized) {
        await new Promise((resolve) => {
            i18n.on('initialized', resolve)
        })
    }

    createRoot(document.getElementById('root')).render(
        <StrictMode>
            <QueryClientProvider client={queryClient}>
                <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    duration={4000}
                    theme="system"
                />
                <BrowserRouter>
                    <AuthProvider>
                        <HotelProvider>
                            <App />
                        </HotelProvider>
                    </AuthProvider>
                </BrowserRouter>
            </QueryClientProvider>
        </StrictMode>
    )
}

setupApiInterceptors()

bootstrap()
