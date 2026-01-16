import {Routes, Route} from 'react-router-dom';
import Home from '../pages/Home';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Products from '../pages/Products';
import Kosar from '../pages/Kosar.jsx';
import { useAuth } from '../context/AuthContext.jsx'

const Main = () => {
    const { user } = useAuth();

    return (
        <main>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/contact' element={<Contact />} />
                <Route path="/products" element={<Products />} />
                {user ? (
                    <>
                        <Route path="/kosar" element={<Kosar />} />
                        <Route path="/logout" element={<Home />} />
                    </>
                ) : (
                    <Route path="/login" element={<Login />} />
                )}
            </Routes>
        </main>
    );
}
export default Main;