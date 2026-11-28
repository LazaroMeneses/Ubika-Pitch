# UBIKA — Pitch Deck Interactivo (MVP 0.1)

> **"Your company has a memory."** / **"Tu empresa tiene memoria."**  
> *Connected knowledge. Shared intelligence.*  
> *Aviso:* **UBIKA** es un nombre provisional sujeto a validación legal y de marca.

Presentación ejecutiva interactiva de **12 diapositivas (10–12 min)** dirigida a **clientes piloto B2B e inversionistas**, conectada al MVP en producción en [ubika-nine.vercel.app](https://ubika-nine.vercel.app).

---

## Características de la presentación

- **Modo Slides** con navegación por teclado (`←` / `→` / `PageUp` / `PageDown`), barra de progreso y salto directo a cualquier diapositiva (`01` a `12`).
- **Modo Lectura continua + exportación PDF** (`@media print` con salto de página por diapositiva).
- **Guión del presentador** oculto por defecto (activar/ocultar con el botón **Guión** o la tecla `N`).
- **Demostración interactiva de los 3 casos de uso operativos** (Incorporación de personal, Acuerdos de reunión y Estado de proyectos) mostrando evidencia respaldada, inferencias explicitadas e información faltante.
- **Arquitectura técnica y seguridad multi-tenant (RLS + RBAC)** con enlace directo al MVP en vivo.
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
