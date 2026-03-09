import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle 
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Ücretsiz Danışmanlık Talebi - ${formData.subject || 'Genel'}`
    );

    const bodyLines = [
      `Ad Soyad: ${formData.name}`,
      `Telefon: ${formData.phone}`,
      `E-posta: ${formData.email}`,
      `Konu: ${formData.subject || 'Belirtilmedi'}`,
      '',
      'Mesaj:',
      formData.message || '',
    ];

    const body = encodeURIComponent(bodyLines.join('\n'));

    window.location.href = `mailto:info@seramarka.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="iletisim" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-space_cadet mb-4">
            İletişim
          </h2>
          <p className="text-xl text-space_cadet-700 max-w-3xl mx-auto">
            Marka tescil ve fikri mülkiyet konularında ücretsiz danışmanlık için 
            bizimle iletişime geçin.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-space_cadet mb-8">
              İletişim Bilgileri
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-space_cadet mb-1">Adres</h4>
                  <p className="text-space_cadet-700">
                    Allure Tower, Civan Sokak<br />
                    34437 İstanbul
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-space_cadet mb-1">Telefon</h4>
                  <p className="text-space_cadet-700">
                    0212 809 92 00<br />
                    0533 393 38 28
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-space_cadet mb-1">E-posta</h4>
                  <p className="text-space_cadet-700">
                    info@seramarka.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-periwinkle-800 text-midnight_blue p-3 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-space_cadet mb-1">Çalışma Saatleri</h4>
                  <p className="text-space_cadet-700">
                    Pazartesi - Cuma: 09:30 - 17:30<br />
                    Cumartesi - Pazar: Kapalı
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Benefits */}
            <div className="mt-12 bg-periwinkle-900 rounded-xl p-6">
              <h4 className="font-bold text-space_cadet mb-4">Neden Sera Marka?</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-midnight_blue" />
                  <span className="text-space_cadet-700">Ücretsiz ön danışmanlık</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-midnight_blue" />
                  <span className="text-space_cadet-700">15 yıllık deneyim</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-midnight_blue" />
                  <span className="text-space_cadet-700">%98 başarı oranı</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-midnight_blue" />
                  <span className="text-space_cadet-700">Hızlı ve güvenilir hizmet</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-periwinkle-900 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-space_cadet mb-6">
                Ücretsiz Danışmanlık Formu
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-space_cadet-700 mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                      placeholder="Adınızı ve soyadınızı girin"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-space_cadet-700 mb-2">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                      placeholder="Telefon numaranızı girin"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-space_cadet-700 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                    placeholder="E-posta adresinizi girin"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-space_cadet-700 mb-2">
                    Konu *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent"
                  >
                    <option value="">Konu seçiniz</option>
                    <option value="marka-tescil">Marka Tescil</option>
                    <option value="patent-basvuru">Patent Başvuru</option>
                    <option value="marka-arastirma">Marka Araştırması</option>
                    <option value="uluslararasi">Uluslararası Hizmetler</option>
                    <option value="hukuki-danismanlik">Hukuki Danışmanlık</option>
                    <option value="diger">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-space_cadet-700 mb-2">
                    Mesajınız *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-periwinkle-400 rounded-lg focus:ring-2 focus:ring-midnight_blue focus:border-transparent resize-none"
                    placeholder="Detaylı mesajınızı yazın..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-midnight_blue text-white py-4 rounded-lg font-semibold hover:bg-midnight_blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Ücretsiz Danışmanlık Talep Et</span>
                </button>
              </form>

              <p className="text-sm text-space_cadet-600 mt-4 text-center">
                * Tüm danışmanlık hizmetlerimiz tamamen ücretsizdir
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;