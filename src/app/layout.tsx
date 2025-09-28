import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://bestqrcard.com/" />
      </head>
      <body>{children}</body>
    </html>
  );
}
