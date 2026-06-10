/**
 * Captura parámetros UTM de la URL actual
 */
export function captureUTMParams() {
  if (typeof window === 'undefined') {
    return {
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmContent: null,
      utmTerm: null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  
  return {
    utmSource: params.get('utm_source'),
    utmMedium: params.get('utm_medium'),
    utmCampaign: params.get('utm_campaign'),
    utmContent: params.get('utm_content'),
    utmTerm: params.get('utm_term'),
  };
}

/**
 * Inicializa Meta Pixel
 */
export function initMetaPixel(pixelId: string) {
  if (typeof window === 'undefined') return;

  // Cargar Meta Pixel script
  const script = document.createElement('script');
  script.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${pixelId}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(script);

  // Noscript fallback
  const noscript = document.createElement('noscript');
  noscript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />`;
  document.body.appendChild(noscript);
}

/**
 * Dispara evento Lead en Meta Pixel
 */
export function fireMetaLeadEvent(leadData: {
  nombrePadre: string;
  nombreJugador: string;
  email: string;
  telefono: string;
  edadJugador: number;
}) {
  if (typeof window === 'undefined' || !(window as any).fbq) return;

  (window as any).fbq('track', 'Lead', {
    content_name: 'SAFT Summer Clinic 2026',
    content_category: 'sports_training',
    value: 0,
    currency: 'EUR',
    first_name: leadData.nombrePadre.split(' ')[0],
    last_name: leadData.nombrePadre.split(' ').slice(1).join(' '),
    email: leadData.email,
    phone: leadData.telefono,
    external_id: leadData.email,
  });
}
