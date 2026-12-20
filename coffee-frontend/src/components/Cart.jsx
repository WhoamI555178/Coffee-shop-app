import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import api from '../api/axios';

const Cart = () => {
    const { cartItems, totalPrice, clearCart } = useContext(CartContext);
    const [customerName, setCustomerName] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleCheckout = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return alert('Кошик порожній!');
        
        setLoading(true);
        setMessage('');

        try {
            await api.post('/orders', {
                customerName,
                items: cartItems,
                totalPrice
            });
            setMessage('✅ Замовлення успішно оформлено!');
            clearCart();
            setCustomerName('');
        } catch (error) {
            setMessage('❌ Помилка оформлення замовлення. Спробуйте ще раз.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-amber-500 tracking-wide">🛒 Ваш Кошик</h1>
            
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-8">
                {cartItems.length === 0 ? (
                    <p className="text-gray-400 text-center text-lg">Тут поки нічого немає...</p>
                ) : (
                    <ul className="mb-8 space-y-4">
                        {cartItems.map((item, index) => (
                            <li key={index} className="flex justify-between border-b border-gray-700 pb-4 text-gray-200">
                                <span className="text-lg">{item.name}</span>
                                <span className="font-bold text-amber-400 text-lg">{item.price} ₴</span>
                            </li>
                        ))}
                    </ul>
                )}
                
                <div className="text-3xl font-extrabold text-right mb-8 text-amber-500">
                    Разом: {totalPrice} ₴
                </div>

                <form onSubmit={handleCheckout} className="space-y-6">
                    <input 
                        type="text" 
                        placeholder="Ваше ім'я" 
                        required 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    />
                    <button 
                        type="submit" 
                        disabled={loading || cartItems.length === 0}
                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-amber-500/20 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Оформлення... ⏳' : 'Підтвердити замовлення'}
                    </button>
                </form>

                {message && <p className="mt-6 text-center font-bold text-amber-400 text-lg">{message}</p>}
            </div>
        </div>
    );
};

export default Cart;