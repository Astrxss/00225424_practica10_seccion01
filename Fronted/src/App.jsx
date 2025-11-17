import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Protected from './components/Protected'
import CustomerList from './components/CustomerList'
import SaleForm from './components/SaleForm'
import SalesList from './components/SalesList'
import CustomerSearch from './components/CustomerSearch'
import SalesReport from './components/SalesReport'

const App = () => {
  const token = localStorage.getItem('token')

  // Componente de navegación
  const Navigation = () => (
    <nav style={{ 
      backgroundColor: '#343a40',
      padding: '15px 20px',
      marginBottom: '20px',
      borderRadius: '8px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link 
            to="/customers" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            📋 Clientes
          </Link>
          <Link 
            to="/sales/new" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            ➕ Nueva Venta
          </Link>
          <Link 
            to="/sales" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            💰 Lista Ventas
          </Link>
          <Link 
            to="/customers/search" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            🔍 Buscar Cliente
          </Link>
          <Link 
            to="/sales/report" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            📊 Reporte
          </Link>
          <Link 
            to="/protected" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '8px 15px',
              backgroundColor: '#495057',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6c757d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#495057'}
          >
            🔒 Protegido
          </Link>
        </div>
        
        <button 
          onClick={() => {
            localStorage.removeItem('token')
            window.location.href = '/login'
          }}
          style={{
            padding: '8px 15px',
            fontSize: '14px',
            fontWeight: 'bold',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#c82333'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#dc3545'}
        >
          🚪 Cerrar Sesión
        </button>
      </div>
    </nav>
  )

  // Componente de ruta protegida
  const ProtectedRoute = ({ children }) => {
    if (!token) {
      return <Navigate to="/login" replace />
    }
    return (
      <>
        <Navigation />
        {children}
      </>
    )
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        <Routes>
          {/* Ruta pública */}
          <Route path="/login" element={<Login />} />
          
          {/* Rutas protegidas */}
          <Route 
            path="/protected" 
            element={
              <ProtectedRoute>
                <Protected />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/customers" 
            element={
              <ProtectedRoute>
                <CustomerList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/sales/new" 
            element={
              <ProtectedRoute>
                <SaleForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/sales" 
            element={
              <ProtectedRoute>
                <SalesList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/customers/search" 
            element={
              <ProtectedRoute>
                <CustomerSearch />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/sales/report" 
            element={
              <ProtectedRoute>
                <SalesReport />
              </ProtectedRoute>
            } 
          />
          
          {/* Ruta por defecto */}
          <Route 
            path="/" 
            element={token ? <Navigate to="/customers" replace /> : <Navigate to="/login" replace />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App;