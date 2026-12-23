# BrewGuide

- **Canlı site:** https://omerfarukcercil.github.io/BrewGuide/
- **GitHub deposu:** https://github.com/OmerFarukCercil/BrewGuide

CEN303 Web Mobil Programlama final projesi. Çerçeve veya kütüphane kullanılmadan yalnızca HTML, CSS ve JavaScript ile yazılmıştır. Sitenin dili İngilizcedir.

## Sitenin amacı

BrewGuide, nitelikli kahve demlemeye yeni başlayanlar için bir rehberdir. Bir kahvenin tadını belirleyen dört temel değişkeni anlatır, bilinen demleme tariflerini fotoğraflarıyla listeler ve kullanıcıların kendi tariflerini paylaşabileceği bir form sunar.

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` (Ana sayfa) | Sitenin tanıtımı ve kahvenin "dört temeli": oran, öğütme boyutu, su sıcaklığı ve taze çekirdek. |
| `recipes.html` (Tarifler) | 9 tarif `data/recipes.json` dosyasından yüklenir ve kart olarak gösterilir. Metinle arama ve demleme yöntemine göre filtreleme yapılabilir. |
| `submit.html` (Tarif paylaş) | Ad, e-posta, demleme yöntemi ve tarif alanlarından oluşan form. JavaScript ile doğrulanır, hatalar ilgili alanın yanında gösterilir. Site statik olduğu için form verisi bir sunucuya gönderilmez; başarılı gönderimde yalnızca bir teşekkür mesajı gösterilir. |

Üç sayfada da aynı gezinme menüsü, telefonda açılıp kapanan menü ve karanlık mod düğmesi vardır. Tema tercihi `localStorage` ile saklanır, bu yüzden sayfa değişince ve yeniden açılınca korunur.

## Gereksinimlerin karşılandığı yerler

### HTML

| Gereksinim | Dosya ve satır |
|---|---|
| En az 3 sayfa | `index.html`, `recipes.html`, `submit.html` |
| Tüm sayfalarda ortak menü | `index.html` 20. satır, `recipes.html` 21. satır, `submit.html` 21. satır |
| Anlamsal etiketler | `index.html`: `header` 16, `nav` 20, `main` 30, `section` 31 ve 38, `article` 43, `footer` 63. satır |
| Meta viewport | Her üç sayfada 5. satır |
| Doğrulama nitelikleri olan form | `submit.html`: `novalidate` 39, `required` ve `minlength="2"` 42, `type="email"` 47, `required` 52, `minlength="30"` 67. satır |
| Görsellerde anlamlı alt metni | Her tarifin `alt` metni `data/recipes.json` içinde; `js/recipes.js` 15. satırda görsele eklenir |

### CSS (`css/style.css`)

| Gereksinim | Satır |
|---|---|
| Tek harici stil dosyası | `css/style.css`, üç sayfada da 11. satırda bağlanır |
| Flexbox | 168 (`.header-inner`) |
| CSS Grid | 301 (`.basics-grid`), 355 (`.card-grid`) |
| En az iki kırılma noktalı medya sorgusu | 618 (600px, tablet), 645 (900px, masaüstü) |
| Mobilde açılıp kapanan menü | 184 (`.menu-toggle`), 231 (`.site-nav`), 246 (`.site-nav.is-open`); JavaScript: `js/main.js` 3-7. satır |
| CSS değişkenleri (`:root`) | 8 (açık tema), 32 (`:root.dark`, karanlık tema) |
| Geçiş ve animasyon | 371 (`.card` geçişi), 519 (`@keyframes spin`, yükleniyor göstergesi) |
| `:hover` ve `:focus` | 374 (`.card:hover`), 87 (`:focus-visible`), 113 (`.skip-link:focus`) |

### JavaScript: DOM ve olaylar

| Gereksinim | Dosya ve satır |
|---|---|
| Harici .js dosyaları, satır içi olay yok | `js/main.js`, `js/recipes.js`, `js/form.js`; HTML'de `onclick` gibi bir nitelik yoktur |
| `addEventListener` ile en az 3 farklı olay | `click`: `js/main.js` 3 ve 45; `keydown`: `js/main.js` 8; `input`: `js/recipes.js` 81; `change`: `js/recipes.js` 82; `submit`: `js/form.js` 65 |
| JSON verisinden `createElement` ile öğe oluşturma | `js/recipes.js` 8-33 (`createRecipeCard`) |
| Arama ve filtreleme | `js/recipes.js` 65-80 (`applyFilters`) |
| `classList` ile görünüm değiştirme | `js/main.js` 4 (menü), 21 ve 25 (karanlık mod) |

### JavaScript: veri

| Gereksinim | Dosya ve satır |
|---|---|
| `fetch` ve `async/await` ile veri çekme | `js/recipes.js` 43, 48, 52 |
| Yükleniyor durumu | `js/recipes.js` 44-46 |
| Hata durumu | `js/recipes.js` 56-59 |
| `localStorage` ile bilgi saklama | `js/main.js` 38 (okuma), 56 (kaydetme): tema tercihi |

### JavaScript: form

| Gereksinim | Dosya ve satır |
|---|---|
| Gönderimde doğrulama (`preventDefault`) | `js/form.js` 67 |
| Hata mesajlarının alanın yanında gösterilmesi | `js/form.js` 8-22 (`showError`), 24-64 (`validateForm`) |
| Başarılı gönderimde geri bildirim | `js/form.js` 71-72 |

### Güvenli kodlama

| Gereksinim | Dosya ve satır |
|---|---|
| Kullanıcı girdisi `textContent` ile yazılır | `js/form.js` 11 ve 71; projede `innerHTML` hiç kullanılmamıştır |
| API anahtarı yok | Veri projedeki yerel `data/recipes.json` dosyasından okunur; anahtar gerektiren bir servis kullanılmamıştır |

### Kod yönetimi

- GitHub deposu ve her adım için anlamlı commit mesajları.
- Düzenli klasör yapısı: `css/`, `js/`, `img/`, `data/`, `screenshots/`.
- Açıklayıcı değişken ve fonksiyon adları, örneğin `createRecipeCard`, `applyFilters`, `validateForm`.

## Kullanılan veri

Herkese açık bir API yerine projedeki yerel `data/recipes.json` dosyası kullanılmıştır. Dosyada 9 tarif vardır; her tarifte ad, yöntem, yazar, açıklama, etiketler, görsel ve alt metni, ayrıca doz, su, öğütme, sıcaklık, süre ve adımlar bulunur. Tarifler Tetsu Kasuya ve James Hoffmann gibi tanınmış isimlerin yöntemlerine dayanır.

## Fotoğraflar

Fotoğraflar [Pexels](https://www.pexels.com) sitesinden alınmıştır ve [Pexels lisansı](https://www.pexels.com/license/) ile ücretsiz kullanılabilir.

| Fotoğraf | Fotoğrafçı |
|---|---|
| `img/photos/v60.jpg` | [userpascal](https://www.pexels.com/photo/32391648/) |
| `img/photos/aeropress.jpg` | [Marta Dzedyshko](https://www.pexels.com/photo/7451858/) |
| `img/photos/chemex.jpg` | [Khadijah Karaca](https://www.pexels.com/photo/17470883/) |
| `img/photos/kalita.jpg` | [Diana Reyes](https://www.pexels.com/photo/34508594/) |
| `img/photos/french-press.jpg` | [Rodrigo Pereira](https://www.pexels.com/photo/12247242/) |
| `img/photos/moka-pot.jpg` | [Jonathan Borba](https://www.pexels.com/photo/28613082/) |
| `img/photos/iced-coffee.jpg` | [Esra Nur Kalay](https://www.pexels.com/photo/13302014/) |

## Ekran görüntüleri

Masaüstü görünümler açık temada, telefon görünümleri karanlık temadadır. Telefondaki form görüntüsü boş gönderimde gösterilen hata mesajlarını içerir.

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana sayfa | ![Ana sayfa, masaüstü](screenshots/index-desktop.jpg) | ![Ana sayfa, telefon](screenshots/index-phone.jpg) |
| Tarifler | ![Tarifler, masaüstü](screenshots/recipes-desktop.jpg) | ![Tarifler, telefon](screenshots/recipes-phone.jpg) |
| Tarif paylaş | ![Tarif paylaş, masaüstü](screenshots/submit-desktop.jpg) | ![Tarif paylaş, telefon](screenshots/submit-phone.jpg) |

## Yapay zekâ kullanımı

Bu projede Anthropic'in yapay zekâ asistanı Claude'u kullandım.

- **Claude'un yazdıkları:** `css/style.css` ve `data/recipes.json`. Claude ayrıca Pexels'ten seçtiğim fotoğrafları yeniden boyutlandırıp kırptı.
- **Claude'un yardımıyla benim yazdıklarım:** `index.html`, `recipes.html`, `submit.html`, `js/main.js`, `js/recipes.js`, `js/form.js`. Claude'a sorular sordum ve kodumu ona incelettim.
- **Bu README** ve ekran görüntüleri Claude tarafından hazırlandı.

## Yerelde çalıştırma

Tarifler `fetch` ile yüklendiği için sayfa dosyadan doğrudan açılınca (`file://`) tarifler görünmez. Bir yerel sunucu gerekir:

```bash
python3 -m http.server
```

Ardından tarayıcıda http://localhost:8000 adresini açın. VS Code'un Live Server eklentisi de kullanılabilir.
