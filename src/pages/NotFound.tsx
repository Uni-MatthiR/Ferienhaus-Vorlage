import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEO
        title="Seite nicht gefunden (404) · Ferienhaus Anja"
        description="Diese Seite existiert leider nicht. Zurück zur Startseite des Ferienhaus Anja in Schaboiz an der Ostsee."
        path="/404"
        noindex
      />
      <div className="flex min-h-screen items-center justify-center bg-muted px-5">
        <div className="text-center">
          <p className="font-display text-5xl font-semibold text-primary mb-3">404</p>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-3">
            Seite nicht gefunden
          </h1>
          <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
            Die aufgerufene Seite existiert leider nicht oder wurde verschoben.
          </p>
          <Link to="/">
            <Button variant="hero" size="lg">Zurück zur Startseite</Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
