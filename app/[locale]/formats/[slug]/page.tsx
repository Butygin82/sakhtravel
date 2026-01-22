'use client';

import { useParams, useRouter } from 'next/navigation';
import { getTravelFormatBySlug } from '@/lib/travel-data';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Star, MapPin, Clock, Users, Baby, Mountain, Fish, Crown, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Breadcrumbs from '@/components/breadcrumbs';

const iconMap = {
  Users,
  Baby,
  Mountain,
  Fish,
  Crown,
  Briefcase
};

const colorMap = {
  blue: 'bg-ocean',
  green: 'from-green-600 to-green-800',
  orange: 'bg-ocean',
  cyan: 'from-cyan-600 to-cyan-800',
  purple: 'from-purple-600 to-purple-800',
  indigo: 'from-indigo-600 to-indigo-800'
};

const badgeColorMap = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  orange: 'bg-ocean',
  cyan: 'bg-cyan-500',
  purple: 'bg-purple-500',
  indigo: 'bg-indigo-500'
};

export default function FormatPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const format = getTravelFormatBySlug(slug);
  const [formData, setFormData] = useState({ name: '', contact: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  if (!format) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Формат не найден</h1>
          <Button onClick={() => router.push('/#styles')}>
            Вернуться к выбору форматов
          </Button>
        </div>
      </div>
    );
  }

  const Icon = iconMap[format.icon as keyof typeof iconMap];
  const gradientClass = colorMap[format.color as keyof typeof colorMap];
  const badgeClass = badgeColorMap[format.color as keyof typeof badgeColorMap];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Имитация отправки
    await new Promise(resolve => setTimeout(resolve, 1000));
    setFormStatus('success');
    setTimeout(() => {
      setFormStatus('idle');
      setFormData({ name: '', contact: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <Breadcrumbs 
        items={[
          { label: 'Форматы отдыха', href: '/#styles' },
          { label: format.title }
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={format.bgImage}
            alt={format.title}
            fill
            className="object-cover"
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${gradientClass} opacity-80`} />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-4 ${badgeClass} rounded-2xl`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-white mb-2">{format.title}</h1>
                <p className="text-xl text-white/90">{format.subtitle}</p>
              </div>
            </div>
            <p className="text-lg text-white/80 mb-6">{format.hint}</p>
          </motion.div>
        </div>
      </section>

      {/* Description & Badges */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-accent/80 mb-8 leading-relaxed">
              {format.description}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-white">
                <Users className="w-4 h-4 mr-2" />
                {format.targetAudience}
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-white">
                <Star className="w-4 h-4 mr-2" />
                {format.comfortLevel}
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-white">
                <Check className="w-4 h-4 mr-2" />
                {format.inclusion}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-accent mb-8">Преимущества</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {format.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted"
                >
                  <div className={`${badgeClass} rounded-full p-1.5 mt-0.5`}>
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-accent">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tours */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-accent mb-4 text-center">
            Доступные туры
          </h2>
          <p className="text-center text-accent/70 mb-12 max-w-2xl mx-auto">
            Подобрали для вас лучшие маршруты в этом формате
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {format.tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      className="object-cover"
                    />
                    <div className={`absolute top-4 right-4 ${badgeClass} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {tour.price}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-accent mb-2">{tour.title}</h3>
                    <div className="flex items-center gap-2 text-accent/60 mb-4">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{tour.duration}</span>
                    </div>
                    
                    <div className="space-y-2 flex-1">
                      {tour.included.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-accent/70">
                          <Check className={`w-4 h-4 ${badgeClass.replace('bg-', 'text-')} flex-shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-accent mb-12 text-center">
            Отзывы гостей
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {format.reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-accent/80 mb-4 leading-relaxed italic">
                    «{review.text}»
                  </p>
                  <p className="text-sm font-semibold text-accent">{review.author}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section className="py-16 bg-gradient-to-br from-primary via-primary-dark to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-4">
                {format.ctaText}
              </h2>
              <p className="text-white/90 mb-8">
                Ответим в рабочее время за 30 минут. Программу пришлём в течение 24 часов.
              </p>

              {formStatus === 'success' ? (
                <Card className="p-8 bg-white">
                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${badgeClass} rounded-full mb-4`}>
                      <Check className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-accent mb-2">
                      Заявка принята!
                    </h3>
                    <p className="text-accent/70">
                      Мы свяжемся с вами в ближайшее время
                    </p>
                  </div>
                </Card>
              ) : (
                <Card className="p-8 bg-white">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Ваше имя"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-accent/20 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Телефон или email"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-accent/20 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <Button
                      type="submit"
                      className={`w-full ${badgeClass} hover:opacity-90 text-white text-lg py-6`}
                    >
                      Отправить заявку
                    </Button>
                    <p className="text-xs text-accent/60 text-center">
                      Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                    </p>
                  </form>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
