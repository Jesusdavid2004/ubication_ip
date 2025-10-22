import "./globals.css";

export const metadata = {
  title: "Run Tracker",
  description: "UI demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
