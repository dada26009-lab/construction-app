import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, limit, serverTimestamp, increment, writeBatch
} from 'firebase/firestore';
import { db } from './firebase';

// ─── БҮТЭЭГДЭХҮҮН ───────────────────────────────────────────
export const getProducts = async (category = null) => {
  let q = category
    ? query(collection(db, 'products'), where('category', '==', category), where('active', '==', true))
    : query(collection(db, 'products'), where('active', '==', true));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getProduct = async (id) => {
  const snap = await getDoc(doc(db, 'products', id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const addProduct = async (data) => {
  return await addDoc(collection(db, 'products'), {
    ...data, active: true, createdAt: serverTimestamp(), stock: data.stock || 0
  });
};

export const updateProduct = async (id, data) => {
  await updateDoc(doc(db, 'products', id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteProduct = async (id) => {
  await updateDoc(doc(db, 'products', id), { active: false });
};

// ─── ЗАХИАЛГА ───────────────────────────────────────────────
export const createOrder = async (orderData) => {
  const batch = writeBatch(db);
  const orderRef = doc(collection(db, 'orders'));

  batch.set(orderRef, {
    ...orderData,
    status: 'pending',
    createdAt: serverTimestamp(),
    trackingHistory: [{ status: 'pending', time: new Date().toISOString(), note: 'Захиалга хүлээн авлаа' }]
  });

  // Stock хасах
  for (const item of orderData.items) {
    const productRef = doc(db, 'products', item.productId);
    batch.update(productRef, { stock: increment(-item.quantity) });
  }

  await batch.commit();
  return orderRef.id;
};

export const getOrders = async (userId = null) => {
  let q = userId
    ? query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc'))
    : query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const updateOrderStatus = async (id, status, note = '') => {
  const orderRef = doc(db, 'orders', id);
  const orderSnap = await getDoc(orderRef);
  const current = orderSnap.data();
  const history = current.trackingHistory || [];

  await updateDoc(orderRef, {
    status,
    updatedAt: serverTimestamp(),
    trackingHistory: [...history, { status, time: new Date().toISOString(), note }]
  });
};

// ─── ҮНИЙН САНАЛ ────────────────────────────────────────────
export const createQuoteRequest = async (data) => {
  return await addDoc(collection(db, 'quotes'), {
    ...data, status: 'new', createdAt: serverTimestamp()
  });
};

export const getQuotes = async () => {
  const q = query(collection(db, 'quotes'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ─── АНГИЛАЛ ────────────────────────────────────────────────
export const getCategories = async () => {
  const snap = await getDocs(collection(db, 'categories'));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ─── СТАТИСТИК ──────────────────────────────────────────────
export const getDashboardStats = async () => {
  const [ordersSnap, productsSnap, quotesSnap] = await Promise.all([
    getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(100))),
    getDocs(query(collection(db, 'products'), where('active', '==', true))),
    getDocs(query(collection(db, 'quotes'), where('status', '==', 'new')))
  ]);

  const orders = ordersSnap.docs.map(d => d.data());
  const totalRevenue = orders.filter(o => o.status === 'delivered').reduce((s, o) => s + (o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  return {
    totalOrders: orders.length,
    totalRevenue,
    pendingOrders,
    totalProducts: productsSnap.size,
    newQuotes: quotesSnap.size
  };
};
