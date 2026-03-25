# 🚀 БудМат - Суулгах Заавар

## Хийгдсэн зүйлс

### Frontend (React + Vite + TailwindCSS)
- ✅ Нүүр хуудас (hero, ангилал, онцлох бүтээгдэхүүн)
- ✅ Бүтээгдэхүүний жагсаалт (хайлт, ангилалаар шүүх)
- ✅ Бүтээгдэхүүний дэлгэрэнгүй хуудас
- ✅ Дэлгүүрийн сагс (localStorage-д хадгалах)
- ✅ Захиалга өгөх хуудас (QPay/Банк/Бэлэн)
- ✅ Захиалга хянах (tracking, хөдөлгөөний түүх)
- ✅ Үнийн санал авах форм
- ✅ Facebook Login
- ✅ Навигац (mobile-responsive)
- ✅ Footer

### Админ Панел
- ✅ Хянах самбар (статистик)
- ✅ Бүтээгдэхүүн удирдах (нэмэх/засах/устгах, зураг upload)
- ✅ Захиалга удирдах (төлөв солих, дэлгэрэнгүй харах)
- ✅ Үнийн санал удирдах

### Firebase
- ✅ Firestore аюулгүй байдлын дүрмүүд
- ✅ Storage аюулгүй байдлын дүрмүүд
- ✅ Анхны мэдээлэл оруулах скрипт

---

## АЛХАМ 1: Firebase тохируулах

### 1.1 Шинэ проект үүсгэх
1. https://console.firebase.google.com нэвтэрнэ
2. "Add project" → Нэр оруулах (жнь: budmat-mn)
3. Google Analytics-ийг идэвхжүүлж болно

### 1.2 Firestore тохируулах
1. Build → Firestore Database → "Create database"
2. **Production mode** сонгох
3. Улаанбаатар хамгийн ойр: `asia-east1` (Taiwan)
4. Rules таб → файлаас `firestore.rules` оруулах → Publish

### 1.3 Authentication тохируулах
1. Build → Authentication → "Get started"
2. Sign-in method → Facebook → Enable
3. **Facebook Developer Console** руу очих:
   - https://developers.facebook.com/apps дээр шинэ апп үүсгэх
   - Facebook Login → Settings → Valid OAuth Redirect URIs-д нэмэх:
     `https://YOUR_PROJECT.firebaseapp.com/__/auth/handler`
   - App ID болон App Secret-ийг Firebase-д оруулах

### 1.4 Storage тохируулах
1. Build → Storage → "Get started"
2. Rules таб → `storage.rules` оруулах → Publish

### 1.5 Web апп нэмэх
1. Project Settings → "Add app" → Web (</> icon)
2. Апп бүртгэх → firebaseConfig хуулах

---

## АЛХАМ 2: Frontend тохируулах

```bash
cd frontend
npm install
```

`src/utils/firebase.js` файлыг нэее:
```js
const firebaseConfig = {
  apiKey: "AIza...",           // ← ӨӨРИЙНХӨӨ CONFIG
  authDomain: "budmat-mn.firebaseapp.com",
  projectId: "budmat-mn",
  storageBucket: "budmat-mn.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc123"
};
```

`src/context/AuthContext.jsx` дотор **Таны имэйл** оруулна:
```js
export const ADMIN_EMAILS = ['tanii_email@gmail.com'];
```

---

## АЛХАМ 3: Анхны мэдээлэл оруулах (Seed)

```bash
# Firebase Admin SDK суулгах
npm install firebase-admin

# serviceAccountKey.json татах:
# Firebase Console → Project Settings → Service accounts → Generate new private key
# Файлыг construction-app/ хавтанд хадгалах

node seed.js
```

---

## АЛХАМ 4: Ажиллуулах

```bash
cd frontend
npm run dev
# http://localhost:3000
```

---

## АЛХАМ 5: Деплой хийх (Vercel - үнэгүй)

```bash
npm install -g vercel
cd frontend
vercel
# Үнэгүй домэйн авна: budmat.vercel.app
```

### Өөрийн домэйн холбох (budmat.mn)
1. Vercel → Project Settings → Domains
2. DNS тохируулах (CNAME: cname.vercel-dns.com)

---

## Админ болгох
1. Facebook-ээр нэвтрэх
2. Firebase Console → Firestore → users → таны UID олох
3. `role` талбарыг `admin` болгох

---

## Хавтасны бүтэц

```
construction-app/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── HomePage.jsx         ← Нүүр хуудас
│       │   ├── ProductsPage.jsx     ← Бүтээгдэхүүн жагсаалт
│       │   ├── ProductDetail.jsx    ← Дэлгэрэнгүй
│       │   ├── CartPage.jsx         ← Сагс
│       │   ├── CheckoutPage.jsx     ← Захиалга
│       │   ├── OrderSuccess.jsx     ← Амжилт
│       │   ├── TrackingPage.jsx     ← Хянах
│       │   ├── QuotePage.jsx        ← Үнийн санал
│       │   ├── LoginPage.jsx        ← Нэвтрэх
│       │   └── admin/
│       │       ├── Dashboard.jsx    ← Статистик
│       │       ├── Products.jsx     ← Бүтээгдэхүүн CRUD
│       │       ├── Orders.jsx       ← Захиалга удирдлага
│       │       └── Quotes.jsx       ← Санал удирдлага
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Navbar.jsx
│       │   │   └── Footer.jsx
│       │   ├── shop/
│       │   │   └── ProductCard.jsx
│       │   └── admin/
│       │       └── AdminLayout.jsx
│       ├── context/
│       │   ├── AuthContext.jsx      ← Firebase Auth
│       │   └── CartContext.jsx      ← Сагс state
│       └── utils/
│           ├── firebase.js          ← Config ← ЭНД ӨӨРИЙНХӨӨ ОРУУЛНА
│           └── db.js                ← Firestore helpers
├── firestore.rules                  ← Аюулгүй байдлын дүрмүүд
├── storage.rules
└── seed.js                          ← Анхны мэдээлэл
```

---

## Асуудал гарвал

| Алдаа | Шийдэл |
|-------|--------|
| Firebase config алдаа | `firebase.js`-д config зөв оруулсан эсэхийг шалгах |
| Facebook login ажиллахгүй | Redirect URI-г Firebase-тэй тохируулах |
| Permission denied | Firestore rules-ийг publish хийсэн эсэх |
| Зураг upload болохгүй | Storage rules-ийг шалгах |

---

*БудМат вебсайт v1.0 - React + Firebase*
