export const metadata = {
  title: "Interview App",
  description: "Simple app for interview test",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
