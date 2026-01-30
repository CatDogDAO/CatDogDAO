
import { initializeApp, getApp, getApps } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  setDoc, 
  getDoc,
  onSnapshot 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

const isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY" && !firebaseConfig.apiKey.startsWith("YOUR_");

let firestore: any = null;

if (isFirebaseConfigured) {
  try {
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    firestore = getFirestore(app);
  } catch (err) {
    console.error("Firebase initialization failed:", err);
  }
}

export interface VideoData {
  id?: string;
  url: string;
  title: string;
  category: string;
  author: string;
  createdAt: number;
}

export interface ThreadData {
  id?: string;
  title: string;
  content: string;
  category: '跑單攻略' | '技術交流' | 'DAO 提案' | '生活閒談';
  author: string;
  authorRole: string;
  replies: number;
  views: number;
  createdAt: number;
}

export interface TrafficTask {
  id: string;
  type: 'subscribe' | 'like' | 'watch' | 'full';
  platform: 'youtube' | 'ig' | 'threads' | 'tiktok';
  title: string;
  targetUrl: string;
  reward: number;
  totalQuantity: number;
  remainingQuantity: number;
  qualityWeight: number; 
  author: string;
  createdAt: number;
}

export interface MemberProfile {
  id?: string;
  nickname: string;
  region: string;
  platform: 'UberEats' | 'foodpanda' | 'Lalamove' | '其他';
  talent: string;
  webLink: string;
  lineId: string;
  dream: string;
  createdAt: number;
}

export interface MerchantProfile {
  id?: string;
  storeName: string;
  region: string;
  cuisineType: string;
  businessId: string;
  webLink: string;
  lineId: string;
  vision: string;
  createdAt: number;
}

export interface CustomerProfile {
  id?: string;
  nickname: string;
  email: string;
  interests: string[];
  referralCode?: string;
  createdAt: number;
}

const DEFAULT_MEMBERS: MemberProfile[] = [
  {
    id: 'm1',
    nickname: '阿星 CyberStar',
    region: '台北市',
    platform: 'UberEats',
    talent: '擅長影像剪輯、無人機攝影',
    webLink: 'https://youtube.com/@cyberstar',
    lineId: 'star_99',
    dream: '希望能透過 DAO 連結更多創作者，建立外送員專屬頻道。',
    createdAt: Date.now() - 2000000
  }
];

const DEFAULT_MERCHANTS: MerchantProfile[] = [
  {
    id: 'mer-1',
    storeName: '賽博拉麵 2077',
    region: '新北市',
    cuisineType: '日式料理',
    businessId: '88887777',
    webLink: 'https://cyber-ramen.com',
    lineId: 'cyber_ramen',
    vision: '希望透過 DAO 優化外送流程，提升餐飲自動化比例。',
    createdAt: Date.now() - 5000000
  }
];

const DEFAULT_TRAFFIC_TASKS: TrafficTask[] = [
  { id: 't1', type: 'full', platform: 'youtube', title: '【新影片】深夜送餐感人故事 - 求觀看+按讚', targetUrl: 'https://youtube.com', reward: 50, totalQuantity: 100, remainingQuantity: 45, qualityWeight: 1.5, author: 'CyberRunner_A', createdAt: Date.now() },
];

const DEFAULT_BOOK_CONTENTS: Record<string, string> = {
  'book1': '<h1>我因你們的放棄而成功</h1><p>這是第一本書的專屬內容...</p>',
  'book2': '<h1>因為我們沒有錢所以我們會成功</h1><p>這是第二本書的專屬內容...</p>',
  'book3': '<h1>阿貓阿狗 DAO (CatDogDAO) 全方位戰略發展報告書</h1><p>報告內容...</p>'
};

const DEFAULT_THREADS: ThreadData[] = [
  {
    id: 'thread-1',
    title: '【攻略】雨天跑單極速賺點心得分享',
    content: '...',
    category: '跑單攻略',
    author: 'Speedy_Cat',
    authorRole: 'Runner Node',
    replies: 15,
    views: 240,
    createdAt: Date.now() - 86400000
  }
];

class LocalStorageMock {
  private V_KEY = 'cdd_videos';
  private C_KEY = 'cdd_config';
  private B_PREFIX = 'cdd_book_config_';
  private T_KEY = 'cdd_threads';
  private TR_KEY = 'cdd_traffic_tasks';
  private P_KEY = 'cdd_user_points';
  private M_KEY = 'cdd_members';
  private MER_KEY = 'cdd_merchants';
  private CUS_KEY = 'cdd_customers';

  async getVideos(): Promise<VideoData[]> {
    const data = localStorage.getItem(this.V_KEY);
    return data ? JSON.parse(data).sort((a: any, b: any) => b.createdAt - a.createdAt) : [];
  }

  async addVideo(video: Omit<VideoData, 'id'>) {
    const list = await this.getVideos();
    const item = { ...video, id: 'local-' + Date.now() };
    list.push(item);
    localStorage.setItem(this.V_KEY, JSON.stringify(list));
    return item;
  }

  async deleteVideo(id: string) {
    const list = await this.getVideos();
    localStorage.setItem(this.V_KEY, JSON.stringify(list.filter(v => v.id !== id)));
  }

  async getHeroConfig() {
    const data = localStorage.getItem(this.C_KEY);
    return data ? JSON.parse(data) : { heroMessage: 'Web3 創作者生態系 (Demo Mode)' };
  }

  subscribeToHeroConfig(callback: (config: any) => void) {
    const interval = setInterval(async () => {
      const c = await this.getHeroConfig();
      callback(c);
    }, 2000);
    return () => clearInterval(interval);
  }

  async updateHeroConfig(message: string) {
    localStorage.setItem(this.C_KEY, JSON.stringify({ heroMessage: message, updatedAt: Date.now() }));
  }

  async getBookConfig(bookId: string = 'book1') {
    const data = localStorage.getItem(this.B_PREFIX + bookId);
    return data ? JSON.parse(data) : { content: DEFAULT_BOOK_CONTENTS[bookId] || '' };
  }

  async updateBookConfig(bookId: string, content: string) {
    localStorage.setItem(this.B_PREFIX + bookId, JSON.stringify({ content: content, updatedAt: Date.now() }));
  }

  async getThreads(): Promise<ThreadData[]> {
    const data = localStorage.getItem(this.T_KEY);
    return data ? JSON.parse(data) : DEFAULT_THREADS;
  }

  async addThread(thread: Omit<ThreadData, 'id'>) {
    const list = await this.getThreads();
    const item = { ...thread, id: 'thread-' + Date.now() };
    list.unshift(item);
    localStorage.setItem(this.T_KEY, JSON.stringify(list));
    return item;
  }

  async getTrafficTasks(): Promise<TrafficTask[]> {
    const data = localStorage.getItem(this.TR_KEY);
    return data ? JSON.parse(data) : DEFAULT_TRAFFIC_TASKS;
  }

  async addTrafficTask(task: Omit<TrafficTask, 'id'>) {
    const list = await this.getTrafficTasks();
    const item = { ...task, id: 'task-' + Date.now() };
    list.unshift(item);
    localStorage.setItem(this.TR_KEY, JSON.stringify(list));
    return item;
  }

  async getUserPoints(): Promise<number> {
    const p = localStorage.getItem(this.P_KEY);
    return p ? parseInt(p) : 1000;
  }

  async updateUserPoints(amount: number) {
    const current = await this.getUserPoints();
    localStorage.setItem(this.P_KEY, (current + amount).toString());
  }

  async getMembers(): Promise<MemberProfile[]> {
    const data = localStorage.getItem(this.M_KEY);
    return data ? JSON.parse(data) : DEFAULT_MEMBERS;
  }

  async addMember(profile: Omit<MemberProfile, 'id'>) {
    const list = await this.getMembers();
    const item = { ...profile, id: 'member-' + Date.now() };
    list.unshift(item);
    localStorage.setItem(this.M_KEY, JSON.stringify(list));
    return item;
  }

  async getMerchants(): Promise<MerchantProfile[]> {
    const data = localStorage.getItem(this.MER_KEY);
    return data ? JSON.parse(data) : DEFAULT_MERCHANTS;
  }

  async addMerchant(profile: Omit<MerchantProfile, 'id'>) {
    const list = await this.getMerchants();
    const item = { ...profile, id: 'merchant-' + Date.now() };
    list.unshift(item);
    localStorage.setItem(this.MER_KEY, JSON.stringify(list));
    return item;
  }

  async addCustomer(profile: Omit<CustomerProfile, 'id'>) {
    const list = JSON.parse(localStorage.getItem(this.CUS_KEY) || "[]");
    const item = { ...profile, id: 'customer-' + Date.now() };
    list.unshift(item);
    localStorage.setItem(this.CUS_KEY, JSON.stringify(list));
    return item;
  }
}

const mockDb = new LocalStorageMock();

class FirestoreService {
  async getVideos() { return mockDb.getVideos(); }
  async addVideo(v: any) { return mockDb.addVideo(v); }
  async deleteVideo(id: string) { return mockDb.deleteVideo(id); }
  async getHeroConfig() { return mockDb.getHeroConfig(); }
  subscribeToHeroConfig(cb: any) { return mockDb.subscribeToHeroConfig(cb); }
  async updateHeroConfig(m: string) { return mockDb.updateHeroConfig(m); }
  async getBookConfig(id: string) { return mockDb.getBookConfig(id); }
  async updateBookConfig(id: string, c: string) { return mockDb.updateBookConfig(id, c); }
  async getThreads() { return mockDb.getThreads(); }
  async addThread(t: any) { return mockDb.addThread(t); }
  async getTrafficTasks() { return mockDb.getTrafficTasks(); }
  async addTrafficTask(t: any) { return mockDb.addTrafficTask(t); }
  async getUserPoints() { return mockDb.getUserPoints(); }
  async updateUserPoints(a: number) { return mockDb.updateUserPoints(a); }
  async getMembers() { return mockDb.getMembers(); }
  async addMember(p: any) { return mockDb.addMember(p); }
  async getMerchants() { return mockDb.getMerchants(); }
  async addMerchant(p: any) { return mockDb.addMerchant(p); }
  async addCustomer(p: any) { return mockDb.addCustomer(p); }
}

export const db = new FirestoreService();
