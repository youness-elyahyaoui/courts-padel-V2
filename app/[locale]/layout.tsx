import type { ReactNode } from "react";
import WhatsAppButton from "@/components/whatsapp-button";
import { Suspense } from "react";
import QuoteModal from "@/components/quote-modal";
import ContactForm from "@/components/contact-form";

import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "../../i18n/routing";

import "../globals.css";
import Footer from "@/layout/footer";
import Navbar from "@/layout/navbar";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

 return (
  <html lang={locale}>
    <body>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <WhatsAppButton />
        
        <QuoteModal>
          {/* <Suspense fallback={null}>
            <ContactForm />
          </Suspense> */}
          <p>TEST FORM</p>
        </QuoteModal>
      </NextIntlClientProvider>
    </body>
  </html>
);
}