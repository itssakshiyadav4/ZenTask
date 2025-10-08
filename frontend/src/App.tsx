import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Index from "./pages/Index";

// ✅ Create a new QueryClient instance
const queryClient = new QueryClient();

// ✅ Helper function for authentication check
const isAuthenticated = () => !!localStorage.getItem("token");

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* ✅ Global Toasters */}
        <Toaster />
        <Sonner />

        <BrowserRouter>
          <Routes>
            {/* ✅ Authentication page */}
            <Route path="/auth" element={<AuthPage />} />

            {/* ✅ Optional landing/index page */}
            <Route
              path="/index"
              element={
                isAuthenticated() ? <Index /> : <Navigate to="/auth" replace />
              }
            />

            {/* ✅ Root redirect logic */}
            <Route
              path="/"
              element={
                isAuthenticated() ? (
                  <Navigate to="/index" replace />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />


            {/* ✅ 404 fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
