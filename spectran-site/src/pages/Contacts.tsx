import type { ReactNode } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { company } from '../site';

export function Contacts() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Контакты</h1>
      {company.demoContacts && (
        <p className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
          Здесь указаны демонстрационные контактные данные.
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <address className="space-y-6 rounded-2xl border border-gray-100 bg-white p-8 not-italic">
          <ContactGroup icon={MapPin} title="Адрес">
            <p>{company.address}</p>
          </ContactGroup>
          <ContactGroup icon={Phone} title="Телефоны">
            <ul className="space-y-1">
              {company.phones.map(({ display, value, label }) => (
                <li key={value}>
                  {company.demoContacts ? display : <a className="underline" href={'tel:' + value}>{display}</a>}
                  {' · '}{label}
                </li>
              ))}
            </ul>
          </ContactGroup>
          <ContactGroup icon={Mail} title="Электронная почта">
            <ul className="space-y-1">
              {company.emails.map(email => (
                <li key={email}>
                  {company.demoContacts ? email : <a className="underline" href={'mailto:' + email}>{email}</a>}
                </li>
              ))}
            </ul>
          </ContactGroup>
          <ContactGroup icon={Clock} title="Режим работы">
            {company.openingHours.map(hours => <p key={hours}>{hours}</p>)}
          </ContactGroup>
        </address>

        {!company.demoContacts && company.mapUrl && (
          <iframe
            title="Адрес компании на карте"
            src={company.mapUrl}
            loading="lazy"
            allowFullScreen
            className="h-96 w-full rounded-2xl border border-gray-200 bg-gray-100 lg:h-full"
          />
        )}
      </div>
    </div>
  );
}

function ContactGroup({ icon: Icon, title, children }: {
  icon: typeof MapPin;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex gap-4">
      <div className="h-fit rounded-lg bg-blue-100 p-3 text-blue-700">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <div className="min-w-0 space-y-1 break-words text-gray-600">
        <h2 className="font-semibold text-gray-900">{title}</h2>
        {children}
      </div>
    </section>
  );
}
