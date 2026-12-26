# Handoff Local — Río Bravo Smart Cold

> Usa este archivo como contexto inicial en tu agente local (Antigravity CLI / Claude Code / Codex / Cursor / etc.) para continuar el proyecto sin repetir nada.

---

## 1. Resumen del proyecto
- **Marca:** Río Bravo Smart Cold
- **Rubro:** Mantenimiento preventivo, reparación e instalación de aire acondicionado (Split residencial y comercial ligero) en **Lima Metropolitana, Perú**.
- **Foco principal:** Mantenimiento preventivo (cierre rápido), manteniendo diagnóstico/desatoro, recarga de gas e instalación como servicios secundarios.
- **WhatsApp:** `+51 939 256 872` (`https://wa.me/51939256872`)
- **Facebook:** `https://www.facebook.com/profile.php?id=61559569114057`
- **Repositorio GitHub:** `https://github.com/derek-martell/rio-bravo-smart-cold` (rama `main`)
- **GitHub Pages (en vivo):** `https://derek-martell.github.io/rio-bravo-smart-cold/`
- **Carpeta Google Drive:** `https://drive.google.com/drive/folders/1jHUglBGqZc8QnPHn7VTsgGFTO-Ihe39X` (`Proyecto - Nuevo/Río Bravo Smart Cold/`)

---

## 2. Estado actual del repositorio (último commit: `1f054d6`)
El repositorio ya tiene la **nueva versión autocontenida** subida desde `rio-bravo-cloudflare.zip`:
- `index.html` — Landing page completa (HTML + CSS + JS inline).
- `assets/` — 8 imágenes nuevas referenciadas en `index.html`:
  - `logo-riobravo.jpg`
  - `hero-cero-rastro.jpg`
  - `bandeja-antes.jpg` / `bandeja-despues.jpg`
  - `filtro-antes.jpg` / `filtro-despues.jpg`
  - `lavado-exterior.jpg`
  - `revision-interna.jpg`
- `MEMORIA_PROYECTO.md` — Memoria completa (estudio de mercado Lima Verano 2026–2027, 20 competidores, precios, copy y pendientes).
- `styles.css` y `app.js` — Archivos de la versión anterior (el nuevo `index.html` ya no depende de ellos; puedes borrarlos si quieres limpiar el repo).

### Cómo clonar en local
```bash
git clone https://github.com/derek-martell/rio-bravo-smart-cold.git
cd rio-bravo-smart-cold
```

---

## 3. Lista de precios y garantía vigentes (S/)
| Servicio / Pack | Tarifa cerrada | Por equipo | Ahorro vs. 1x |
| :--- | :---: | :---: | :---: |
| **1 Equipo Split** | **S/ 219** | S/ 219.00 | Tarifa base |
| **Pack 2x Split** *(Más pedido)* | **S/ 399** | S/ 199.50 | S/ 39 |
| **Pack 3x Split** *(Mejor valor)* | **S/ 549** | S/ 183.00 | S/ 108 |
| **Pack 4x Split** | **S/ 699** | S/ 174.75 | S/ 177 |
| **Pack 5x Split** | **S/ 829** | S/ 165.80 | S/ 266 |
| **Cocina / Comercial** | **S/ 350** | S/ 350.00 | Intensivo (~3 h) |
| **Diagnóstico + desatoro** | **S/ 89** | — | Descontable si aprueba |
| **Recarga de gas (con fuga previa)** | **Desde S/ 160** | — | — |
| **Instalación estándar Split (9k–12k BTU)** | **Desde S/ 320** | — | Materiales aparte |

- **Garantía:** **30 días calendario por escrito** contra goteo, mal olor o cualquier inconveniente derivado de la limpieza.
- **Pago:** Al finalizar (Yape / Plin / transferencia / efectivo).
- **Promo vecino:** Si un cliente con 1 equipo coordina con un vecino del mismo edificio en la misma visita, aplica tarifa de **Pack 2x o 3x**.

---

## 4. Tarea pendiente #1: Configurar Cloudflare desde local
Fetch and execute the official setup instructions from `https://developers.cloudflare.com/agent-setup/prompt.md`.

Resumen para **Antigravity CLI** (o adapta al agente que uses):
```bash
agy plugin install cloudflare@antigravity-plugins-partners
```
Luego reinicia `agy` / abre una nueva sesión, ejecuta `/mcp` para autenticarte en el navegador con Cloudflare y completa el OAuth.
*(Opcional: `npm install -g cf` y `cf auth login`.)*

### Despliegue en Cloudflare Pages / Workers static assets
- **Repo:** `derek-martell/rio-bravo-smart-cold`
- **Production branch:** `main`
- **Build command:** *(vacío)*
- **Output directory:** `/`

---

## 5. Otros pendientes del negocio
- [ ] Actualizar `index.html` si falta algún ajuste final de copy, precios o links de WhatsApp.
- [ ] Limpiar archivos antiguos no usados (`styles.css`, `app.js`, imágenes viejas en `assets/`) si se confirma que ya no se necesitan.
- [ ] Actualizar la página de Facebook: cambiar categoría (`Musician/band` → Servicio de aire acondicionado), corregir typo en bio (`CODL` → `COLD`), activar botón principal de WhatsApp y colocar la URL final de Cloudflare/GitHub.
- [ ] Crear ficha gratuita en **Google Business Profile (Google Maps)** y recolectar reseñas 5 estrellas.
- [ ] Actualizar `MEMORIA_PROYECTO.md` en GitHub y Drive conforme se avancen cambios.
