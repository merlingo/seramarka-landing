import React from 'react';
import { Scale, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-jet text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-midnight_blue p-2 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">SERA MARKA</h3>
                <p className="text-sm text-periwinkle-700">Marka Vekil Ofisi</p>
              </div>
            </div>
            <p className="text-periwinkle-700 mb-6 leading-relaxed">
              15 yıllık deneyimimizle fikri mülkiyet haklarınızı koruma konusunda 
              güvenilir çözümler sunuyoruz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-space_cadet p-2 rounded-lg hover:bg-midnight_blue transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-space_cadet p-2 rounded-lg hover:bg-midnight_blue transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-space_cadet p-2 rounded-lg hover:bg-midnight_blue transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-space_cadet p-2 rounded-lg hover:bg-midnight_blue transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Hizmetlerimiz</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Marka Tescil
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Patent Başvuru
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Marka Araştırması
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Uluslararası Hizmetler
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Hukuki Danışmanlık
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Marka Yenileme
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Hızlı Linkler</h4>
            <ul className="space-y-3">
              <li>
                <a href="#anasayfa" className="text-periwinkle-700 hover:text-white transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="text-periwinkle-700 hover:text-white transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#hizmetler" className="text-periwinkle-700 hover:text-white transition-colors">
                  Hizmetler
                </a>
              </li>
              <li>
                <a href="#referanslar" className="text-periwinkle-700 hover:text-white transition-colors">
                  Referanslar
                </a>
              </li>
              <li>
                <a href="#iletisim" className="text-periwinkle-700 hover:text-white transition-colors">
                  İletişim
                </a>
              </li>
              <li>
                <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                  Gizlilik Politikası
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">İletişim</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-periwinkle mt-1 flex-shrink-0" />
                <div className="text-periwinkle-700 text-sm">
                  Maslak Mahallesi, Büyükdere Caddesi<br />
                  No: 123, Kat: 5, Sarıyer/İstanbul
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-periwinkle flex-shrink-0" />
                <div className="text-periwinkle-700 text-sm">
                  +90 212 XXX XX XX
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-periwinkle flex-shrink-0" />
                <div className="text-periwinkle-700 text-sm">
                  info@seramarka.com
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <button className="bg-midnight_blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-midnight_blue-600 transition-colors w-full">
                Ücretsiz Danışmanlık
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-space_cadet">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-periwinkle-700 text-sm mb-4 md:mb-0">
              © 2024 Sera Marka. Tüm hakları saklıdır.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                Gizlilik Politikası
              </a>
              <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                Kullanım Şartları
              </a>
              <a href="#" className="text-periwinkle-700 hover:text-white transition-colors">
                Çerez Politikası
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;