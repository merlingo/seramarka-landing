import React from 'react';
import { 
  FileText, 
  Search, 
  Shield, 
  Globe, 
  Award, 
  Users, 
  Clock, 
  CheckCircle 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Marka Tescil",
      description: "Markanızı Türkiye ve dünya genelinde tescil ettiriyoruz. Hızlı ve güvenilir süreç.",
      features: ["Türk Patent Kurumu", "Uluslararası Tescil", "Hızlı İşlem"]
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Marka Araştırması",
      description: "Detaylı marka araştırması ile benzer markalar hakkında kapsamlı rapor sunuyoruz.",
      features: ["Detaylı Analiz", "Risk Değerlendirmesi", "Ücretsiz Ön Araştırma"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Patent Başvurusu",
      description: "Buluşlarınızı patent ile koruma altına alıyoruz. Profesyonel danışmanlık hizmeti.",
      features: ["Faydalı Model", "Tasarım Tescil", "Patent Başvuru"]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Uluslararası Hizmetler",
      description: "Madrid Protokolü ile dünya genelinde marka koruması sağlıyoruz.",
      features: ["Madrid Protokolü", "AB Markası", "PCT Başvuru"]
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Marka Yenileme",
      description: "Mevcut markalarınızın yenileme işlemlerini zamanında gerçekleştiriyoruz.",
      features: ["Otomatik Hatırlatma", "Hızlı Yenileme", "Takip Sistemi"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Hukuki Danışmanlık",
      description: "Fikri mülkiyet hukuku konularında uzman avukat kadromuzla hizmet veriyoruz.",
      features: ["Dava Takibi", "İtiraz İşlemleri", "Hukuki Koruma"]
    }
  ];

  return (
    <section id="hizmetler" className="py-20 bg-periwinkle-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-space_cadet mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-xl text-space_cadet-700 max-w-3xl mx-auto">
            Fikri mülkiyet haklarınızı koruma konusunda ihtiyacınız olan tüm hizmetleri 
            tek çatı altında sunuyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-periwinkle-600"
            >
              <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg inline-block mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-space_cadet mb-4">
                {service.title}
              </h3>
              <p className="text-space_cadet-700 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-space_cadet-700">
                    <CheckCircle className="w-4 h-4 text-midnight_blue mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full mt-6 bg-midnight_blue text-white py-3 rounded-lg font-semibold hover:bg-midnight_blue-600 transition-colors">
                Detaylı Bilgi
              </button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-space_cadet mb-4">
              Nasıl Çalışıyoruz?
            </h3>
            <p className="text-lg text-space_cadet-700">
              4 basit adımda markanızı tescil ettiriyoruz
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Danışmanlık", desc: "Ücretsiz ön görüşme ve danışmanlık" },
              { step: "2", title: "Araştırma", desc: "Detaylı marka araştırması ve analiz" },
              { step: "3", title: "Başvuru", desc: "Resmi kurumlara başvuru işlemleri" },
              { step: "4", title: "Takip", desc: "Süreç takibi ve tescil tamamlama" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-midnight_blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-space_cadet mb-2">
                  {item.title}
                </h4>
                <p className="text-space_cadet-700 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;