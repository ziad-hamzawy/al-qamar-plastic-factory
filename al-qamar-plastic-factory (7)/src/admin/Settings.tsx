import React, { useState, useEffect } from 'react';
import { localDb } from '../services/localDb';
import { motion } from 'motion/react';
import { Save, Bell, Shield, Globe, Palette, Clock, Mail, Phone, MapPin, Video, Image as ImageIcon, Upload, Loader2, Trash2 } from 'lucide-react';

export default function Settings() {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    siteName: 'ALQamar Factory',
    siteEmail: 'info@alqamar-factory.com',
    sitePhone: '01050001968',
    siteAddress: '12 Al Suwaidi St, Shubra Al-Khaimah, First, Qalyubia, Egypt',
    enableNotifications: true,
    maintenanceMode: false,
    language: 'ar',
    heroVideoUrl: '',
    aboutHeaderImage: '',
    locationBannerImage: ''
  });

  useEffect(() => {
    const fetchSettings = () => {
      setFormData(localDb.getSettings());
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      localDb.updateSettings(formData);
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(field);
      const url = await localDb.uploadFile(file);
      setFormData({ ...formData, [field]: url });
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload. Please try again.');
    } finally {
      setUploading(null);
    }
  };

  const sections = [
    { name: 'General', icon: Globe, color: 'text-blue-600 bg-blue-50' },
    { name: 'Appearance', icon: Palette, color: 'text-purple-600 bg-purple-50' },
    { name: 'Notifications', icon: Bell, color: 'text-orange-600 bg-orange-50' },
    { name: 'Security', icon: Shield, color: 'text-green-600 bg-green-50' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2 tracking-tight">System Settings</h1>
        <p className="text-gray-500">Configure your dashboard and application preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.name}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${
                  section.name === 'General' 
                    ? 'bg-white text-[#1a1a1a] shadow-sm border border-gray-100' 
                    : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${section.color}`}>
                  <Icon size={20} />
                </div>
                {section.name}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-3">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="p-8 border-b border-gray-50 bg-gray-50/30">
              <h3 className="text-xl font-bold text-[#1a1a1a]">General Configuration</h3>
              <p className="text-sm text-gray-500 mt-1">Basic information about your business and platform.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Existing fields ... */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Globe size={16} className="text-gray-400" />
                    Site Name
                  </label>
                  <input
                    value={formData.siteName}
                    onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Mail size={16} className="text-gray-400" />
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={formData.siteEmail}
                    onChange={(e) => setFormData({ ...formData, siteEmail: e.target.value })}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Phone size={16} className="text-gray-400" />
                    Contact Phone
                  </label>
                  <input
                    value={formData.sitePhone}
                    onChange={(e) => setFormData({ ...formData, sitePhone: e.target.value })}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    Business Address
                  </label>
                  <input
                    value={formData.siteAddress}
                    onChange={(e) => setFormData({ ...formData, siteAddress: e.target.value })}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d97706] transition-all"
                  />
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 space-y-8">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Hero & Brand Assets</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Hero Video */}
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Video size={16} className="text-gray-400" />
                      Hero Background Video
                    </label>
                    <div className="flex gap-2">
                      <input
                        value={formData.heroVideoUrl}
                        onChange={(e) => setFormData({ ...formData, heroVideoUrl: e.target.value })}
                        className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                        placeholder="Video URL or upload..."
                      />
                      <div className="relative">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => handleFileUpload(e, 'heroVideoUrl')}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <button type="button" className="p-3 bg-gray-100 rounded-xl text-gray-600">
                          {uploading === 'heroVideoUrl' ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* About Header */}
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <ImageIcon size={16} className="text-gray-400" />
                      About Page Header Image
                    </label>
                    <div className="flex gap-2">
                      <input
                        value={formData.aboutHeaderImage}
                        onChange={(e) => setFormData({ ...formData, aboutHeaderImage: e.target.value })}
                        className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                        placeholder="Image URL or upload..."
                      />
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'aboutHeaderImage')}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <button type="button" className="p-3 bg-gray-100 rounded-xl text-gray-600">
                          {uploading === 'aboutHeaderImage' ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Location Banner */}
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <ImageIcon size={16} className="text-gray-400" />
                      Location Section Banner
                    </label>
                    <div className="flex gap-2">
                      <input
                        value={formData.locationBannerImage}
                        onChange={(e) => setFormData({ ...formData, locationBannerImage: e.target.value })}
                        className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                        placeholder="Image URL or upload..."
                      />
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'locationBannerImage')}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <button type="button" className="p-3 bg-gray-100 rounded-xl text-gray-600">
                          {uploading === 'locationBannerImage' ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-[#d97706]">
                      <Bell size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1a1a]">Push Notifications</p>
                      <p className="text-xs text-gray-500">Receive alerts about new orders and messages.</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFormData({ ...formData, enableNotifications: !formData.enableNotifications })}
                    className={`w-14 h-8 rounded-full transition-all relative ${
                      formData.enableNotifications ? 'bg-[#d97706]' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      formData.enableNotifications ? 'left-7' : 'left-1'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1a1a]">Maintenance Mode</p>
                      <p className="text-xs text-gray-500">Temporarily disable the public website for updates.</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFormData({ ...formData, maintenanceMode: !formData.maintenanceMode })}
                    className={`w-14 h-8 rounded-full transition-all relative ${
                      formData.maintenanceMode ? 'bg-red-600' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      formData.maintenanceMode ? 'left-7' : 'left-1'
                    }`} />
                  </button>
                </div>
              </div>

              <div className="pt-8 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#1a1a1a] text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#d97706] transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center gap-2"
                >
                  <Save size={20} />
                  <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
