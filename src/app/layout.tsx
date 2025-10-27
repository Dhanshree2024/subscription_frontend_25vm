import { Toaster } from "./(common)/(components)/(models)/sonner";
import "./globals.css";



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
                {children}
              {/* </main>
            </div> */}
            <Toaster position="bottom-right" />
          {/* </div> */}
        {/* </SettingsProvider> */}
      </body>
    </html>
  );
}
