import "./globals.css";

export const metadata = {
  title: "DataVista Solutions | Certificate Verification",
  description: "Verify certificates issued by DataVista Solutions",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
