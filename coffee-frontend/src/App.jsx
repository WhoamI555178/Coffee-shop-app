import { Routes, Route, Link } from 'react-router-dom';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Admin from './components/Admin';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Навігаційна панель (Закріплена зверху) */}
      <nav className="bg-amber-800 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <Link to="/" className="text-3xl font-extrabold tracking-wider flex items-center gap-2 hover:text-amber-200 transition-colors">
            ☕ Кав'ярня
          </Link>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 font-semibold text-lg">
            <Link to="/" className="hover:text-amber-200 transition-colors px-2 py-1 rounded hover:bg-amber-700/50">Меню</Link>
            <Link to="/cart" className="hover:text-amber-200 transition-colors px-2 py-1 rounded hover:bg-amber-700/50">Кошик 🛒</Link>
            <Link to="/admin" className="hover:text-amber-200 transition-colors px-2 py-1 rounded hover:bg-amber-700/50">Адмінка ⚙️</Link>
          </div>

        </div>
      </nav>

      {/* Маршрутизація сторінок */}
      <div className="pt-6 pb-12">
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;