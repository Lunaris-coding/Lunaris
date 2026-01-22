import "./globals.css";

export const metadata = {
  title: "Lunaris-Coding",
  description: "Traemos tus metas y aspiraciones a la realidad",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
