import { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";
import { Button } from "./ui/button";

export function InstallBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return; // Already installed
    }

    // Check if already dismissed
    const dismissed = localStorage.getItem('installBannerDismissed');
    if (dismissed) {
      return;
    }

    // Show banner after 3 seconds
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 3000);

    // Listen for beforeinstallprompt event
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setShowBanner(false);
      localStorage.setItem('installBannerDismissed', 'true');
    }
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem('installBannerDismissed', 'true');
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black text-white p-4 shadow-lg md:hidden">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-semibold mb-1">Aggiungi alla Home</h3>
          <p className="text-sm text-gray-300">
            Installa questa app per un accesso rapido e un'esperienza ottimale!
          </p>
          <div className="mt-3 flex gap-2">
            {deferredPrompt ? (
              <Button size="sm" onClick={handleInstall} className="bg-white text-black hover:bg-gray-100">
                <Plus className="mr-1 h-4 w-4" />
                Installa
              </Button>
            ) : (
              <div className="text-xs text-gray-400 mt-1">
                Tocca <span className="inline-flex items-center mx-1">
                  {/* iOS share icon */}
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                </span> poi "Aggiungi a Home"
              </div>
            )}
            <Button size="sm" variant="ghost" onClick={handleDismiss} className="text-white hover:bg-gray-800">
              Più tardi
            </Button>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-gray-400 hover:text-white"
          aria-label="Chiudi"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
