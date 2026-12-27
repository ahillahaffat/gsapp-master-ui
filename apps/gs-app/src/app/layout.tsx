import './global.css';
import { LayoutClient } from './components/LayoutClient';

export const metadata = {
  title: 'Welcome to Geometrika ',
  description: 'Geometrika Staging Area',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen overflow-x-clip">
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
