import React, { useState } from 'react';
import { Download, Copy, ExternalLink, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResultCard = ({ result }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(result.shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownloadQr = () => {
        const link = document.createElement('a');
        link.href = result.qrCodeBase64;
        link.download = `qr-${result.shortCode}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="mt-8 p-6 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-xl animate-fade-in text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* QR Code Section */}
                <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-inner">
                    <img src={result.qrCodeBase64} alt="QR Code" className="w-48 h-48 object-contain" />
                </div>

                {/* Details Section */}
                <div className="flex-1 w-full space-y-4">
                    <div>
                        <span className="text-sm text-indigo-100 font-medium tracking-wide">Short Link</span>
                        <div className="flex items-center gap-3 mt-1 bg-black/20 p-3 rounded-lg border border-white/10">
                            <a
                                href={result.shortUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-lg font-semibold text-white truncate hover:underline"
                            >
                                {result.shortUrl}
                            </a>
                            <ExternalLink size={16} className="text-indigo-200" />
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={handleCopy}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${copied
                                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30'
                                }`}
                        >
                            <Copy size={18} />
                            {copied ? 'Copied!' : 'Copy Link'}
                        </button>

                        <button
                            onClick={handleDownloadQr}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-pink-600 hover:bg-pink-700 text-white shadow-lg shadow-pink-600/30 transition-all"
                        >
                            <Download size={18} />
                            Download QR
                        </button>

                        <Link
                            to={`/analytics/${result.shortCode}`}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/30 transition-all"
                        >
                            <BarChart2 size={18} />
                            Analytics
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
