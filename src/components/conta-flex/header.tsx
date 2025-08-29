"use client"

const AppHeader = () => (
  <header className="bg-card border-b shadow-sm">
    <div className="container mx-auto px-8 py-4">
      <div className="flex items-center justify-start space-x-3">
        <svg
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
        >
          <title>ContaFlex</title>
          <defs>
            <linearGradient id="logo-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--ring))" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"
            fill="url(#logo-gradient)"
          />
          <path
            d="M15.293 8.293l-4.293 4.293-2.293-2.293L7.293 11.707l3 3a1 1 0 001.414 0l5-5-1.414-1.414z"
            fill="url(#logo-gradient)"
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
