import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnalytics } from '../services/api';
import { ArrowLeft, Clock, Globe, Laptop, Calendar } from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const Analytics = () => {
    const { shortCode } = useParams();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const data = await getAnalytics(shortCode);
                setLogs(data);
            } catch (err) {
                setError('Failed to load analytics or URL not found');
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [shortCode]);

    if (loading) return <div className="text-white text-center mt-20 text-xl font-medium animate-pulse">Loading analytics data...</div>;
    if (error) return <div className="text-red-200 text-center mt-20 text-xl bg-red-500/20 p-4 rounded-xl max-w-md mx-auto">{error}</div>;

    // Process data for chart - Clicks over time
    const clicksByTime = logs.reduce((acc, log) => {
        const time = new Date(log.accessTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        acc[time] = (acc[time] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.entries(clicksByTime).map(([time, count]) => ({ time, count }));

    return (
        <div className="max-w-4xl mx-auto p-6 animate-fade-in">
            <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors bg-white/10 px-4 py-2 rounded-full hover:bg-white/20">
                <ArrowLeft size={18} />
                Back to Home
            </Link>

            <h2 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h2>
            <p className="text-indigo-100 mb-8 text-lg">Tracking statistics for short code: <span className="font-mono bg-white/20 px-2 py-0.5 rounded text-white">{shortCode}</span></p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatsCard icon={<Clock size={24} />} title="Total Clicks" value={logs.length} color="bg-blue-500/20 text-blue-200" />
                <StatsCard icon={<Laptop size={24} />} title="Unique Visitors" value={new Set(logs.map(l => l.ipAddress)).size} color="bg-purple-500/20 text-purple-200" />
                <StatsCard icon={<Globe size={24} />} title="Browsers" value={new Set(logs.map(l => l.userAgent?.split('/')[0] || 'Unknown')).size} color="bg-pink-500/20 text-pink-200" />
            </div>

            {/* Chart */}
            {chartData.length > 0 && (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-8 shadow-xl">
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2"><Calendar size={20} /> Traffic Over Time</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="time" stroke="#cbd5e1" />
                                <YAxis stroke="#cbd5e1" allowDecimals={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }}
                                />
                                <Area type="monotone" dataKey="count" stroke="#8884d8" fillOpacity={1} fill="url(#colorCount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {/* Detailed Logs Table */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/10 bg-black/20">
                    <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-indigo-100">
                        <thead className="bg-white/5 uppercase font-medium text-xs tracking-wider">
                            <tr>
                                <th className="px-6 py-3">Time</th>
                                <th className="px-6 py-3">IP Address</th>
                                <th className="px-6 py-3">User Agent</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {logs.map((log) => (
                                <tr key={log.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {new Date(log.accessTime).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap font-mono text-xs opacity-70">
                                        {log.ipAddress}
                                    </td>
                                    <td className="px-6 py-4 text-xs opacity-70 truncate max-w-xs" title={log.userAgent}>
                                        {log.userAgent}
                                    </td>
                                </tr>
                            ))}
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="px-6 py-8 text-center text-white/50">
                                        No clicks recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatsCard = ({ title, value, icon, color }) => (
    <div className={`p-6 rounded-2xl border border-white/10 backdrop-blur-sm ${color} flex items-center gap-4 shadow-lg`}>
        <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
        <div>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
)

export default Analytics;
