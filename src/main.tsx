import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import AuthPage from './components/AuthPage.tsx'
import './index.css'
import App from './App.tsx'
import LoginPage from './components/LoginPage.tsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import DataForm from './components/AddDataForm.tsx'

const queryClient = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
       <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/auth" element={<AuthPage/>} />
          <Route path="/data" element={<DataForm/>} />
        </Routes>
       </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
