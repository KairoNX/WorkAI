import Link from "next/link";
import { Logo } from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Left side - Matching landing page style */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden border-r">
        {/* Radial gradient backgrounds - same as hero */}
        <div
          aria-hidden
          className="absolute inset-0 isolate opacity-65"
        >
          <div className="w-140 h-320 -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="h-320 absolute left-0 top-0 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="h-320 -translate-y-87.5 absolute left-0 top-0 w-60 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        </div>

        {/* Dotted pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.4]"
          viewBox="0 0 120 60"
        >
          {Array.from({ length: 40 }).map((_, row) =>
            Array.from({ length: 80 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 1.5 + 0.75}
                cy={row * 1.5 + 0.75}
                r="0.15"
                fill="currentColor"
                className="text-foreground/20"
              />
            ))
          )}
        </svg>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 h-full w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          {/* Main content */}
          <div className="max-w-md">
            <p className="text-muted-foreground text-sm mb-4">Welcome to</p>
            <h1 className="text-4xl font-bold md:text-5xl mb-6">
              Modern Solutions for Customer Engagement
            </h1>
            <p className="text-muted-foreground text-lg">
              Highly customizable components for building modern websites and applications that look and feel the way you mean it.
            </p>
          </div>

          {/* Stats - matching features section style */}
          <div className="flex items-center gap-12">
            <div>
              <p className="text-3xl font-bold">10x</p>
              <p className="text-muted-foreground text-sm mt-1">Faster Response</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-3xl font-bold">85%</p>
              <p className="text-muted-foreground text-sm mt-1">Tasks Automated</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-muted-foreground text-sm mt-1">Always Working</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-12">
            <Link href="/" className="flex items-center space-x-2">
              <Logo />
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
