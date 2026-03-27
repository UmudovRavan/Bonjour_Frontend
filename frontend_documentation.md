# Restaurant Menu - Frontend Layihəsi Üçün Sənədləşdirmə (Backup)

Bu sənəd frontend (müştəri kənar) tətbiqinin yazılması üçün lazım olan bütün API məlumatlarını, tətbiqin məntiqini və məlumat (data) modellərini özündə cəmləşdirir.

---

## 🏗️ Tətbiq Məntiqi (Project Logic)

Sistem iki əsas hissəyə ayrılır:
1. **İctimai Hissə (Müştərilər üçün Görmə Paneli - Public):** Restoran müştəriləri tərəfindən istifadə olunur. Məqsəd yalnız məlumatları (kateqoriyalar, menyu yeməkləri və qiymətlər) oxumaq və görməkdir. Bura daxilolma (login) tələb olunmur.
2. **Admin Paneli (İdarəetmə Paneli - Secured):** Restoran rəhbərliyi tərəfindən idarə olunur. Məqsəd menyuları və kateqoriyaları yaratmaq, dəyişdirmək, silmək və sistem idarəetməsini həyata keçirməkdir. Bu əməliyyatlar yalnız **JWT (JSON Web Token)** istifadə edərək autentifikasiya olunduqdan sonra mümkündür.

## 🔗 Əsas Konfiqurasiya (Base URL)
API üçün əsas müraciət linkləri:
- **HTTPS üçün:** `https://localhost:5001`
- **HTTP üçün:** `http://localhost:5000`

Bütün istəklər üçün `Content-Type: application/json` başlığı (header) istifadə edilməlidir.

---

## 📡 API Ucları (Endpoints)

### 1. 🟢 İctimai Uclar (Public Endpoints) - (Token tələb edilmir)
Müştəri tətbiqi (UI) bu API-lərə müraciət edərək məlumatları çəkməlidir.

* **Bütün Kateqoriyaları gətir:**
  - `GET /api/Categories`
  - *İstifadə:* Ekranın yuxarı hissəsində və ya sol kənarda menyubarı (filtrləmə) yaratmaq üçün.
* **Bütün Aktiv Menyu Elementlərini gətir:**
  - `GET /api/Menu`
  - *İstifadə:* Ana ekranda bütün yeməkləri və içkiləri siyahılamaq üçün.
* **Tək bir Menyu Elementinin detallarını gətir:**
  - `GET /api/Menu/{id}`
  - *İstifadə:* Yeməyə kliklədikdə daxil olunan məlumat pəncərəsi (modal və ya fərqli səhifə) üçün.
* **Kateqoriya ID-sinə görə Menyu Elementlərini gətir:**
  - `GET /api/Menu/by-category/{categoryId}`
  - *İstifadə:* Kateqoriyaya (məs: İsti İçkilər, Şirniyyatlar) kliklədiyində həmin yerə aid yeməkləri gətirmək üçün.

---

### 2. 🔐 Admin/İdarəetmə Ucları - (Token tələb edilir)
Endpointlərdə başlığa `Authorization: Bearer <SİZİN_TOKEN>` əlavə edilməlidir.

* **Login (Sistemə Giriş):**
  - `POST /api/auth/login`
  - *Göndərilən məlumat:* Username (admin), Password (Admin@123)
  - *Nəticə:* JWT Token geri qaytarılır (Frontend bu tokeni `localStorage` və ya `sessionStorage`-də saxlamalıdır).
  
* **Yeni Menyu Təamı (Yemək) yaratmaq:**
  - `POST /api/admin/menu`
  - *İstifadə:* Admin pəncərəsində yeni yemək əlavə etmək.

* **Toplu Qiymət Yeniləməsi:**
  - `PATCH /api/admin/menu/bulk-price-update`
  - *İstifadə:* Admin bütün qiymətlərə (Məsələn, 20%) faiz artımı və ya endirimi tətbiq edə bilər.

* **Yeni Kateqoriya yaratmaq:**
  - `POST /api/admin/categories`
  - *İstifadə:* Admin panelində yeni bölüm yaratmaq (Məsələn: Veqan).

> Qeyd: Yuxarıdakılardan başqa, mövcud arxitekturaya görə ola bilsin ki, Update (PUT) və Delete (DELETE) methodları da mövcuddur (`/api/admin/menu/{id}` və `/api/admin/categories/{id}`). Onları Swagger (`/swagger`) səhifəsindən təsdiqləyə bilərsiniz.

---

## 💾 Məlumat Modelləri (DTO - Data Transfer Objects)

Frontend-dən API-ə göndərilən və API-dən gələn məlumatların forması aşağıdakı kimidir.

#### 🔖 LoginRequest (Giriş Üçün)
```json
{
  "username": "admin",
  "password": "Admin@123"
}
```

#### 📂 CreateCategoryRequest (Yeni Kateqoriya)
```json
{
  "name": "Şorbalar",
  "description": "Dadlı isti şorbalar",
  "displayOrder": 1
}
```

#### 🍕 CreateMenuItemRequest (Yeni Yemək)
```json
{
  "name": "Mərcimək Şorbası",
  "description": "Ənənəvi mərcimək",
  "price": 5.50,
  "imageUrl": "/images/mercimek.png",
  "isAvailable": true,
  "categoryId": "00000000-0000-0000-0000-000000000000" // Kateqoriyanın ID'si
}
```

#### 💰 BulkPriceUpdateRequest (Qiymətlərin Toplu Yenilənməsi)
```json
{
  "percentage": 15 // Məsələn, 15% artım üçün
}
```

---

## 🎨 Frontend Arxitekturası Üçün Tövsiyələr

1. **State Management:**
   - Menyuları, kateqoriyaları və cari axtarış/filtrləmə məlumatlarını saxlamaq üçün Redux Toolkit (React) və ya Pinia (Vue) və yaxud Context API istifadə edin.
2. **HTTP İstəkləri (Axios/Fetch):**
   - Bütün API çağırışlarını mərkəzləşdirilmiş bir konfiqurasiya faylında saxlayın (`api/axios.js` kimi).
   - *Interceptor:* Əgər istəmçi `admin` panelindədirsə, və token `localStorage`-də mövcuddursa, Axios `request interceptor` istifadə edərək token-i hər istəyin (request) `Authorization: Bearer <token>` başlığına (header) avtomatik birləşdirin.
3. **Admin Router Qoruması (Protected Routes):**
   - Əgər istifadəçi `/admin` səhifəsinə getmək istəyirsə və `localStorage`-də token yoxdursa, onu `/login` səhifəsinə yönləndirin (`redirect`).
4. **UI Dizayn:**
   - Müştəri üçün cəlbedici, təmiz (vibrant colors, smooth animations) interfeys hazırlayın.
   - Admin interfeysi üçün bir tərəfdə `Sidebar` (Dashboard, Menu, Categories), digər tərəfdə məlumat cədvəlləri (Tables) və reaktiv redaktə formaları (Modals/Forms) nəzərdə tutun.

Bu backup strukturunu nəzərə alaraq tətbiqin həm UI, həm də API ilə inteqrasiya (Data Fetching) hissəsini rahatlıqla qura bilərsiniz. Uğurlar! 🚀
