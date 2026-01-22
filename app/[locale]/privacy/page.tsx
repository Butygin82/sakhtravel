'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Breadcrumbs from '@/components/breadcrumbs';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--c-bg)' }}>
      <Header />
      
      <Breadcrumbs
        items={[
          { label: 'Политика конфиденциальности' }
        ]}
      />

      <main className="container mx-auto px-4 py-12 lg:py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: 'var(--c-text)' }}>
            Политика конфиденциальности
          </h1>

          <div className="prose prose-lg" style={{ color: 'var(--c-text-2)' }}>
            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                1. Общие положения
              </h2>
              <p className="mb-4">
                Настоящая политика обработки персональных данных составлена в соответствии с требованиями 
                Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок 
                обработки персональных данных и меры по обеспечению безопасности персональных данных, 
                предпринимаемые ООО «СахТрэвел» (далее — Оператор).
              </p>
              <p className="mb-4">
                Оператор ставит своей важнейшей целью и условием осуществления своей деятельности соблюдение 
                прав и свобод человека и гражданина при обработке его персональных данных, в том числе защиты 
                прав на неприкосновенность частной жизни, личную и семейную тайну.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                2. Какие данные мы собираем
              </h2>
              <p className="mb-4">При использовании нашего сайта мы можем запрашивать следующие данные:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Имя и фамилия</li>
                <li>Номер телефона</li>
                <li>Адрес электронной почты</li>
                <li>Предпочтительный способ связи (WhatsApp, Telegram, звонок)</li>
                <li>Предпочтения по турам (даты, количество человек, направление)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                3. Цели обработки данных
              </h2>
              <p className="mb-4">Мы используем ваши данные для:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Связи с вами по вопросам подбора тура</li>
                <li>Оформления договора на туристические услуги</li>
                <li>Информирования об акциях и специальных предложениях (с вашего согласия)</li>
                <li>Улучшения качества обслуживания</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                4. Защита данных
              </h2>
              <p className="mb-4">
                Оператор принимает необходимые организационные и технические меры для защиты персональной 
                информации от неправомерного или случайного доступа, уничтожения, изменения, блокирования, 
                копирования, распространения, а также от иных неправомерных действий третьих лиц.
              </p>
              <p className="mb-4">
                Мы не передаём ваши данные третьим лицам без вашего согласия, за исключением случаев, 
                предусмотренных законодательством РФ.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                5. Ваши права
              </h2>
              <p className="mb-4">Вы имеете право:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Получить информацию о своих персональных данных</li>
                <li>Требовать исправления неточных данных</li>
                <li>Требовать удаления своих данных</li>
                <li>Отозвать согласие на обработку данных</li>
              </ul>
              <p className="mb-4">
                Для реализации своих прав вы можете связаться с нами по email: 
                <a href="mailto:info@sakhtravel.ru" className="underline" style={{ color: 'var(--c-primary)' }}> info@sakhtravel.ru</a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--c-text)' }}>
                6. Контактная информация
              </h2>
              <p className="mb-4">
                <strong>ООО «СахТрэвел»</strong><br />
                Реестр туроператоров: РТО 022173<br />
                Email: <a href="mailto:info@sakhtravel.ru" className="underline" style={{ color: 'var(--c-primary)' }}>info@sakhtravel.ru</a><br />
                Телефон: <a href="tel:+79241234567" className="underline" style={{ color: 'var(--c-primary)' }}>+7 924 123-45-67</a>
              </p>
            </section>

            <section className="mb-8">
              <p className="text-sm" style={{ color: 'var(--c-text-muted)' }}>
                Дата последнего обновления: 12 января 2026 года
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
