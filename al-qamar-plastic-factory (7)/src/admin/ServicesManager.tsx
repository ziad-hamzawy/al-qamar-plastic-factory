import React, { useState, useEffect } from 'react';
import { localDb, subscribeToCollection, Service } from '../services/localDb';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit2, Trash2, X, Save, Image as ImageIcon, Search, Filter, Upload, Loader2 } from 'lucide-react';

export default function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    description: '',
    descriptionEn: '',
    image: '',
    category: 'Agricultural Solutions',
    featured: false,
    price: ''
  });

  useEffect(() => {
    const fetchServices = () => {
      setServices(localDb.getServices());
    };

    fetchServices();

    const unsubscribe = subscribeToCollection('services', fetchServices);
    return () => unsubscribe();
  }, []);

  const handleOpenModal = (service?: Service) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        nameEn: service.nameEn,
        description: service.description,
        descriptionEn: service.descriptionEn,
        image: service.image,
        category: service.category,
        featured: service.featured || false,
        price: service.price || ''
      });
    } else {
      setEditingService(null);
      setFormData({
        name: '',
        nameEn: '',
        description: '',
        descriptionEn: '',
        image: '',
        category: 'Agricultural Solutions',
        featured: false,
        price: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingService) {
        localDb.updateService(editingService.id, formData);
      } else {
        localDb.addService(formData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error in service action:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        localDb.deleteService(id);
      } catch (error) {
        console.error('Error deleting service:', error);
      }
    }
  };

  const filteredServices = services.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await localDb.uploadFile(file);
      setFormData({ ...formData, image: url });
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2 tracking-tight">Manage Services</h1>
          <p className="text-gray-500">Create, edit, and organize your professional services.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#d97706] text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-[#b45309] transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2 active:scale-95"
        >
          <Plus size={20} />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#d97706] shadow-sm transition-all"
          />
        </div>
        <button className="px-6 py-3.5 bg-white border border-gray-100 rounded-2xl text-gray-500 font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
          <Filter size={18} />
          <span>Filter</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.nameEn} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-[#d97706] uppercase tracking-widest shadow-sm">
                  {service.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#1a1a1a] mb-1">{service.nameEn}</h3>
                    <p className="text-sm font-bold text-[#d97706] font-arabic">{service.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(service)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{service.descriptionEn}</p>
                {service.price && (
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Starting Price</span>
                    <span className="text-lg font-bold text-[#1a1a1a]">{service.price}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div>
                  <h2 className="text-2xl font-bold text-[#1a1a1a]">
                    {editingService ? 'Edit Service' : 'Add New Service'}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Fill in the details below to update your services.</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2.5 text-gray-400 hover:bg-white hover:text-gray-600 rounded-xl transition-all shadow-sm"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Service Name (English)</label>
                    <input
                      required
                      value={formData.nameEn}
                      onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      placeholder="e.g. Custom Kitchen Cabinets"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Service Name (Arabic)</label>
                    <input
                      required
                      dir="rtl"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      placeholder="خزائن مطبخ مخصصة"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Description (English)</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.descriptionEn}
                    onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all resize-none"
                    placeholder="Describe the service in detail..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Description (Arabic)</label>
                  <textarea
                    required
                    rows={3}
                    dir="rtl"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all resize-none font-arabic"
                    placeholder="صف الخدمة بالتفصيل..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                    >
                      <option>Agricultural Solutions</option>
                      <option>Residential Plastics</option>
                      <option>Mosque Supplies</option>
                      <option>Industrial Projects</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Featured</label>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, featured: !formData.featured })}
                      className={`w-full py-3 rounded-xl font-bold transition-all border ${
                        formData.featured 
                          ? 'bg-orange-50 border-orange-200 text-[#d97706]' 
                          : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      {formData.featured ? 'Featured Service' : 'Regular Service'}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Price (Optional)</label>
                  <input
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                    placeholder="e.g. From 1500 SAR"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Service Image</label>
                  <div className="flex gap-2">
                    <div className="relative flex-grow">
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        required
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                        placeholder="Image URL or upload..."
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <button
                        type="button"
                        className={`h-full px-4 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 ${uploading ? 'animate-pulse' : ''}`}
                      >
                        {uploading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                        <span className="hidden sm:inline">Upload</span>
                      </button>
                    </div>
                  </div>
                  {formData.image && (
                    <div className="mt-4 h-48 w-full rounded-2xl overflow-hidden border border-gray-100 group relative">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          type="button"
                          onClick={() => setFormData({ ...formData, image: '' })}
                          className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-grow py-4 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-all active:scale-95"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-[2] py-4 bg-[#1a1a1a] text-white rounded-xl font-bold hover:bg-[#d97706] transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Save size={20} />
                    <span>{loading ? 'Saving...' : 'Save Service'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
