import React from 'react';
import { useTranslation } from 'react-i18next';

const CTA = () => {
  const { t } = useTranslation();
  
  return (
    <div className="bg-blue-700">
      <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          <span className="block">{t('cta.title1')}</span>
          <span className="block">{t('cta.title2')}</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-blue-200">
          {t('cta.description')}
        </p>
        <a
          href="#"
          className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 sm:w-auto transform hover:scale-105 transition-transform duration-200"
        >
          {t('cta.button')}
        </a>
      </div>
    </div>
  );
};

export default CTA;