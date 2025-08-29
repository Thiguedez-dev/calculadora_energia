"use client"

const AppHeader = () => (
  <header className="bg-card border-b shadow-sm">
    <div className="container mx-auto px-8 py-4">
      <div className="flex items-center justify-start space-x-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 text-primary"
        >
          <defs>
            <linearGradient id="zap-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--ring))" />
            </linearGradient>
          </defs>
          <path
            d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
            fill="url(#zap-gradient)"
            stroke="hsl(var(--primary) / 0.5)"
          />
        </svg>
        <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground">
          ContaFlex
        </h1>
      </div>
    </div>
  </header>
);

export default AppHeader;
