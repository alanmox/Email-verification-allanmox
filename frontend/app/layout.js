import "./globals.css";

export const metadata = {
  title: "ALLANTECH Authentication",
  description: "Authentication system with email verification and password recovery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="app-body">
        <div className="app-root">{children}</div>
      </body>
    </html>
  );
}
