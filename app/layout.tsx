import "./globals.css";

export const metadata = { title: "GoStyle Dashboard" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-emerald-50/40 text-slate-900">{children}</body>
    </html>
  );
}