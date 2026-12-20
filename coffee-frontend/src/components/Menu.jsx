import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';

const Menu = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/products');
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError('Помилка з\'єднання з сервером. Перевірте Back-end!');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <div className="text-center mt-20 text-xl font-bold text-gray-400">Завантаження меню... ⏳</div>;
    if (error) return <div className="text-center mt-20 text-red-500 font-bold">{error} ❌</div>;

    return (
        <div className="container mx-auto p-4 max-w-6xl">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-amber-500 tracking-wide">☕ Наше Меню</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.length === 0 ? (
                    <p className="text-center col-span-full text-gray-400 text-lg">Меню поки що порожнє...</p>
                ) : (
                    products.map((product) => (
                        <div key={product.id} className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg hover:shadow-amber-500/20 transition-all duration-300 p-6 flex flex-col justify-between">
                            
                            <div>
                                {/* Назва товару (біла і велика) */}
                                <h2 className="text-2xl font-bold mb-3 text-white">{product.name}</h2>
                                {/* Опис товару (світло-сірий) */}
                                <p className="text-gray-400 mb-6">{product.description}</p>
                            </div>

                            <div className="flex justify-between items-center mt-auto border-t border-gray-700 pt-4">
                                {/* Ціна (Яскраво-помаранчева) */}
                                <span className="text-2xl font-extrabold text-amber-400">{product.price} ₴</span>
                                
                                <button 
                                    onClick={() => addToCart(product)} 
                                    className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-6 rounded-full transition-colors shadow-md hover:shadow-lg"
                                >
                                    В кошик
                                </button>
                            </div>

                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Menu;