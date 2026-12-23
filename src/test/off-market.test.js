import { describe, expect, test } from "bun:test";
import { createOffMarketResponse } from "../lib/off-market/presentation";
import { bureaux37080 } from "../lib/off-market/37080";

const presentation = {
  html: '<html><head><meta name="robots" content="noindex,nofollow,noarchive"></head><body><img src="{{image:0}}"></body></html>',
  path: "/off-market/37080",
  title: "Bureaux sur cour · Toulouse | Hélène Barroso",
  description: "Présentation du bien",
  images: ["/__l5e/assets-v1/cour/cour.webp"],
  shareImage: "/__l5e/assets-v1/cour/cour.jpg",
  shareImageAlt: "Cour intérieure de l’hôtel particulier",
  shareImageWidth: 2048,
  shareImageHeight: 1365,
};

describe("présentation off market", () => {
  test("consultation directe sans authentification", () => {
    const response = createOffMarketResponse(presentation, "https://blog-image-connect.lovable.app");
    expect(response.status).toBe(200);
    expect(response.headers.get("Location")).toBeNull();
    expect(response.headers.get("Set-Cookie")).toBeNull();
  });

  test("interdit l’indexation et le suivi des liens", async () => {
    const response = createOffMarketResponse(presentation, "https://blog-image-connect.lovable.app");
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow, noarchive");
    expect(await response.text()).toContain('name="robots" content="noindex,nofollow,noarchive"');
  });

  test("l’aperçu partagé utilise la cour avec une adresse absolue", async () => {
    const response = createOffMarketResponse(presentation, "https://blog-image-connect.lovable.app");
    const html = await response.text();
    expect(html).toContain('property="og:image" content="https://blog-image-connect.lovable.app/__l5e/assets-v1/cour/cour.jpg"');
    expect(html).toContain('property="og:url" content="https://blog-image-connect.lovable.app/off-market/37080"');
    expect(html).toContain('<img src="/__l5e/assets-v1/cour/cour.webp">');
  });

  test("ne laisse pas de photo manquante dans le document", () => {
    expect(() => createOffMarketResponse({ ...presentation, images: [] }, "https://blog-image-connect.lovable.app")).toThrow("Missing off-market image 0");
  });

  test("conserve le retour à l’accueil et la mention Vente off market", () => {
    expect(bureaux37080.html).toContain('<a class="brand" href="/" aria-label="Hélène Barroso, accueil du site">');
    expect(bureaux37080.html).toContain("Vente off market · Réf. 37080");
    expect(bureaux37080.html).not.toContain("Dossier privé");
  });
});