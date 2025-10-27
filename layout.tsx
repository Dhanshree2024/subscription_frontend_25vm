import type { Metadata } from "next";
import { Toaster } from "@/app/(common)/(components)/(models)/sonner";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/app/(common)/org-settings/OrgSettingsContext";
import SideBarComponent from "@/app/(common)/(components)/SideBar";
import { useTheme, ThemeProvider } from "@/app/(common)/(components)/ThemeProvider";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* <SettingsProvider> */}
          {/* <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50"> */}
            {/* <SideBarComponent>
            </SideBarComponent> */}
            {/* <div className="ml-64 flex flex-col min-h-screen">
              <main className="flex-1 p-6"> */}
              <ThemeProvider>
                {children}
              </ThemeProvider>
              {/* </main>
            </div> */}
            <Toaster position="bottom-right" />
          {/* </div> */}
        {/* </SettingsProvider> */}
      </body>
    </html>
  );
}
