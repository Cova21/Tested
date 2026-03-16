import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Экзамен — Билет',
  description: 'Экзаменационные вопросы и практические задания',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
