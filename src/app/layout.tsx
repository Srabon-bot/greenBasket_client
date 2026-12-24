import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { InitialLoader } from "@/components/layout/InitialLoader";

const balooDa2 = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GreenBasket — Smart Grocery Marketplace",
    template: "%s · GreenBasket",
  },
  description:
    "Browse Dhaka neighbourhood grocery stores, compare prices chalked on the board, and get fresh groceries delivered — cash on delivery or online.",
  applicationName: "GreenBasket",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1e6cb" },
    { media: "(prefers-color-scheme: dark)", color: "#15182b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${balooDa2.variable} ${hindSiliguri.variable}`}
    >
      <body>
        {/* Apply the saved Bazar Raat theme before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('gb-bazar-theme')==='light')document.documentElement.dataset.theme='light';if(localStorage.getItem('gb-lang')==='bn'){document.documentElement.dataset.lang='bn';document.documentElement.lang='bn'}}catch(e){}",
          }}
        />
        <Providers>
          <InitialLoader />
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <Navbar />
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
          <Footer />
          <AssistantWidget />
        </Providers>
      </body>
    </html>
  );
}
