import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { Layout, ProtectedRoute } from './components/layout';

// Import pages
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ProductsPage } from './pages/products/ProductsPage';
import { ProductDetailPage } from './pages/products/ProductDetailPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/user/ProfilePage';
import { MyProductsPage } from './pages/products/MyProductsPage';
import { AdminPage } from './pages/admin/AdminPage';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public routes without layout */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              {/* Routes with layout */}
              <Route path="/" element={
                <Layout>
                  <HomePage />
                </Layout>
              } />
              
              <Route path="/products" element={
                <Layout>
                  <ProductsPage />
                </Layout>
              } />
              
              <Route path="/products/:id" element={
                <Layout>
                  <ProductDetailPage />
                </Layout>
              } />
              
              {/* Protected routes */}
              <Route path="/dashboard" element={
                <Layout>
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                </Layout>
              } />
              
              <Route path="/profile" element={
                <Layout>
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                </Layout>
              } />
              
              <Route path="/my-products" element={
                <Layout>
                  <ProtectedRoute>
                    <MyProductsPage />
                  </ProtectedRoute>
                </Layout>
              } />
              
              {/* Admin only routes */}
              <Route path="/admin/*" element={
                <Layout>
                  <ProtectedRoute adminOnly>
                    <AdminPage />
                  </ProtectedRoute>
                </Layout>
              } />
              
              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            
            {/* Toast notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#EF4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
