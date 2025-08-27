import React from 'react';
import { useTranslation } from 'react-i18next';

const getLinks = (t) => [
  {
    category: t('footer.services.title'),
    items: [t('footer.services.rental'), t('footer.services.lease'), t('footer.services.corporate'), t('footer.services.airport')],
  },
  {
    category: t('footer.support.title'),
    items: [t('footer.support.pricing'), t('footer.support.help'), t('footer.support.contact'), t('footer.support.roadside')],
  },
  {
    category: t('footer.company.title'),
    items: [t('footer.company.about'), t('footer.company.locations'), t('footer.company.careers'), t('footer.company.news'), t('footer.company.partners')],
  },
  {
    category: t('footer.legal.title'),
    items: [t('footer.legal.terms'), t('footer.legal.privacy'), t('footer.legal.insurance')],
  },
];

const Footer = () => {
  const { t } = useTranslation();
  const links = getLinks(t);
  const socialLinks = [
    { name: 'Twitter', href: '#', icon: (props) => <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg> },
    { name: 'GitHub', href: '#', icon: (props) => <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg> },
  ];

  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <div className="flex items-center">
                <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span className="ml-2 text-xl font-bold text-white">Car Home Riyadh</span>
            </div>
            <p className="text-gray-400 text-base">{t('footer.description')}</p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-gray-300">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{links[0].category}</h3>
                <ul className="mt-4 space-y-4">
                  {links[0].items.map((item) => <li key={item}><a href="#" className="text-base text-gray-400 hover:text-white">{item}</a></li>)}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{links[1].category}</h3>
                <ul className="mt-4 space-y-4">
                  {links[1].items.map((item) => <li key={item}><a href="#" className="text-base text-gray-400 hover:text-white">{item}</a></li>)}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{links[2].category}</h3>
                <ul className="mt-4 space-y-4">
                  {links[2].items.map((item) => <li key={item}><a href="#" className="text-base text-gray-400 hover:text-white">{item}</a></li>)}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">{links[3].category}</h3>
                <ul className="mt-4 space-y-4">
                  {links[3].items.map((item) => <li key={item}><a href="#" className="text-base text-gray-400 hover:text-white">{item}</a></li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;