import React from 'react';
import { Target, Eye, Award, Users, Clock, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="hakkimizda" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-space_cadet mb-6">
              Sera Marka Hakkında
            </h2>
            <p className="text-lg text-space_cadet-700 mb-8 leading-relaxed">
              2008 yılından bu yana fikri mülkiyet hukuku alanında faaliyet gösteren 
              Sera Marka, binlerce başarılı marka tescil işlemi ile sektörde öncü 
              konumdadır. Uzman kadromuz ve modern teknoloji altyapımızla müşterilerimize 
              en kaliteli hizmeti sunmaktayız.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-periwinkle-900 rounded-lg">
                <div className="text-3xl font-bold text-midnight_blue mb-2">5000+</div>
                <div className="text-sm text-space_cadet-700">Başarılı Tescil</div>
              </div>
              <div className="text-center p-4 bg-periwinkle-900 rounded-lg">
                <div className="text-3xl font-bold text-midnight_blue mb-2">15</div>
                <div className="text-sm text-space_cadet-700">Yıl Deneyim</div>
              </div>
              <div className="text-center p-4 bg-periwinkle-900 rounded-lg">
                <div className="text-3xl font-bold text-midnight_blue mb-2">50+</div>
                <div className="text-sm text-space_cadet-700">Ülke Deneyimi</div>
              </div>
              <div className="text-center p-4 bg-periwinkle-900 rounded-lg">
                <div className="text-3xl font-bold text-midnight_blue mb-2">%98</div>
                <div className="text-sm text-space_cadet-700">Başarı Oranı</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-midnight_blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-space_cadet">Uzman Kadro</h4>
                  <p className="text-space_cadet-700 text-sm">Alanında uzman avukat ve marka vekilleri</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-midnight_blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-space_cadet">Hızlı Hizmet</h4>
                  <p className="text-space_cadet-700 text-sm">En kısa sürede başvuru ve tescil işlemleri</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Globe className="w-6 h-6 text-midnight_blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-space_cadet">Uluslararası Hizmet</h4>
                  <p className="text-space_cadet-700 text-sm">Dünya genelinde marka koruma hizmetleri</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            {/* Mission */}
            <div className="bg-gradient-to-r from-midnight_blue to-midnight_blue-600 text-white p-8 rounded-xl">
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">Misyonumuz</h3>
              </div>
              <p className="leading-relaxed">
                Müşterilerimizin fikri mülkiyet haklarını en etkili şekilde koruyarak, 
                iş dünyasında güvenli ve sürdürülebilir büyüme sağlamalarına katkıda bulunmak.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-r from-periwinkle to-periwinkle-600 text-space_cadet p-8 rounded-xl">
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">Vizyonumuz</h3>
              </div>
              <p className="leading-relaxed">
                Türkiye'nin en güvenilir ve yenilikçi fikri mülkiyet danışmanlık firması 
                olarak, uluslararası arenada da tanınan bir marka olmak.
              </p>
            </div>

            {/* Values */}
            <div className="bg-periwinkle-900 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-space_cadet mb-6">Değerlerimiz</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg inline-block mb-2">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="font-semibold text-space_cadet">Güvenilirlik</div>
                </div>
                <div className="text-center">
                  <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg inline-block mb-2">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="font-semibold text-space_cadet">Kalite</div>
                </div>
                <div className="text-center">
                  <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg inline-block mb-2">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="font-semibold text-space_cadet">Hız</div>
                </div>
                <div className="text-center">
                  <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg inline-block mb-2">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="font-semibold text-space_cadet">Yenilikçilik</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;