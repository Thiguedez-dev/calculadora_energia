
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
            d="M13.63 7.373a.5.5 0 0 0-.63-.054L8.5 10.5h-1a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 .5.5h1l4.5 3.182a.5.5 0 0 0 .63-.054.5.5 0 0 0 .118-.367V7.794a.5.5 0 0 0-.118-.421zM14.5 11h1.559l-2.22 4.037A.5.5 0 0 0 14 16h2a.5.5 0 0 0 .38-.82l-2.22-4.037h.56a.5.5 0 0 0 .38-.82L12.88 7.14a.5.5 0 0 0-.88.435V10.5h2.5a.5.5 0 0 0 0-1z"
            transform="translate(0, -1)"
            fill="white" 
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
