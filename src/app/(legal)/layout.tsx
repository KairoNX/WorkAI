import { HeroHeader } from "@/components/header";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark min-h-screen bg-background">
      <HeroHeader />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        {children}
      </main>
    </div>
  );
}
