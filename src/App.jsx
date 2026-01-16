import { BrowserRouter } from 'react-router-dom';
import Header from './layout/Header';
import Footer from './layout/Footer';
import Navbar from './layout/Navbar';
import Main from './layout/Main';
import { AuthProvider } from './context/AuthContext';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app-container">
          <Header />
          <Navbar />
          <Main />
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
