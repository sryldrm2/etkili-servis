// Tüm iletişim numaraları burada tutulur.
// Numara eklemek/çıkarmak için sadece bu listeyi düzenlemek yeterli:
// Header, Footer, mobil arama barı, WhatsApp butonu, İletişim/Hizmetler/Referanslar
// sayfaları ve LocalBusiness schema bu listeden beslenir.

export interface PhoneNumber {
  /** Ekranda görünen biçim */
  display: string
  /** tel: linki */
  tel: string
  /** WhatsApp linki */
  whatsapp: string
  /** Uluslararası biçim (schema için) */
  e164: string
}

function phone(local: string): PhoneNumber {
  // local: '05354182431' biçiminde, başında 0 ile
  const digits = local.replace(/\D/g, '')
  const national = digits.replace(/^0/, '')
  const display = `0${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6, 8)} ${national.slice(8, 10)}`
  return {
    display,
    tel: `tel:0${national}`,
    whatsapp: `https://wa.me/90${national}`,
    e164: `+90${national}`,
  }
}

export const phones: PhoneNumber[] = [
  phone('05354182431'),
  phone('05051915357'),
  phone('05435906128'),
]

export const email = 'info@etkiliendustriyelservisi.com'
