import React, { useId } from 'react';

/**
 * مكون SVG للعنوان مع تدرج ديناميكي (Gradient)
 * @param {string} color1 - اللون الأول (افتراضي: #57DEFA)
 * @param {string} color2 - اللون الثاني (افتراضي: #0167AE)
 * @param {string} className - كلاسات CSS إضافية
 * @param {object} svgProps - أي خصائص إضافية للـ SVG
 */
const HeadlineSVG = ({ color1 = '#57DEFA', color2 = '#0167AE', className = '', ...svgProps }) => {
  // إنشاء معرف فريد للتدرج لتجنب التعارض بين عدة مكونات في الصفحة
  const gradientId = useId();

  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      x="0px"
      y="0px"
      viewBox="0 0 56.7 6.5"
      xmlSpace="preserve"
      className={className}
      {...svgProps}
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0.3725"
          y1="4.1357"
          x2="56.2031"
          y2="4.1357"
          gradientTransform="matrix(1 0 0 -1 0 7.4646)"
        >
          <stop offset="0" stopColor={color1} />
          <stop offset="0.7661" stopColor={color2} />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradientId})`}
        d="M54.6,3.4c-3.1-2-6.6-2.6-10.2-2.5C41.2,1,38.1,1.5,35,2.3c-2.5,0.6-5,1.3-7.6,1.9c-0.4,0.1-1.1,0.2-1.3,0.1
        c-0.2-0.1-0.3-0.3-0.2-0.6c0.3-0.6,0.8-1.2,1-1.7c0.2-0.4,0.4-0.8,0.2-1.1c-0.2-0.4-1-0.1-1.4,0.1c-1.4,0.6-2.8,1.2-4.2,1.8
        c-5.1,2.3-10.3,3-15.8,2C4,4.4,2.2,3.8,0.4,3.3c0.1,0.1,0.2,0.1,0.4,0.2c0.4,0.2,0.6,0.3,1,0.5c3.9,1.8,8,2.3,12.3,1.9
        c3.6-0.3,6.9-1.6,10.1-3.1c0.4-0.2,0.8-0.4,1.2-0.5c0.5-0.2,0.4,0.1,0.3,0.3c-0.1,0.1-0.1,0.1-0.1,0.2c-0.4,0.6-0.8,1.3-0.5,2
        c0.4,0.7,1.3,0.7,2.1,0.5c2.1-0.5,4-1,6.1-1.5c3.7-0.9,7.2-1.7,10.8-1.9c3.4-0.1,6.6,0.5,9.8,1.7c0.4,0.2,2,0.7,2.5,1
        C56.2,4.5,55.1,3.7,54.6,3.4z"
      />
    </svg>
  );
};

export default HeadlineSVG;