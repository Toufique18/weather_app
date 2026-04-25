import "./globals.css";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}