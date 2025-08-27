import React from 'react';
import { useTranslation } from 'react-i18next';

const getTestimonials = (t) => [
  {
    quote: t('testimonials.testimonial1.quote'),
    author: t('testimonials.testimonial1.author'),
    title: t('testimonials.testimonial1.title'),
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    quote: t('testimonials.testimonial2.quote'),
    author: t('testimonials.testimonial2.author'),
    title: t('testimonials.testimonial2.title'),
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
];

const Testimonials = () => {
  const { t } = useTranslation();
  const testimonials = getTestimonials(t);
  
  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            {t('testimonials.subtitle')}
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.author} className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-lg text-gray-700">"{testimonial.quote}"</p>
              <footer className="mt-6 flex items-center">
                <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={testimonial.author} />
                <div className="ml-4">
                  <div className="text-base font-medium text-gray-900">{testimonial.author}</div>
                  <div className="text-base text-gray-500">{testimonial.title}</div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;