'use client'

import { phones } from '@/data/contact'

export default function StickyCallButton() {
  // Dönüşümü tetikleyen yardımcı fonksiyon
  const handleCall = (url: string) => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag_report_conversion === 'function') {
      (window as any).gtag_report_conversion(url);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary-lightest shadow-lg border-t border-primary-light/20">
      <div className="px-2 py-2">
        <div className="grid grid-cols-3 gap-1.5">
          {phones.map((phone) => (
            <a
              key={phone.tel}
              href={phone.tel}
              onClick={() => handleCall(phone.tel)}
              aria-label={`${phone.display} numarasını ara`}
              className="flex flex-col items-center justify-center bg-white rounded-lg shadow-md py-1.5 text-primary-dark active:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4 text-primary-lightest" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="mt-0.5 text-[11px] min-[380px]:text-xs font-semibold tabular-nums tracking-tight whitespace-nowrap">
                {phone.display}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
