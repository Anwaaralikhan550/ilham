import "./globals.css";

export const metadata = {
  title: "Ilham Creatives | Creative Agency & Production Studio",
  description:
    "A cinematic Ilham Creatives experience built around strategy, production, immersive visuals, and modern digital execution.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&family=Montserrat:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background font-body text-on-surface selection:bg-primary selection:text-on-primary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
