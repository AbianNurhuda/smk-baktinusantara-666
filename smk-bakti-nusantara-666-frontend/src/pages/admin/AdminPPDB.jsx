import React, { useState, useEffect } from 'react';
import { apiFetch } from '../../utils/api';
import { Search, CheckCircle, XCircle, Clock, X } from 'lucide-react';

const AdminPPDB = () => {
    const [registrations, setRegistrations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReg, setSelectedReg] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // Status update form data
    const [formData, setFormData] = useState({
        status: 'pending',
        notes: ''
    });

    const fetchRegistrations = async () => {
        setIsLoading(true);
        try {
            let url = `/api/admin/ppdb`;
            if (filterStatus) {
                url += `?status=${filterStatus}`;
            }
            
            const res = await apiFetch(url);
            const data = await res.json();
            setRegistrations(data.data || []);
        } catch (error) {
            console.error("Failed to fetch PPDB registrations", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRegistrations();
    }, [filterStatus]);

    const handleOpenModal = (reg) => {
        setSelectedReg(reg);
        setFormData({
            status: reg.status || 'pending',
            notes: reg.notes || ''
        });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedReg(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await apiFetch(`/api/admin/ppdb/${selectedReg.id}`, {
                method: 'PUT',
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                handleCloseModal();
                fetchRegistrations();
            } else {
                alert('Gagal memperbarui status');
            }
        } catch (error) {
            console.error(error);
            alert('Terjadi kesalahan jaringan');
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredRegs = registrations.filter(reg => 
        reg.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.program_keahlian?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusIcon = (status) => {
        switch(status) {
            case 'verified': return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'rejected': return <XCircle className="h-5 w-5 text-red-500" />;
            case 'pending':
            default: return <Clock className="h-5 w-5 text-yellow-500" />;
        }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'verified': 
                return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Diterima / Terverifikasi</span>;
            case 'rejected': 
                return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Ditolak</span>;
            case 'pending':
            default: 
                return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Menunggu Review</span>;
        }
    };

    return (
        <div className="space-y-6 animate-fade-in text-slate-800">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Manajemen PPDB</h1>
                <p className="text-slate-500 text-sm mt-1">Kelola data pendaftaran calon peserta didik baru.</p>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:max-w-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Cari nama, email, atau jurusan..."
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                
                <div className="w-full sm:w-auto">
                    <select 
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="block w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-slate-50"
                    >
                        <option value="">Semua Status</option>
                        <option value="pending">Menunggu Review</option>
                        <option value="verified">Terverifikasi</option>
                        <option value="rejected">Ditolak</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Calon Siswa</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Jurusan</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Asal Sekolah</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center">
                                        <div className="flex justify-center items-center">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredRegs.length > 0 ? (
                                filteredRegs.map((reg) => (
                                    <tr key={reg.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="ml-4 pl-0">
                                                    <div className="text-sm font-medium text-slate-900">{reg.full_name}</div>
                                                    <div className="text-sm text-slate-500">{reg.phone}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-slate-900">{reg.program_keahlian}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {reg.school_origin}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-2">
                                                {getStatusIcon(reg.status)}
                                                {getStatusBadge(reg.status)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button 
                                                onClick={() => handleOpenModal(reg)} 
                                                className="text-blue-600 hover:text-blue-900"
                                            >
                                                Tinjau & Ubah Status
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-slate-500">
                                        Tidak ada data pendaftaran yang ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Detail & Update Status */}
            {isModalOpen && selectedReg && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
                        <div className="fixed inset-0 transition-opacity" onClick={handleCloseModal}>
                            <div className="absolute inset-0 bg-slate-900 opacity-50"></div>
                        </div>

                        <div className="inline-block w-full max-w-2xl px-6 py-6 overflow-hidden text-left align-bottom transition-all transform bg-white rounded-2xl shadow-xl space-y-6 sm:my-8 sm:align-middle">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                <h3 className="text-xl font-bold text-slate-900">
                                    Detail Pendaftar: {selectedReg.full_name}
                                </h3>
                                <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600">
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-6">
                                <div>
                                    <span className="block text-slate-500 mb-1">Email</span>
                                    <span className="font-medium">{selectedReg.email}</span>
                                </div>
                                <div>
                                    <span className="block text-slate-500 mb-1">Nomor Telepon</span>
                                    <span className="font-medium">{selectedReg.phone}</span>
                                </div>
                                <div>
                                    <span className="block text-slate-500 mb-1">Jurusan</span>
                                    <span className="font-medium">{selectedReg.program_keahlian}</span>
                                </div>
                                <div>
                                    <span className="block text-slate-500 mb-1">Asal Sekolah</span>
                                    <span className="font-medium">{selectedReg.school_origin} (Lulus: {selectedReg.graduation_year})</span>
                                </div>
                                <div className="md:col-span-2">
                                    <span className="block text-slate-500 mb-1">Alamat Lengkap</span>
                                    <span className="font-medium">{selectedReg.address}</span>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4 border-t border-slate-100 pt-6">
                                <h4 className="font-semibold text-slate-800">Ubah Status Pendaftaran</h4>
                                
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                                        <select 
                                            name="status" 
                                            value={formData.status} 
                                            onChange={handleInputChange} 
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                        >
                                            <option value="pending">Menunggu Review</option>
                                            <option value="verified">Verified (Diterima)</option>
                                            <option value="rejected">Rejected (Ditolak)</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Catatan Tambahan (Khusus Internal/Siswa)</label>
                                        <textarea 
                                            name="notes" 
                                            value={formData.notes} 
                                            onChange={handleInputChange} 
                                            rows="3" 
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="Misal: Harap lengkapi berkas ijazah."
                                        ></textarea>
                                    </div>
                                </div>
                                
                                <div className="mt-6 flex justify-end space-x-3">
                                    <button 
                                        type="button" 
                                        onClick={handleCloseModal} 
                                        className="px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50"
                                    >
                                        Batal
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting}
                                        className={`px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                                    >
                                        {isSubmitting ? 'Menyimpan...' : 'Simpan Status'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPPDB;
