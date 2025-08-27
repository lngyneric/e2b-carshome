import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const getPricingPlans = (t) => [
  {
    id: 'economy',
    name: t('pricing.economy.name'),
    description: t('pricing.economy.description'),
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20compact%20economy%20car%20silver%20color%20clean%20background%20professional%20car%20rental%20style&image_size=landscape_4_3',
    features: [
      t('pricing.economy.features.insurance'),
      t('pricing.economy.features.gps'),
      t('pricing.economy.features.roadside'),
      t('pricing.economy.features.cancellation')
    ],
    pricing: {
      daily: 120,
      weekly: 700,
      monthly: 2800
    },
    popular: false
  },
  {
    id: 'comfort',
    name: t('pricing.comfort.name'),
    description: t('pricing.comfort.description'),
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20mid-size%20sedan%20car%20dark%20blue%20color%20clean%20background%20professional%20car%20rental%20style&image_size=landscape_4_3',
    features: [
      t('pricing.comfort.features.insurance'),
      t('pricing.comfort.features.gps'),
      t('pricing.comfort.features.roadside'),
      t('pricing.comfort.features.cancellation'),
      t('pricing.comfort.features.childSeat'),
      t('pricing.comfort.features.wifi')
    ],
    pricing: {
      daily: 200,
      weekly: 1200,
      monthly: 4800
    },
    popular: true
  },
  {
    id: 'luxury',
    name: t('pricing.luxury.name'),
    description: t('pricing.luxury.description'),
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20premium%20car%20black%20color%20clean%20background%20professional%20car%20rental%20style%20elegant&image_size=landscape_4_3',
    features: [
      t('pricing.luxury.features.insurance'),
      t('pricing.luxury.features.gps'),
      t('pricing.luxury.features.roadside'),
      t('pricing.luxury.features.cancellation'),
      t('pricing.luxury.features.childSeat'),
      t('pricing.luxury.features.wifi'),
      t('pricing.luxury.features.concierge'),
      t('pricing.luxury.features.airport')
    ],
    pricing: {
      daily: 350,
      weekly: 2100,
      monthly: 8400
    },
    popular: false
  }
];

const Pricing = () => {
  const { t } = useTranslation();
  const [selectedDuration, setSelectedDuration] = useState('daily');
  const pricingPlans = getPricingPlans(t);

  const getDurationLabel = (duration) => {
    switch (duration) {
      case 'daily': return t('pricing.duration.daily');
      case 'weekly': return t('pricing.duration.weekly');
      case 'monthly': return t('pricing.duration.monthly');
      default: return t('pricing.duration.daily');
    }
  };

  const getDurationUnit = (duration) => {
    switch (duration) {
      case 'daily': return t('pricing.unit.daily');
      case 'weekly': return t('pricing.unit.weekly');
      case 'monthly': return t('pricing.unit.monthly');
      default: return t('pricing.unit.daily');
    }
  };

  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">{t('pricing.title')}</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            {t('pricing.subtitle')}
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {t('pricing.description')}
          </p>
        </div>

        {/* Duration Toggle */}
        <div className="mt-12 flex justify-center">
          <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            {['daily', 'weekly', 'monthly'].map((duration) => (
              <button
                key={duration}
                onClick={() => setSelectedDuration(duration)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  selectedDuration === duration
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {getDurationLabel(duration)}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-blue-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                  {t('pricing.popular')}
                </div>
              )}
              
              <div className="p-8">
                {/* Car Image */}
                <div className="mb-6">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>

                {/* Plan Info */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="mt-2 text-gray-500">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-extrabold text-gray-900">
                      ¥{plan.pricing[selectedDuration]}
                    </span>
                    <span className="ml-1 text-xl text-gray-500">
                      {getDurationUnit(selectedDuration)}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="h-5 w-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {t('pricing.bookNow')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-500">
            {t('pricing.additionalInfo')}
          </p>
          <div className="mt-6">
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              {t('pricing.viewTerms')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;