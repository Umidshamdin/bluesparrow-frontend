# Drawing — React frontend · Onion API inteqrasiyası

Bu layihə Drawing Onion Backend (`Drawing_Onion_Backend_NET10_PostgreSQL_Swagger_Fixed.zip`) üçün ayrıca işlək React/Vite frontend paketidir. Mövcud React layihənizin diskdəki nüsxəsi bu söhbətdə göndərilmədiyi üçün bu paket **yeni, bütöv frontend** kimi yaradılıb; sənin kompüterindəki fayllar avtomatik dəyişdirilməyib.

## Sistem tələbləri

- Node.js 20.19+ və ya 22.12+ (Vite 7 uyğunluq tələbi)
- Əvvəl qurduğun Drawing.Onion API, PostgreSQL migration və tətbiq olunmuş baza
- Backend ünvanı: `http://localhost:5090`
- Frontend ünvanı: `http://localhost:5173`

## Başlatma

İki terminal aç.

**Backend:**

```powershell
cd C:\Projects\Drawing.Onion
dotnet run --project Drawing.Api --launch-profile Drawing.Api
```

**Frontend:**

```powershell
cd C:\Projects\Drawing_Frontend_Complete
npm install
npm run dev
```

Brauzerdə `http://localhost:5173` aç. `.env.development` içərisində `VITE_API_BASE_URL=http://localhost:5090` mövcuddur. Backend başqa portda işləyirsə, dəyiş və Vite-ı yenidən başlat. Backend `Cors:AllowedOrigins` içərisində `http://localhost:5173` saxlanmalıdır.

**Production build:**

```powershell
npm run build
npm run preview
```

Vite `dist/` qovluğu yaradır. SPA hostinqi üçün bütün frontend marşrutlarını `index.html`-ə yönləndirən fallback konfiqurasiyası lazımdır.

## API inteqrasiyası

Frontend real backend contract-lərinə uyğun yazılıb:

- Kateqoriyalar: `GET /api/public/categories?lang=az|en|ru`
- Sənət əsərləri: `GET /api/public/artworks?lang=...&category=...&search=...&sort=...&page=...&pageSize=12`
- Detail: `GET /api/public/artworks/{guid}?lang=...`
- Slider: `GET /api/public/sliders?lang=...`
- Carousel: `GET /api/public/carousels?lang=...`
- Rəssamlar: `GET /api/public/artists?page=1&pageSize=12`, detail `GET /api/public/artists/{guid}?lang=...`
- Qeydiyyat: `POST /api/auth/artists/register`
- OTP təsdiqi: `POST /api/auth/artists/verify-email`
- OTP yeniləmə: `POST /api/auth/artists/resend-code`
- Giriş kodu: `POST /api/auth/artists/login/request-code`
- Giriş təsdiqi: `POST /api/auth/artists/login/verify-code`
- JWT profil: `GET /api/auth/me`
- Rəssam elanları: `GET /api/artist/artworks`
- Yaradılma: `POST /api/artist/artworks`
- Redaktə: `GET/PUT /api/artist/artworks/{guid}`
- Gizlətmə: `DELETE /api/artist/artworks/{guid}` (backend statusu `Hidden` edir)
- Şəkillər: `POST /api/media/images` multipart `file`; cavab `url`.

**Mühüm fərq:** Backend artwork detail `Guid` ID istifadə edir; köhnə demo `1`,`2` kimi ID-lər yoxdur. URL nümunəsi: `/artworks/portrait/00000000-0000-0000-0000-000000000000` (nümunə GUID real əsər deyil).

## Sınaq qaydası

1. `http://localhost:5090/health` cavabı `healthy` olmalıdır.
2. `http://localhost:5173/` aç. 6 kateqoriya, 3 slider və 3 carousel seed məlumatından gəlir.
3. Carousel əvvəlcə **boş** ola bilər. Təsdiqlənmiş əsərlər olmadan kartlar görünməyəcək. Admin API-də carousel-ə təsdiqlənmiş əsər əlavə edilməlidir.
4. `/register` aç və 5 məlumatı daxil et.
5. OTP üçün backend iş qovluğunda `Drawing.Api/dev-mails` qovluğundakı son `.html` faylını aç. `Email:Mode=DevelopmentFile` real e-poçt göndərmir.
6. 6 rəqəmli OTP ilə e-poçtu təsdiqlə. Admin qərarını gözləmə pop-up-ı görünəcək.
7. Admin Swagger-də token alıb `POST /api/admin/artist-applications/{guid}/review` sorğusunda `{ "approved": true, "reason": null }` göndərir.
8. Rəssam `/login`-də e-poçtunu yazır, kodu təsdiqləyir, `/account`-a daxil olur.
9. `Yeni rəsm elanı` — kateqoriya, şəkil, qiymət, ölçü, AZ başlıq+təsvir+texnika əlavə et.
10. Backend elan statusunu `Pending` edəcək; `GET /api/public/artworks` hələ göstərməyəcək.
11. Admin `PUT /api/admin/artworks/{guid}` ilə AZ/EN/RU mətni tamamlayır, sonra `POST /api/admin/artworks/{guid}/review` sorğusunda `{ "approved": true, "reason": null }` göndərir.
12. Əsər seçilmiş kateqoriya səhifəsində görünür. Carousel-də görünməsi üçün admin `POST /api/admin/carousels/{carouselId}/items` sorğusunu da göndərməlidir.

Swagger: `http://localhost:5090/swagger`.

## Aktiv səhifələr

- `/` — API slider + carousel + kateqoriyalar
- `/artworks`, `/artworks/:category`, `/artworks/:category/:guid` — real əsərlər, filtrlər, axtarış, səhifələmə, detail
- `/artists`, `/artists/:guid` — təsdiqlənmiş rəssamlar
- `/register` — 5 sahəli qeydiyyat + OTP + admin gözləmə
- `/login` — e-poçt kodu ilə giriş
- `/account` — JWT ilə təsdiqlənmiş rəssam kabineti, elan statusu
- `/artist/artworks/new`, `/artist/artworks/:guid/edit` — real elan yaratma, redaktə, şəkil yükləmə
- `/favorites`, `/cart` — yalnız brauzer yaddaşında şəxsi seçim siyahıları
- `/about`, `/how-it-works`, `/faq`, `/contact`, `/terms`, `/privacy`, `/community` — üçdilli məlumat səhifələri

## Tətbiqə daxil edilməyənlər və məhdudiyyətlər

- **Admin panelinin UI-si ayrıca layihə olacaq.** Backend-in hazır admin API-ləri Swagger-də istifadə oluna bilər.
- Ödəniş, sifariş yaradılması, çatdırılma, serverdə favorit/səbət, əlaqə formasının göndərilməsi, real sosial hesab URL-ləri backend-də olmadığı üçün uydurulmayıb.
- İstifadəçi profilinin redaktəsi və şifrə bərpası backend-də yoxdur; mövcud sistem e-poçt OTP girişi istifadə edir.
- Giriş tokeni bu demo frontend-də `sessionStorage`-də saxlanılır. Production üçün təhlükəsizlik qiymətləndirilməsi və server tərəfindən verilən `HttpOnly` cookie/BFF dizaynı tövsiyə olunur.
- Şəkil yükləməsi backend-də 10 MB və JPEG/PNG/WebP ilə məhduddur.
- Rəssam yalnız AZ mətni ilə elan göndərə bilər; admin dərc üçün AZ/EN/RU məlumatlarını tamamlamağa borcludur.
- `.env.development` yalnız ictimai API ünvanı ehtiva edir; gizli JWT/OTP açarlarını və PostgreSQL parolunu React-ə yazma.
- Yekun hüquqi mətn, real əlaqə məlumatları və SMTP production yayımından əvvəl hazırlanmalıdır.

## Mənbə və build statusu

Backend endpointləri verilmiş Onion ZIP-in controller və request DTO fayllarından yoxlanılıb. React faylları avtomatik JS/JSX sintaksis yoxlamasından keçirilib. Bu mühitdə xarici npm reyestrindən paketlər yüklənmədiyinə görə `npm install` / real `vite build` təsdiqlənməyib. Sənin kompüterində build nəticəsinə görə düzəliş tələb oluna bilər.
