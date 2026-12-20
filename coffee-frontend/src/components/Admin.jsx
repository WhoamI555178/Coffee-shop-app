import { useState } from 'react';
import api from '../api/axios';

const Admin = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('');

        try {
            await api.post('/products', { name, description, price: Number(price) });
            setStatus('✅ Товар успішно додано до меню!');
            setName(''); setDescription(''); setPrice('');
        } catch (error) {
            setStatus('❌ Помилка додавання. Перевірте дані.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-lg">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-amber-500 tracking-wide">⚙️ Панель Адміністратора</h1>
            
            <form onSubmit={handleAddProduct} className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-8 space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white text-center">Додати новий товар</h2>
                
                <input 
                    type="text" 
                    placeholder="Назва товару" 
                    required 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 transition-colors" 
                />
                <input 
                    type="text" 
                    placeholder="Опис товару" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 transition-colors" 
                />
                <input 
                    type="number" 
                    placeholder="Ціна (₴)" 
                    required 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 transition-colors" 
                />
                
                <button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-amber-500/20 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed mt-4"
                >
                    {loading ? 'Додавання... ⏳' : 'Додати в меню'}
                </button>
                
                {status && <p className="mt-6 text-center font-bold text-amber-400 text-lg">{status}</p>}
            </form>
        </div>
    );
};

export default Admin;