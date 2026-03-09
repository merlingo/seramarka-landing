import React, { useState } from 'react';
import { Shield, Award, Users, Clock } from 'lucide-react';

const Hero = () => {
  const [brandName, setBrandName] = useState('');
  const [brandClass, setBrandClass] = useState('');

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = '905333933828'; // 0533 393 38 28

    const parts = [
      brandName ? `Marka adı: ${brandName}` : '',
      brandClass ? `Sınıf: ${brandClass}` : '',
    ].filter(Boolean);

    const message =
      parts.length > 0
        ? `Merhaba, web sitenizden hızlı marka sorgulama talebi gönderiyorum.\n\n${parts.join(
            '\n'
          )}`
        : 'Merhaba, web sitenizden hızlı marka sorgulama talebi gönderiyorum.';

    const url =
      'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message);

    window.open(url, '_blank');
  };

  return (
    <section id="anasayfa" className="bg-gradient-to-br from-midnight_blue via-midnight_blue-600 to-midnight_blue-700 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Markanızı
              <span className="text-periwinkle block">Güvence Altına</span>
              Alın
            </h1>
            <p className="text-xl mb-8 text-periwinkle-800 leading-relaxed">
              Sera Marka olarak, 15 yıllık deneyimimizle marka tescil, patent başvuru ve 
              fikri mülkiyet haklarınızı koruma konusunda profesyonel hizmet sunuyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-periwinkle text-midnight_blue px-8 py-4 rounded-lg font-semibold hover:bg-periwinkle-600 transition-colors">
                Ücretsiz Marka Araştırması
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-midnight_blue transition-colors">
                Hizmetlerimizi İnceleyin
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-midnight_blue-800 p-3 rounded-lg inline-block mb-2">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">5000+</div>
                <div className="text-sm text-periwinkle-700">Başarılı Tescil</div>
              </div>
              <div className="text-center">
                <div className="bg-midnight_blue-800 p-3 rounded-lg inline-block mb-2">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">15</div>
                <div className="text-sm text-periwinkle-700">Yıl Deneyim</div>
              </div>
              <div className="text-center">
                <div className="bg-midnight_blue-800 p-3 rounded-lg inline-block mb-2">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">2500+</div>
                <div className="text-sm text-periwinkle-700">Mutlu Müşteri</div>
              </div>
              <div className="text-center">
                <div className="bg-midnight_blue-800 p-3 rounded-lg inline-block mb-2">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">Hafta içi</div>
                <div className="text-sm text-periwinkle-700">Destek</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="bg-white rounded-xl p-6 shadow-2xl text-midnight_blue">
                <h3 className="text-midnight_blue text-xl font-bold mb-4">Hızlı Marka Sorgulama</h3>
                <form className="space-y-4" onSubmit={handleQuickSearchSubmit}>
                  <input
                    type="text"
                    placeholder="Marka adınızı girin"
                    className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                  <select
                    className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                    value={brandClass}
                    onChange={(e) => setBrandClass(e.target.value)}
                  >
                    <option value="">Sınıf Seçiniz</option>
                    <option value="Sınıf 1-10">Sınıf 1-10</option>
                    <option value="Sınıf 11-20">Sınıf 11-20</option>
                    <option value="Sınıf 21-30">Sınıf 21-30</option>
                    <option value="Sınıf 31-45">Sınıf 31-45</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-midnight_blue text-white py-3 rounded-lg font-semibold hover:bg-midnight_blue-600 transition-colors"
                  >
                    Ücretsiz Sorgula
                  </button>
                </form>
                <p className="text-sm text-midnight_blue mt-4 text-center">
                  * Sorgulamalar tamamen ücretsizdir
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;