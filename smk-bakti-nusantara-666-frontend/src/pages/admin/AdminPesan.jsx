import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../utils/api';
import { Search, MailOpen, Mail as MailIcon, Trash2 } from 'lucide-react';

const AdminPesan = () => {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMessage, setSelectedMessage] = useState(null);

    const fetchMessages = async () => {
        setIsLoading(true);
        try {
            const res = await apiFetch(`/api/admin/messages`);
            const data = await res.json();
            setMessages(data.data || []);
        } catch (error) {
            console.error("Failed to fetch messages", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const handleReadMessage = async (msg) => {
        setSelectedMessage(msg);
        
        // If unread, mark it as read via API
        if (!msg.is_read) {
            try {
                const res = await apiFetch(`/api/admin/messages/${msg.id}/read`, {
                    method: 'PATCH'
                });
                if (res.ok) {
                    // Update local state to reflect read status
                    setMessages(messages.map(m => m.id === msg.id ? { ...m, is_read: true } : m));
                }
            } catch (error) {
                console.error("Failed to mark message as read", error);
            }
        }
    };

    const handleDelete = async (id, e) => {
        e.stopPropagation(); // Prevent opening the message when clicking delete
        if (window.confirm('Yakin ingin menghapus pesan ini?')) {
            try {
                const res = await apiFetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    setMessages(messages.filter(m => m.id !== id));
                    if (selectedMessage?.id === id) {
                        setSelectedMessage(null);
                    }
                }
            } catch (error) {
                console.error(error);
                alert('Gagal menghapus pesan');
            }
        }
    };

    const filteredMessages = messages.filter(msg => 
        msg.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in text-slate-800">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Kotak Pesan</h1>
                <p className="text-slate-500 text-sm mt-1">Kelola pesan dan pertanyaan dari pengunjung website.</p>
            </div>

            {/* Layout: Messages List + Message Detail */}
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-12rem)]">
                
                {/* Left pane: Messages List */}
                <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
                    <div className="p-4 border-b border-slate-200">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Cari pesan..."
                                className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {isLoading ? (
                            <div className="flex justify-center p-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            </div>
                        ) : filteredMessages.length > 0 ? (
                            <ul className="divide-y divide-slate-100">
                                {filteredMessages.map(msg => (
                                    <li key={msg.id}>
                                        <button 
                                            onClick={() => handleReadMessage(msg)}
                                            className={`w-full text-left px-4 py-4 hover:bg-slate-50 transition-colors ${selectedMessage?.id === msg.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'border-l-4 border-transparent'} relative group`}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <div className="flex items-center space-x-2 truncate pr-6">
                                                    {!msg.is_read ? (
                                                        <MailIcon className="h-4 w-4 text-blue-600 flex-shrink-0" />
                                                    ) : (
                                                        <MailOpen className="h-4 w-4 text-slate-400 flex-shrink-0" />
                                                    )}
                                                    <span className={`text-sm truncate ${!msg.is_read ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                                                        {msg.name}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-slate-400 flex-shrink-0">
                                                    {new Date(msg.created_at).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>
                                            <div className={`text-sm mb-1 truncate ${!msg.is_read ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>
                                                {msg.subject}
                                            </div>
                                            <div className="text-xs text-slate-500 truncate pr-8">
                                                {msg.body}
                                            </div>
                                            
                                            {/* Quick Delete button (visible on hover) */}
                                            <button 
                                                onClick={(e) => handleDelete(msg.id, e)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-red-50 rounded-full"
                                                title="Hapus Pesan"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="p-8 text-center text-sm text-slate-500">
                                Tidak ada pesan ditemukan.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right pane: Message Detail */}
                <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-sm border border-slate-200 h-full overflow-hidden flex flex-col">
                    {selectedMessage ? (
                        <>
                            <div className="p-6 border-b border-slate-200">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-xl font-bold text-slate-900">{selectedMessage.subject}</h2>
                                    <button 
                                        onClick={(e) => handleDelete(selectedMessage.id, e)}
                                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center space-x-1 text-sm font-medium"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        <span>Hapus</span>
                                    </button>
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                                            {selectedMessage.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900">{selectedMessage.name}</div>
                                            <div className="text-sm text-blue-600 hover:underline cursor-pointer">
                                                <a href={`mailto:${selectedMessage.email}`}>{selectedMessage.email}</a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-slate-500 text-right">
                                        <div>{new Date(selectedMessage.created_at).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                                        <div>{new Date(selectedMessage.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
                                        <div className="mt-1">{selectedMessage.phone}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 flex-1 overflow-y-auto">
                                <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap">
                                    {selectedMessage.body}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
                            <MailIcon className="h-16 w-16 mb-4 text-slate-200" />
                            <p className="text-lg font-medium text-slate-500">Pilih pesan untuk dibaca</p>
                            <p className="text-sm mt-1">Klik salah satu pesan di panel sebelah kiri untuk melihat detailnya.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPesan;
