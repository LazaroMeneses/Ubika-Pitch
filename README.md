# UBIKA — Pitch Deck Interactivo (MVP 0.1)

> **"Your company has a memory."** / **"Tu empresa tiene memoria."**  
> *Connected knowledge. Shared intelligence.*  
> *Aviso:* **UBIKA** es un nombre provisional sujeto a validación legal y de marca.

Presentación ejecutiva interactiva de **12 diapositivas (10–12 min)** dirigida a **clientes piloto B2B e inversionistas**, conectada al MVP en producción en [ubika-nine.vercel.app](https://ubika-nine.vercel.app) (**10 de 10 etapas completadas — Web en vivo + APK Android Capacitor 7**).

---

## Características de la presentación

- **Modo Slides** con navegación por teclado (`←` / `→` / `PageUp` / `PageDown`), barra de progreso y salto directo a cualquier diapositiva (`01` a `12`).
- **Modo Lectura continua + exportación PDF** (`@media print` con salto de página por diapositiva).
- **Guión del presentador** oculto por defecto (activar/ocultar con el botón **Guión** o la tecla `N`).
- **Demostración interactiva de 5 escenarios operativos:**
  1. Incorporación de personal (recuperación de procesos)
  2. Acuerdos de reunión (recuperación de decisiones)
  3. Estado operativo de proyectos y pendientes
  4. **Copiloto Operativo + Reportes ejecutivos** (acciones gobernadas por RBAC + RLS, confirmación obligatoria antes de borrar y reportes exportables/guardables en Memory)
  5. **Reuniones en Vivo WebRTC + Grafo Vivo** (videollamadas en plataforma con transcripción por hablante, síntesis automática post-reunión con Gemini y constelación interactiva de memoria conectada)
- **Arquitectura técnica real (Supabase `pgvector` 1536d + Realtime + Vercel `/api/*` + Google Gemini + Campana Proactiva 0–100% + `Ctrl+K`)** y matriz de seguridad multi-tenant (RLS 16/16 + Gobierno exclusivo del Owner + 67 tests).
- **Guión escrito completo, demo en vivo y Q&A:** [docs/PITCH_DECK.md](docs/PITCH_DECK.md).

---

## Desarrollo local y despliegue en Vercel

No requiere variables de entorno.

```bash
npm install
npm run dev
```

| Script | Uso |
|---|---|
| `npm run dev` | Servidor local Vite |
| `npm run typecheck` | Verificación estricta de TypeScript |
| `npm run lint` | Análisis estático ESLint |
| `npm run build` | Compilación de producción (`dist/`) |
