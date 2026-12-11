# Etkili Servis (Etkili Endüstriyel Servis)

Endüstriyel mutfak ekipmanları servis/tamir hizmeti için tanıtım sitesi.
Next.js 14 (App Router) + TypeScript + Tailwind CSS ile geliştirildi.

**Canlı site:** https://etkiliendustriyelservisi.com

## Yayın ve Altyapı

| Ne | Nerede |
| --- | --- |
| Hosting / deploy | Netlify (GitHub `main` dalına push → otomatik build ve yayın) |
| Domain | Natro |
| Kurumsal e-posta (`info@etkiliendustriyelservisi.com`) | Natro |
| Analitik | Google Analytics (`G-VE6X24Z8N9`) |
| Reklam dönüşüm takibi | Google Ads (`AW-17824332582`). Arama ve WhatsApp tıklamaları dönüşüm olarak gönderilir. |

> Natro'daki cPanel hosting paketi Next.js'i desteklemediği için kullanılmıyor. Site yalnızca Netlify'da çalışıyor.

## Sık Yapılan Değişiklikler

| Değişiklik | Dosya |
| --- | --- |
| Telefon numarası ekle / çıkar / değiştir | `data/contact.ts` (tüm site buradan beslenir) |
| Hizmet ekle / düzenle | `data/services.ts` (+ görseli `public/products/`) |
| Marka logosu ekle | `data/brands.ts` (+ logo `public/brands/`) |
| Referans ekle | `data/references.ts` (+ logo `public/references/`) |
| Adres, çalışma saatleri, schema | `app/layout.tsx` (LocalBusiness JSON-LD) |

`data/contact.ts` içindeki numaralar şu yerlerde kullanılır: Header, Footer, mobil sabit arama barı, WhatsApp butonu, İletişim / Hizmetlerimiz / Referanslar sayfaları ve LocalBusiness schema.

## Sayfalar

- **Anasayfa** (`/`): hero, hizmet bölgeleri bandı, öne çıkan hizmetler (ilk 6), markalar
- **Hizmetlerimiz** (`/hizmetlerimiz`): 18 hizmet listesi + CTA
- **Hizmet Detay** (`/hizmetlerimiz/[slug]`): görsel + detay açıklama + CTA + Service schema. `generateStaticParams` ile statik üretilir.
- **Referanslar** (`/referanslar`): referans kartları + CTA
- **İletişim** (`/iletisim`): iletişim bilgileri + Google Maps embed
- **404**: özel not-found sayfası

> `app/actions/contact.ts` içinde iletişim formu için bir Server Action iskeleti var. Ancak form arayüzde gösterilmiyor ve gönderilen veri sadece sunucu loguna yazılıyor (e-posta gönderimi yok).

## Mobil Davranış

- **Alt sabit arama barı** (`StickyCallButton`): sadece mobilde görünür, tüm numaralar eşit genişlikte butonlar olarak listelenir.
- **WhatsApp** (`WhatsAppButton`): mobilde tek buton (dokununca numaralar açılır), masaüstünde her numara için ayrı buton.
- **Header**: numaralar xl (≥1280px) ekranlarda yan yana, md–xl arasında "Ara" açılır menüsünde, mobilde hamburger menüde.

## SEO

- Sayfa bazlı `metadata` / `generateMetadata`, canonical URL'ler
- JSON-LD: LocalBusiness (`app/layout.tsx`) + Service (hizmet detay sayfaları)
- `sitemap.xml` ve `robots.txt` her build sonrası `next-sitemap` ile **otomatik üretilir** (`postbuild`). `public/` altındaki bu dosyaları elle düzenlemeyin, ayarlar `next-sitemap.config.js` içinde.
- Google Search Console doğrulama dosyası: `public/google1c0cd73203211b5b.html`

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcı: http://localhost:3000

> **Windows notu:** PowerShell'de `npm.ps1 cannot be loaded because running scripts is disabled` hatası alırsanız bir kez şunu çalıştırın:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`
> (ya da `npm.cmd run dev` kullanın).

## Komutlar

- `npm run dev`: geliştirme sunucusu
- `npm run build`: production build (ardından sitemap otomatik üretilir)
- `npm run start`: production sunucusu
- `npm run lint`: lint

## Klasör Yapısı

```
app/          Sayfalar (App Router), layout, server action
components/   Header, Footer, kartlar, sabit arama ve WhatsApp butonları
data/         İçerik: iletişim, hizmetler, markalar, referanslar
public/       Görseller (products/, brands/, references/), hero, sitemap, robots
types/        TypeScript tipleri
```

## Teknolojiler

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS
- next-sitemap
