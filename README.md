# 🏗️ Барилгын Материал - Вебсайт & Админ Панел

## Технологийн стек
- **Frontend**: React 18 + Vite + TailwindCSS
- **Backend**: Node.js + Express
- **Database**: Firebase Firestore
- **Auth**: Firebase Auth + Facebook Login
- **Storage**: Firebase Storage

## Суулгах заавар

### 1. Firebase тохируулах
1. https://console.firebase.google.com дээр шинэ проект үүсгэх
2. Firestore, Authentication, Storage идэвхжүүлэх
3. Facebook Login тохируулах (Facebook Developer Console)
4. `frontend/src/utils/firebase.js` дотор config оруулах

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Backend
```bash
cd backend
npm install
cp .env.example .env  # Firebase config оруулах
node src/index.js
```

## Файлын бүтэц
```
construction-app/
├── frontend/          # React вебсайт
│   └── src/
│       ├── pages/     # Хуудсууд
│       ├── components/# Компонентууд
│       ├── context/   # Global state
│       └── utils/     # Firebase, helpers
└── backend/           # Node.js API
    └── src/
        ├── routes/    # API routes
        └── middleware/ # Auth middleware
```
