import React from 'react';
import { Star, Quote } from 'lucide-react';

const References = () => {
  const testimonials = [
    {
      name: "Ahmet Yılmaz",
      company: "TechStart A.Ş.",
      text: "Sera Marka ile çalışmak harika bir deneyimdi. Marka tescil sürecimizi çok hızlı ve profesyonel bir şekilde tamamladılar. Kesinlikle tavsiye ederim.",
      rating: 5
    },
    {
      name: "Elif Kaya",
      company: "Kaya Tekstil",
      text: "15 yıldır farklı firmalarla çalıştık ama Sera Marka kadar güvenilir ve hızlı hizmet veren başka bir firma görmedik. Teşekkürler.",
      rating: 5
    },
    {
      name: "Mehmet Demir",
      company: "Demir Gıda",
      text: "Uluslararası marka tescil işlemlerimizde bize çok yardımcı oldular. Süreç boyunca sürekli bilgilendirildik. Mükemmel hizmet.",
      rating: 5
    }
  ];

  const clients = [
    "TechStart A.Ş.", "Kaya Tekstil", "Demir Gıda", "Yılmaz İnşaat", 
    "Özkan Otomotiv", "Şahin Elektronik", "Aydın Mobilya", "Çelik Makina",
    "Doğan Turizm", "Arslan Lojistik", "Kartal Enerji", "Aslan Tarım"
  ];

  return (
    <section id="referanslar" className="py-20 bg-periwinkle-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-space_cadet mb-4">
            Müşteri Referansları
          </h2>
          <p className="text-xl text-space_cadet-700 max-w-3xl mx-auto">
            Binlerce mutlu müşterimizin görüşleri ve deneyimleri
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-periwinkle fill-current" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-periwinkle-700 mb-4" />
              <p className="text-space_cadet-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <div className="font-semibold text-space_cadet">{testimonial.name}</div>
                <div className="text-sm text-space_cadet-700">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center text-space_cadet mb-8">
            Güvenilir Referanslarımız
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="bg-periwinkle-900 rounded-lg p-4 text-center hover:bg-periwinkle-800 transition-colors"
              >
                <div className="text-sm font-medium text-space_cadet-700">
                  {client}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-midnight_blue mb-2">5000+</div>
            <div className="text-space_cadet-700">Başarılı Tescil</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-midnight_blue mb-2">2500+</div>
            <div className="text-space_cadet-700">Mutlu Müşteri</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-midnight_blue mb-2">%98</div>
            <div className="text-space_cadet-700">Başarı Oranı</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-midnight_blue mb-2">15</div>
            <div className="text-space_cadet-700">Yıl Deneyim</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default References;