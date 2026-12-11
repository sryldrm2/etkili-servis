'use client'

import { useState } from 'react'
import { phones } from '@/data/contact'

const WHATSAPP_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d={WHATSAPP_PATH} />
    </svg>
  )
}

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsAppClick = (url: string) => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag_report_conversion === 'function') {
      (window as any).gtag_report_conversion(url);
    }
  };

  return (
    <>
      {/* MOBİL: tek buton, dokununca numaralar açılır */}
      <div className="md:hidden">
        {isOpen && (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/20"
            aria-label="WhatsApp menüsünü kapat"
            onClick={() => setIsOpen(false)}
          />
        )}
        <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2">
          {isOpen && (
            <ul id="whatsapp-menu" className="flex flex-col items-end gap-2 mb-1">
              {phones.map((phone) => (
                <li key={phone.whatsapp}>
                  <a
                    href={phone.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      handleWhatsAppClick(phone.whatsapp)
                      setIsOpen(false)
                    }}
                    className="flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm tabular-nums pl-3 pr-4 py-2.5 rounded-full shadow-lg active:bg-gray-100"
                    aria-label={`WhatsApp ile yazın - ${phone.display}`}
                  >
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366]">
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                    </span>
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="whatsapp-menu"
            aria-label={isOpen ? 'WhatsApp menüsünü kapat' : 'WhatsApp ile iletişime geçin'}
            className={`flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg transition-transform ${isOpen ? '' : 'animate-pulse'}`}
          >
            {isOpen ? (
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <WhatsAppIcon className="w-7 h-7 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* MASAÜSTÜ: yan yana butonlar, üzerine gelince numara görünür */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-50 gap-3">
        {phones.map((phone) => (
          <div key={phone.whatsapp} className="group relative">
            <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="relative bg-gray-900 text-white text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap">
                {phone.display}
                <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
              </div>
            </div>
            <a
              href={phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick(phone.whatsapp)}
              className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none"
              aria-label={`WhatsApp ile iletişime geçin - ${phone.display}`}
            >
              <WhatsAppIcon className="w-8 h-8 text-white" />
            </a>
          </div>
        ))}
      </div>
    </>
  )
}
