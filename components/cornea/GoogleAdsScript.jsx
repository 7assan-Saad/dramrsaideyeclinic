// components/GoogleAdsScript.jsx
'use client'

import Script from 'next/script'

const GoogleAdsScript = () => {
  return (
    <>
      {/* Google Ads Script */}
      <Script
        id="google-ads"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-XXXXXXXXX');
          `,
        }}
      />
      
      {/* Google Ads Conversion Tracking */}
      <Script
        id="google-ads-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-XXXXXXXXX/XXXXXXXXX',
                'event_callback': callback
              });
              return false;
            }
          `,
        }}
      />
    </>
  )
}

export default GoogleAdsScript