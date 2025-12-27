import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Work AI - AI-Powered Work Automation",
  description: "Tell Work AI what you do, connect your tools, and let AI workers handle your repetitive tasks automatically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        cssLayerName: "clerk",
        layout: {
          socialButtonsVariant: "blockButton",
          socialButtonsPlacement: "bottom",
        },
        variables: {
          colorPrimary: "oklch(0.205 0 0)",
          colorBackground: "oklch(1 0 0)",
          colorText: "oklch(0.145 0 0)",
          colorInputBackground: "oklch(1 0 0)",
          colorInputText: "oklch(0.145 0 0)",
          colorTextSecondary: "oklch(0.556 0 0)",
          borderRadius: "0.625rem",
          fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
        },
        elements: {
          rootBox: "w-full",
          cardBox: "shadow-none w-full",
          card: "shadow-none border-0 w-full p-0",
          headerTitle: "text-foreground text-2xl font-bold",
          headerSubtitle: "text-muted-foreground",
          formButtonPrimary:
            "bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl h-10 font-medium",
          socialButtonsBlockButton:
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-xl h-10 font-normal transition-colors",
          socialButtonsBlockButtonText: "font-normal",
          formFieldInput:
            "border-input bg-background rounded-lg focus:border-ring focus:ring-ring/50 focus:ring-2",
          formFieldLabel: "text-foreground font-medium text-sm",
          footerActionLink:
            "text-foreground hover:text-muted-foreground font-medium",
          dividerLine: "bg-border",
          dividerText: "text-muted-foreground text-sm",
          identityPreviewEditButton: "text-foreground",
          formFieldInputShowPasswordButton: "text-muted-foreground",
          otpCodeFieldInput: "border-input rounded-lg",
          footer: "bg-transparent",
          footerAction: "text-muted-foreground",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
