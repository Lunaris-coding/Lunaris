import "./globals.css";
import Navbar from "@/app/src/components/Navbar";
import AiNode from "@/app/src/components/AiNode";

export const metadata = {
  title: "Lunaris-Coding | Software & Automatización",
  description:
    "Digitalización, automatización y desarrollo de software a medida para empresas en crecimiento.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
