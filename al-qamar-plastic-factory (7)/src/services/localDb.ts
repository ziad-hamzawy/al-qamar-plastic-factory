import { products as staticProducts } from '../data/products';
import { auth, rtdb, storage } from '../firebase/firebase';
import { ref, onValue, set, update, remove, get } from 'firebase/database';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { ref as sRef, uploadBytes, getDownloadURL } from 'firebase/storage';

// Normalization interfaces
export interface NormalizedProduct {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  galleryImages: string[];
  category: string;
  subCategory?: string;
  price: number;
  stock: number;
  featured: boolean;
  status: 'available' | 'out_of_stock';
  isFirestore: boolean;
  specs: {
    materialType: string;
    size: string;
    warranty: string;
    color: string;
  };
  specsEn: {
    materialType: string;
    size: string;
    warranty: string;
    color: string;
  };
}

export interface Service {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  category: string;
  featured?: boolean;
  price?: string;
}

export interface Settings {
  siteName: string;
  siteEmail: string;
  sitePhone: string;
  siteAddress: string;
  enableNotifications: boolean;
  maintenanceMode: boolean;
  language: string;
  heroVideoUrl: string;
  aboutHeaderImage: string;
  locationBannerImage: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'client';
  displayName?: string;
  photoURL?: string;
  createdAt?: string;
}

// Initial default services
const defaultServices: Service[] = [
  {
    id: 'service-2',
    name: 'تصدير دولي وشحن آمن',
    nameEn: 'Global Export & Safe Logistics',
    description: 'خطوط إنتاج المصنع تدعم التوريد والتصدير الداخلي والخارجي لجميع الدول العربية والأوروبية مع تغليف آمن وضمان التوصيل السليم.',
    descriptionEn: 'The factory production lines support domestic and international export to all Arabic and European countries with safe packaging and guaranteed delivery.',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop',
    category: 'Logistics',
    featured: true,
    price: 'تواصل للتفاصيل / Contact us'
  }
];

// Initial settings
const defaultSettings: Settings = {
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
};

// Initial admin accounts
const defaultUsers: UserProfile[] = [
  {
    id: 'user-admin-1',
    email: 'mohamed.abdullah0x@gmail.com',
    role: 'admin',
    displayName: 'Mohamed Abdullah',
    createdAt: new Date().toISOString()
  }
];

// Local state caches
let currentProducts: NormalizedProduct[] = [];
let currentServices: Service[] = [];
let currentSettings: Settings = defaultSettings;
let currentUsers: UserProfile[] = [];
let currentAuthUser: UserProfile | null = null;

// Subscription management
type CollectionType = 'products' | 'services' | 'settings' | 'users' | 'auth';
const listeners: Record<CollectionType, Set<() => void>> = {
  products: new Set(),
  services: new Set(),
  settings: new Set(),
  users: new Set(),
  auth: new Set()
};

function triggerUpdate(collection: CollectionType) {
  listeners[collection].forEach(callback => callback());
}

export function subscribeToCollection(collection: CollectionType, callback: () => void) {
  listeners[collection].add(callback);
  return () => {
    listeners[collection].delete(callback);
  };
}

// Normalize products from static definition to match the edit schema
function normalizeProduct(p: any): NormalizedProduct {
  return {
    id: p.id,
    title: typeof p.title === 'object' ? p.title.ar : (p.title || ''),
    titleEn: typeof p.title === 'object' ? p.title.en : (p.titleEn || ''),
    description: typeof p.description === 'object' ? p.description.ar : (p.description || ''),
    descriptionEn: typeof p.description === 'object' ? p.description.en : (p.descriptionEn || ''),
    image: p.image || '',
    galleryImages: p.galleryImages || [],
    category: p.category || 'residential',
    subCategory: p.subCategory || '',
    price: Number(p.price) || 0,
    stock: Number(p.stock) ?? 100,
    featured: Boolean(p.featured),
    status: p.status || 'available',
    isFirestore: true,
    specs: {
      materialType: p.specs?.materialType?.ar ?? p.specs?.materialType ?? 'بلاستيك بولي بروبلين',
      size: p.specs?.size?.ar ?? p.specs?.size ?? '2 × 3 متر',
      warranty: p.specs?.warranty?.ar ?? p.specs?.warranty ?? 'سنتين',
      color: p.specs?.color?.ar ?? p.specs?.color ?? 'بيج وذهبي'
    },
    specsEn: {
      materialType: p.specs?.materialType?.en ?? p.specsEn?.materialType ?? 'Polypropylene Plastic',
      size: p.specs?.size?.en ?? p.specsEn?.size ?? '2 x 3 meters',
      warranty: p.specs?.warranty?.en ?? p.specsEn?.warranty ?? '2 Years',
      color: p.specs?.color?.en ?? p.specsEn?.color ?? 'Beige and Gold'
    }
  };
}

// Initialize Realtime Database listeners
onValue(ref(rtdb, 'products'), (snapshot) => {
  if (snapshot.exists()) {
    const data = snapshot.val();
    const list: NormalizedProduct[] = [];
    Object.keys(data).forEach(key => {
      list.push({ ...data[key], id: key });
    });
    currentProducts = list;
  } else {
    const seed = staticProducts.map(normalizeProduct);
    currentProducts = seed;
    seed.forEach(p => {
      set(ref(rtdb, `products/${p.id}`), p);
    });
  }
  triggerUpdate('products');
}, (error) => {
  console.warn("RTDB products listener error:", error);
});

onValue(ref(rtdb, 'services'), (snapshot) => {
  if (snapshot.exists()) {
    const data = snapshot.val();
    const list: Service[] = [];
    Object.keys(data).forEach(key => {
      const isRemoved = key === 'service-1' || key === 'service-3' || 
                        data[key]?.name === 'تصنيع بلاستيك وتفصيل حصير مخصص' || 
                        data[key]?.name === 'طباعة الشعارات والأسماء على الحصير';
      if (!isRemoved) {
        list.push({ ...data[key], id: key });
      } else {
        remove(ref(rtdb, `services/${key}`)).catch(err => console.warn(err));
      }
    });
    currentServices = list;
  } else {
    currentServices = defaultServices;
    defaultServices.forEach(s => {
      set(ref(rtdb, `services/${s.id}`), s);
    });
  }
  triggerUpdate('services');
}, (error) => {
  console.warn("RTDB services listener error:", error);
});

onValue(ref(rtdb, 'settings'), (snapshot) => {
  if (snapshot.exists()) {
    currentSettings = { ...defaultSettings, ...snapshot.val() };
  } else {
    currentSettings = defaultSettings;
    set(ref(rtdb, 'settings'), defaultSettings);
  }
  triggerUpdate('settings');
}, (error) => {
  console.warn("RTDB settings listener error:", error);
});

onValue(ref(rtdb, 'users'), (snapshot) => {
  if (snapshot.exists()) {
    const data = snapshot.val();
    const list: UserProfile[] = [];
    Object.keys(data).forEach(key => {
      list.push({ ...data[key], id: key });
    });
    currentUsers = list;
  } else {
    currentUsers = defaultUsers;
    defaultUsers.forEach(u => {
      set(ref(rtdb, `users/${u.id}`), u);
    });
  }
  triggerUpdate('users');
}, (error) => {
  console.warn("RTDB users listener error:", error);
});

onAuthStateChanged(auth, async (firebaseUser) => {
  if (firebaseUser) {
    const uid = firebaseUser.uid;
    const email = firebaseUser.email || '';
    const userRef = ref(rtdb, `users/${uid}`);
    
    let userSnap;
    try {
      userSnap = await get(userRef);
    } catch (e) {
      console.warn("Error checking user node:", e);
    }

    if (userSnap && userSnap.exists()) {
      currentAuthUser = userSnap.val();
    } else {
      const role = email.toLowerCase() === 'mohamed.abdullah0x@gmail.com' ? 'admin' : 'client';
      const newUser: UserProfile = {
        id: uid,
        email: email,
        role: role,
        displayName: firebaseUser.displayName || email.split('@')[0],
        createdAt: new Date().toISOString()
      };
      set(userRef, newUser).catch(err => console.warn(err));
      currentAuthUser = newUser;
    }
  } else {
    currentAuthUser = null;
  }
  triggerUpdate('auth');
});

// Core Database Methods
export const localDb = {
  // --- Products ---
  getProducts(): NormalizedProduct[] {
    return currentProducts.length > 0 ? currentProducts : staticProducts.map(normalizeProduct);
  },

  getProductById(id: string): NormalizedProduct | null {
    return this.getProducts().find(p => p.id === id) || null;
  },

  addProduct(p: Omit<NormalizedProduct, 'id' | 'isFirestore'>): NormalizedProduct {
    const id = `prod-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newProduct: NormalizedProduct = {
      ...p,
      id,
      isFirestore: true
    };
    set(ref(rtdb, `products/${id}`), newProduct).catch(err => console.error(err));
    return newProduct;
  },

  updateProduct(id: string, updates: Partial<NormalizedProduct>): void {
    update(ref(rtdb, `products/${id}`), updates).catch(err => console.error(err));
  },

  deleteProduct(id: string): void {
    remove(ref(rtdb, `products/${id}`)).catch(err => console.error(err));
  },

  // --- Services ---
  getServices(): Service[] {
    return currentServices.length > 0 ? currentServices : defaultServices;
  },

  addService(s: Omit<Service, 'id'>): Service {
    const id = `srv-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newService: Service = { ...s, id };
    set(ref(rtdb, `services/${id}`), newService).catch(err => console.error(err));
    return newService;
  },

  updateService(id: string, updates: Partial<Service>): void {
    update(ref(rtdb, `services/${id}`), updates).catch(err => console.error(err));
  },

  deleteService(id: string): void {
    remove(ref(rtdb, `services/${id}`)).catch(err => console.error(err));
  },

  // --- Settings ---
  getSettings(): Settings {
    return currentSettings;
  },

  updateSettings(updates: Partial<Settings>): void {
    update(ref(rtdb, 'settings'), updates).catch(err => console.error(err));
  },

  // --- Users ---
  getUsers(): UserProfile[] {
    return currentUsers.length > 0 ? currentUsers : defaultUsers;
  },

  updateUserRole(id: string, role: 'admin' | 'client'): void {
    update(ref(rtdb, `users/${id}`), { role }).catch(err => console.error(err));
  },

  // --- Authentication ---
  getCurrentUser(): UserProfile | null {
    return currentAuthUser;
  },

  async login(email: string, password?: string): Promise<UserProfile> {
    const pwd = password || "123456"; // Default standard placeholder for ease
    try {
      const credential = await signInWithEmailAndPassword(auth, email, pwd);
      // Wait a moment for onAuthStateChanged hook to update profile
      const uid = credential.user.uid;
      const cached = currentUsers.find(u => u.id === uid);
      if (cached) return cached;
      return {
        id: uid,
        email: email,
        role: email.toLowerCase() === 'mohamed.abdullah0x@gmail.com' ? 'admin' : 'client'
      };
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        // Automatically attempt to register if user doesn't exist
        return this.register(email, pwd);
      }
      throw error;
    }
  },

  async register(email: string, password?: string, displayName?: string): Promise<UserProfile> {
    const pwd = password || "123456";
    const credential = await createUserWithEmailAndPassword(auth, email, pwd);
    const uid = credential.user.uid;
    const role = email.toLowerCase() === 'mohamed.abdullah0x@gmail.com' ? 'admin' : 'client';
    const newUser: UserProfile = {
      id: uid,
      email: email,
      role: role,
      displayName: displayName || email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    await set(ref(rtdb, `users/${uid}`), newUser);
    return newUser;
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  // --- File Uploader to Firebase Storage with local fallback ---
  async uploadFile(file: File): Promise<string> {
    try {
      const storagePath = `uploads/${Date.now()}_${file.name}`;
      const assetRef = sRef(storage, storagePath);
      await uploadBytes(assetRef, file);
      const url = await getDownloadURL(assetRef);
      return url;
    } catch (e) {
      console.warn("Storage upload failed, falling back to base64 encoding", e);
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            resolve(reader.result);
          } else {
            reject(new Error('Failed to convert file to base64'));
          }
        };
        reader.onerror = () => reject(new Error('FileReader error'));
        reader.readAsDataURL(file);
      });
    }
  }
};
