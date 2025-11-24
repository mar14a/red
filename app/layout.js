export const metadata = {
  title: "Landing",
  description: "Landing page cargando datos desde JSONBin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
