import "./globals.css";

export const metadata = {
  title: "Akshay Pujeri | IT Support & Network Engineer",
  description:
    "Entry-level IT support and network engineer in Bengaluru. Troubleshooting, IPSec VPN, Windows, Linux and security fundamentals.",
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
