import React, { useState, useEffect } from 'react';
import { localDb, subscribeToCollection, NormalizedProduct as Product } from '../services/localDb';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit2, Trash2, X, Save, Image as ImageIcon, Search, Filter, Package, DollarSign, Tag, Upload, Loader2 } from 'lucide-react';

const categoryLabels: Record<string, { ar: string; en: string }> = {
  mosque: { ar: 'حصيرة مساجد', en: 'Mosque Mats' },
  residential: { ar: 'حصيرة منازل', en: 'Home Mats' },
  trips: { ar: 'حصيرة رحلات', en: 'Trip Mats' },
};

export default function StoreManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploading, setUploading] = useState<string | null>(null); // 'main' or index of gallery

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    titleEn: '',
    description: '',
    descriptionEn: '',
    image: '',
    galleryImages: [] as string[],
    category: 'residential',
    price: 0,
    stock: 0,
    featured: false,
    status: 'available' as const,
    specs: {
      woodType: 'بلاستيك بولي بروبلين',
      size: '2 × 3 متر',
      warranty: 'سنتين',
      color: 'بيج وذهبي'
    },
    specsEn: {
      woodType: 'Polypropylene Plastic',
      size: '2 x 3 meters',
      warranty: '2 Years',
      color: 'Beige and Gold'
    }
  });

  useEffect(() => {
    const fetchProducts = () => {
      setProducts(localDb.getProducts());
    };

    fetchProducts();

    const unsubscribe = subscribeToCollection('products', fetchProducts);
    return () => unsubscribe();
  }, []);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        titleEn: product.titleEn,
        description: product.description,
        descriptionEn: product.descriptionEn,
        image: product.image,
        galleryImages: product.galleryImages || [],
        category: product.category,
        price: product.price,
        stock: product.stock,
        featured: product.featured || false,
        status: product.status,
        specs: product.specs || {
          woodType: 'بلاستيك بولي بروبلين',
          size: '2 × 3 متر',
          warranty: 'سنتين',
          color: 'بيج وذهبي'
        },
        specsEn: product.specsEn || {
          woodType: 'Polypropylene Plastic',
          size: '2 x 3 meters',
          warranty: '2 Years',
          color: 'Beige and Gold'
        }
      });
    } else {
      setEditingProduct(null);
      setFormData({
        title: '',
        titleEn: '',
        description: '',
        descriptionEn: '',
        image: '',
        galleryImages: [],
        category: 'residential',
        price: 0,
        stock: 0,
        featured: false,
        status: 'available',
        specs: {
          woodType: 'بلاستيك بولي بروبلين',
          size: '2 × 3 متر',
          warranty: 'سنتين',
          color: 'بيج وذهبي'
        },
        specsEn: {
          woodType: 'Polypropylene Plastic',
          size: '2 x 3 meters',
          warranty: '2 Years',
          color: 'Beige and Gold'
        }
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingProduct) {
        localDb.updateProduct(editingProduct.id, formData);
      } else {
        localDb.addProduct(formData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        localDb.deleteProduct(id);
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleAddGalleryImage = () => {
    setFormData({ ...formData, galleryImages: [...formData.galleryImages, ''] });
  };

  const handleUpdateGalleryImage = (index: number, value: string) => {
    const newGallery = [...formData.galleryImages];
    newGallery[index] = value;
    setFormData({ ...formData, galleryImages: newGallery });
  };

  const handleRemoveGalleryImage = (index: number) => {
    const newGallery = formData.galleryImages.filter((_, i) => i !== index);
    setFormData({ ...formData, galleryImages: newGallery });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'main' | number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(type === 'main' ? 'main' : type.toString());
      const url = await localDb.uploadFile(file);

      if (type === 'main') {
        setFormData({ ...formData, image: url });
      } else {
        const newGallery = [...formData.galleryImages];
        newGallery[type] = url;
        setFormData({ ...formData, galleryImages: newGallery });
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(null);
    }
  };

  const filteredProducts = products.filter(p => 
    p.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2 tracking-tight">Manage Store</h1>
          <p className="text-gray-500">Inventory control and product management.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#d97706] text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-[#b45309] transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2 active:scale-95"
        >
          <Plus size={20} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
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

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Product</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Category</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Stock</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.tr
                    layout
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-100 shrink-0">
                          <img src={product.image} alt={product.titleEn} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#1a1a1a]">{product.titleEn}</p>
                          <p className="text-xs text-gray-400 mt-0.5 font-arabic">{product.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-orange-50 text-[#d97706] border border-orange-100 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {categoryLabels[product.category]?.en || product.category}
                      </span>
                    </td>
                    <td className="px-8 py-5 font-bold text-[#1a1a1a]">
                      {product.price} SAR
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <Package size={14} className="text-gray-400" />
                        <span className="font-bold text-gray-600">{product.stock}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        product.status === 'available' 
                          ? 'bg-green-50 text-green-600' 
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {product.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(product)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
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
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Update your store inventory with new wooden masterpieces.</p>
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
                    <label className="text-sm font-bold text-gray-700">Product Name (English)</label>
                    <input
                      required
                      value={formData.titleEn}
                      onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      placeholder="e.g. Oak Dining Table"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Product Name (Arabic)</label>
                    <input
                      required
                      dir="rtl"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      placeholder="طاولة طعام من البلوط"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Price (SAR)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="number"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Stock Quantity</label>
                    <div className="relative">
                      <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="number"
                        required
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Category</label>
                    <div className="relative">
                      <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      >
                        <option value="mosque">حصيرة مساجد / Mosque Mats</option>
                        <option value="residential">حصيرة منازل / Home Mats</option>
                        <option value="trips">حصيرة رحلات / Trip Mats</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-2">
                      <label className="text-sm font-bold text-gray-700">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      >
                        <option value="available">Available</option>
                        <option value="out_of_stock">Out of Stock</option>
                      </select>
                    </div>
                    <div className="flex-1 space-y-2">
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
                        {formData.featured ? 'Featured Item' : 'Regular Item'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-700 block">Product Gallery Images</label>
                  <div className="space-y-3">
                    {formData.galleryImages.map((img, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex gap-2">
                          <input
                            value={img}
                            onChange={(e) => handleUpdateGalleryImage(index, e.target.value)}
                            className="flex-grow px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                            placeholder="Secondary image URL..."
                          />
                          <div className="relative">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, index)}
                              className="absolute inset-0 opacity-0 cursor-pointer"
                              disabled={uploading !== null}
                            />
                            <button
                              type="button"
                              className={`p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors ${uploading === index.toString() ? 'animate-pulse' : ''}`}
                            >
                              {uploading === index.toString() ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryImage(index)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        {img && (
                          <div className="h-20 w-20 rounded-lg overflow-hidden border border-gray-100">
                            <img src={img} alt="Gallery preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleAddGalleryImage}
                    className="flex items-center gap-2 text-sm font-bold text-[#d97706] hover:text-[#b45309] transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add Another Gallery Image</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Description (English)</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.descriptionEn}
                    onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all resize-none"
                    placeholder="Describe the product..."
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
                    placeholder="صف المنتج..."
                  />
                </div>

                {/* Specifications Section */}
                <div className="pt-6 border-t border-gray-100">
                  <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Material Type */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Material Type (EN)</label>
                      <input
                        value={formData.specsEn.materialType}
                        onChange={(e) => setFormData({ ...formData, specsEn: { ...formData.specsEn, materialType: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Material Type (AR)</label>
                      <input
                        dir="rtl"
                        value={formData.specs.materialType}
                        onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, materialType: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      />
                    </div>
                    {/* Size */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Size (EN)</label>
                      <input
                        value={formData.specsEn.size}
                        onChange={(e) => setFormData({ ...formData, specsEn: { ...formData.specsEn, size: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Size (AR)</label>
                      <input
                        dir="rtl"
                        value={formData.specs.size}
                        onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, size: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      />
                    </div>
                    {/* Warranty */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Warranty (EN)</label>
                      <input
                        value={formData.specsEn.warranty}
                        onChange={(e) => setFormData({ ...formData, specsEn: { ...formData.specsEn, warranty: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Warranty (AR)</label>
                      <input
                        dir="rtl"
                        value={formData.specs.warranty}
                        onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, warranty: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      />
                    </div>
                    {/* Color */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Color (EN)</label>
                      <input
                        value={formData.specsEn.color}
                        onChange={(e) => setFormData({ ...formData, specsEn: { ...formData.specsEn, color: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Color (AR)</label>
                      <input
                        dir="rtl"
                        value={formData.specs.color}
                        onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, color: e.target.value } })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all font-arabic"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Main Product Image</label>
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
                        onChange={(e) => handleFileUpload(e, 'main')}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        disabled={uploading !== null}
                      />
                      <button
                        type="button"
                        className={`h-full px-4 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 ${uploading === 'main' ? 'animate-pulse' : ''}`}
                      >
                        {uploading === 'main' ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                        <span className="hidden sm:inline">Upload</span>
                      </button>
                    </div>
                  </div>
                  {formData.image && (
                    <div className="mt-4 h-48 w-full rounded-2xl overflow-hidden border border-gray-100 relative group">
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
                    <span>{loading ? 'Saving...' : 'Save Product'}</span>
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
