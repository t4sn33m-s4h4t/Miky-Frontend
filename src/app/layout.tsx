import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ClientProvider from "../../HOC/ClientProvider";

const font = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['latin']
})
export const metadata: Metadata = {
  title: "Miky - Pet Media",
  description: "Miky - Pet Media Webapp is a social media platform for your pet.",
  metadataBase: new URL("https://miky-frontend.vercel.app"),
  openGraph: {
    title: "Miky - Pet Media",
    description: "Miky - Pet Media Webapp is a social media platform for your pet.",
    url: "https://miky-frontend.vercel.app",
    siteName: "Miky",
    type: "website",
    images: [
      {
        url: "https://raw.githubusercontent.com/t4sn33m-s4h4t/Miky-Frontend/main/ss.png",
        width: 1919,
        height: 943,
        alt: "Miky - Pet Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miky - Pet Media",
    description: "Miky - Pet Media Webapp is a social media platform for your pet.",
    images: ["https://raw.githubusercontent.com/t4sn33m-s4h4t/Miky-Frontend/main/ss.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased`}
      >

        <ClientProvider>
          {children}
          <Toaster />
        </ClientProvider>


      </body>
    </html>
  );
}
