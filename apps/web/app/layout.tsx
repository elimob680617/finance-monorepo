import '@/styles/globals.css';
import type { Metadata } from 'next';
import React, { JSX } from 'react';
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import QueryProvider from '@/providers/react-query-provider';

const inter = Inter({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-inter',
});

const yekan = localFont({
  src: [
    {
      path: '../public/fonts/yekan/IRANYekanWebThin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan/IRANYekanWebLight.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan/IRANYekanWebRegular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan/IRANYekanWebMedium.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan/IRANYekanWebBold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/yekan/IRANYekanWebBlack.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-yekan',
});

export const metadata: Metadata = {
  title: 'TSE Finance - Smart Financial Management',
  description: 'Take control of your finances with intelligent insights',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<JSX.Element> {
  return (
    <html lang="fa" dir="rtl" className={`dark ${inter.variable} ${yekan.variable}`}>
      <body className={`bg-secondary-900 text-sm antialiased lg:text-lg`}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
