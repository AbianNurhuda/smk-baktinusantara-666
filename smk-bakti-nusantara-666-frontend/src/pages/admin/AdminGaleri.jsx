import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../utils/api';
import { Plus, Search, Image as ImageIcon, X } from 'lucide-react';

const AdminGaleri = () => {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [formData, setFormData] = useState({
        title: '',
        category: 'Event',
        image_url: '',
        sort_order: 0
    });

    const fetchItems = async () => {
        setIsLoading(true);
        try {
            const res = await apiFetch(`/api/admin/gallery`);
            const data = await res.json();
            setItems(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to fetch gallery items", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                title: item.title || '',
                category: item.category || 'Event',
                image_url: item.image_url || '',
                sort_order: item.sort_order || 0
            });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                category: 'Event',
                image_url: '',
                sort_order: 0
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = editingItem 
                ? `/api/admin/gallery/${editingItem.id}` 
                : '/api/admin/gallery';
            
            const method = editingItem ? 'PUT' : 'POST';
            
            const res = await apiFetch(url, {
                method,
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                handleCloseModal();
                fetchItems();
            } else {
                alert('Gagal menyimpan galeri');
            }
        } catch (error) {
            console.error(error);
            alert('Terjadi kesalahan jaringan');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Yakin ingin menghapus foto ini?')) {
            try {
                const res = await apiFetch(`/api/admin/gallery/${id}`, {
                    method: 'DELETE'
                });
                if (res.ok) fetchItems();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const filteredItems = items.filter(item => 
        item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in text-slate-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Manajemen Galeri</h1>
                    <p className="text-slate-500 text-sm mt-1">Kelola album foto kegiatan sekolah.</p>
                </div>
                <button 
                    onClick={() => handleOpenModal()}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors"
                >
                    <Plus className="h-5 w-5" />
                    <span>Tambah Foto</span>
                </button>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="relative w-full sm:max-w-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Cari foto..."
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Grid */}
            {isLoading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredItems.map(item => (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
                            <div className="aspect-video w-full bg-slate-100 relative">
                                {item.image_url ? (
                                    <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                                        <ImageIcon className="h-8 w-8" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="flex gap-2">
                                        <button onClick={() => handleOpenModal(item)} className="bg-white text-slate-900 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-100">Edit</button>
                                        <button onClick={() => handleDelete(item.id)} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-700">Hapus</button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800 mb-2">
                                    {item.category}
                                </span>
                                <h3 className="font-semibold text-slate-900 truncate">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-slate-200 text-slate-500">
                    Belum ada foto dalam galeri.
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
                        <div className="fixed inset-0 transition-opacity" onClick={handleCloseModal}>
                            <div className="absolute inset-0 bg-slate-900 opacity-50"></div>
                        </div>

                        <div className="inline-block w-full max-w-md px-6 py-6 overflow-hidden text-left align-bottom transition-all transform bg-white rounded-2xl shadow-xl space-y-6 sm:my-8 sm:align-middle">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                <h3 className="text-xl font-bold text-slate-900">
                                    {editingItem ? 'Edit Foto' : 'Tambah Foto'}
                                </h3>
                                <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600">
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Judul Foto</label>
                                    <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                                        <option value="Akademik">Akademik</option>
                                        <option value="Kesiswaan">Kesiswaan</option>
                                        <option value="Fasilitas">Fasilitas</option>
                                        <option value="Event">Event</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">URL Gambar</label>
                                    <input type="url" name="image_url" value={formData.image_url} onChange={handleInputChange} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                                    {formData.image_url && (
                                        <div className="mt-2 aspect-video bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                                            <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Urutan Sortir (Opsional)</label>
                                    <input type="number" name="sort_order" value={formData.sort_order} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                
                                <div className="mt-6 flex justify-end space-x-3 border-t border-slate-100 pt-4">
                                    <button type="button" onClick={handleCloseModal} className="px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50">Batal</button>
                                    <button type="submit" className="px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700">Simpan</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminGaleri;
