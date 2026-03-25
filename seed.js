// Firebase-д анхны мэдээлэл оруулах скрипт
// Ажиллуулах: node seed.js (firebase-admin суулгасны дараа)

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json'); // Firebase Console-оос татах

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();

async function seed() {
  // Ангилалууд
  const categories = [
    { id: 'cement',  name: 'Цемент & Бетон',     icon: 'foundation' },
    { id: 'metal',   name: 'Төмөр & Металл',      icon: 'construction' },
    { id: 'wood',    name: 'Мод & Хавтан',         icon: 'roofing' },
    { id: 'paint',   name: 'Будаг & Химийн бодис', icon: 'palette' },
    { id: 'brick',   name: 'Тоосго & Чулуу',       icon: 'layers' },
    { id: 'other',   name: 'Бусад',                icon: 'more' },
  ];

  for (const cat of categories) {
    await db.collection('categories').doc(cat.id).set(cat);
    console.log(`✅ Ангилал: ${cat.name}`);
  }

  // Жишээ бүтээгдэхүүнүүд
  const products = [
    { name: 'Монгол цемент М400', category: 'cement', price: 18500, unit: 'уут', stock: 500, brand: 'МонЦемент', description: '50кг уут. Барилга, суурь, шалны ажилд тохиромжтой.', active: true },
    { name: 'Арматур Ø12мм', category: 'metal', price: 4200, unit: 'м', stock: 2000, brand: 'МоноМет', description: '12мм диаметртэй ган арматур. Бетон бэхжүүлэлтэнд.', active: true },
    { name: 'Хавтанцар 60×60', category: 'wood', price: 12000, unit: 'м²', stock: 300, brand: 'ВудПро', description: 'Хиймэл хавтанцар. Гал тэсвэртэй, чийгэнд тэсвэртэй.', active: true },
    { name: 'Тоосго стандарт', category: 'brick', price: 850, unit: 'ш', stock: 10000, brand: 'БриктМон', description: '250×120×65мм. Стандарт улаан тоосго.', active: true },
    { name: 'Будаг цагаан 20л', category: 'paint', price: 85000, unit: 'хайрцаг', stock: 50, brand: 'ДюфаMN', description: 'Дотор засалын цагаан будаг. Усан суурьтай.', active: true },
    { name: 'ХДФ хавтан 2.44×1.22м', category: 'wood', price: 45000, unit: 'ш', stock: 80, brand: 'ВудПро', description: '18мм зузаан. Тавилга, дотор засалд тохиромжтой.', active: true },
  ];

  for (const p of products) {
    await db.collection('products').add({ ...p, createdAt: admin.firestore.FieldValue.serverTimestamp() });
    console.log(`✅ Бүтээгдэхүүн: ${p.name}`);
  }

  console.log('\n🎉 Seed дууслаа!');
  process.exit(0);
}

seed().catch(console.error);
