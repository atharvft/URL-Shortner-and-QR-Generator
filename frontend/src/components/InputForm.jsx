import React, { useState } from 'react';
import { Link2, Sparkles, Loader2 } from 'lucide-react';

const InputForm = ({ onShorten, loading }) => {
    const [url, setUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (url.trim()) {
            onShorten(url);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-4">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-white rounded-xl shadow-2xl overflow-hidden focus-within:ring-2 focus-within:ring-purple-500 ring-offset-2 ring-offset-transparent outline-none">
                    <div className="pl-6 text-gray-400">
                        <Link2 size={24} />
                    </div>
                    <input
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste your long URL here..."
                        className="w-full py-5 px-4 text-gray-700 text-lg bg-transparent border-none focus:ring-0 placeholder-gray-400 outline-none"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="m-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                        {loading ? 'Shortening...' : 'Shorten'}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default InputForm;
