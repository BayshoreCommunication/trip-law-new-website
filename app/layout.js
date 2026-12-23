import Footer from "@/components/Footer";
import MainNavbar from "@/components/MainNavbar";
import ScrollToTop from "@/components/shared/ScrollToTop";
import { mulish } from "@/lib/fonts";
import "./globals.css";
import { Providers } from "./providers";

export const metadata = {
  metadataBase: new URL("https://www.trip-law.com"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={mulish.className}>
        <Providers>
          <div className="overflow-x-clip text-black bg-white">
            <MainNavbar />
            {children}
            <Footer />
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
