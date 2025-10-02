# Impronta – Patch mirata (2025-09-28 13:46)
- SEO: aggiunti meta OpenGraph/Twitter e theme-color
- JSON-LD: LocalBusiness con valori placeholder (aggiornare indirizzo/telefono/url)
- Performance: `defer` sugli script, `<picture>` + WebP dove disponibile, `loading="lazy"` e `decoding="async"`
- Accessibilità: ARIA su toggle menu, landmark `<main>`
- Nessun contenuto rimosso; struttura e stile invariati

Da aggiornare:
- Compilare correttamente dati di contatto in `index.html` dentro lo script JSON-LD
- (Opzionale) Ottimizzare ulteriori immagini in WebP e impostare width/height per LCP stabile
