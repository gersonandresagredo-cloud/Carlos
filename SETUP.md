# Configuración del backend de reservas (Google Apps Script)

Todo el backend real (calendario, Excel de leads y email de confirmación)
vive en **un único Google Apps Script** que se ejecuta con la cuenta de
Google de Carlos (`info@soygerson.com`). Sin cuentas de servicio, sin claves
JSON, sin servicios de email de terceros. La web solo hace dos llamadas
directas a ese script (nada agéntico):

- `GET  /api/availability` → el script mira el calendario y devuelve los
  huecos realmente libres, que el chat muestra como botones.
- `POST /api/bookings` → el script crea el evento en el calendario, añade la
  fila del lead al Google Sheet y manda el email de confirmación al lead.

Mientras el script no esté desplegado, el chat sigue funcionando con un
horario de demostración y el aviso de que Carlos confirmará en persona.

## Paso 1 — Crear el Google Sheet de leads

1. Con la cuenta `info@soygerson.com`, crea un Sheet nuevo (ej. "Leads
   Carlos") con una pestaña llamada `Leads`.
2. (Opcional) En la fila 1 pon cabeceras: `Fecha | Nombre | Contacto |
   Motivo | Franja | Evento`. Si no las pones, el script las crea solo.
3. Copia el ID del Sheet: la parte de la URL entre `/d/` y `/edit`.

## Paso 2 — Desplegar el Apps Script (~3 minutos)

1. Entra en [script.google.com](https://script.google.com) con
   `info@soygerson.com` → **Nuevo proyecto**.
2. Borra el contenido y pega entero el archivo [`appsscript/Code.gs`](appsscript/Code.gs).
3. En el bloque `CONFIG` de arriba del archivo, ajusta:
   - `SHEET_ID`: el ID del Sheet del paso 1.
   - `SHARED_SECRET`: cualquier cadena larga aleatoria (es la contraseña
     compartida entre la web y el script).
   - Horario si quieres cambiarlo (por defecto L-V, 10:00–19:00, llamadas de
     30 min, 7 días vista).
4. **Implementar → Nueva implementación → Aplicación web**:
   - *Ejecutar como*: **Tú** (info@soygerson.com)
   - *Quién tiene acceso*: **Cualquier usuario**
5. Autoriza los permisos que pide (calendario, hojas de cálculo, email) y
   copia la **URL que termina en `/exec`**.

> Para cambios posteriores en el script: **Implementar → Administrar
> implementaciones → ✏️ → Versión: Nueva** (si no, la URL sigue sirviendo la
> versión antigua).

## Paso 3 — Variables de entorno en Vercel

En el proyecto de Vercel → **Settings → Environment Variables**:

| Variable | Valor |
|---|---|
| `APPS_SCRIPT_URL` | La URL `/exec` del paso 2 |
| `APPS_SCRIPT_SECRET` | El mismo valor que `SHARED_SECRET` en el script |

Redespliega después de guardarlas.

Para desarrollo local: copia `.env.example` a `.env.local` y rellena ahí los
mismos valores (ese archivo no se sube a git).

## Notas

- **Disponibilidad real**: los huecos que ofrece el chat salen de consultar
  el calendario en el momento — cualquier evento existente bloquea su hueco.
  Si alguien reserva un hueco que se acaba de ocupar, el chat se lo dice y
  le ofrece los que siguen libres.
- **Email al lead**: se manda desde la propia cuenta de Gmail de Carlos vía
  `MailApp` (límite de Gmail: ~100 destinatarios/día en cuentas gratuitas,
  de sobra para esto). Si el contacto que dejó el lead no es un email (ej.
  un teléfono), no se manda email; el evento y la fila del Sheet se crean
  igual.
- **El "Excel"**: es un Google Sheet, que persiste bien con hosting
  serverless (Vercel) y se abre/exporta como Excel cuando quieras
  (Archivo → Descargar → .xlsx).
