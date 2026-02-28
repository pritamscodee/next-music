

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <>
  <h1> Inner layout items </h1>
  {children}
  
  
  </>
  );
}
