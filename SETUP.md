# Configuración del backend de reservas

La web ya incluye el asistente de reservas conectado a un backend real
(`app/api/bookings/route.ts`). Mientras no rellenes las variables de entorno
de abajo, el asistente sigue funcionando (simula la reserva y avisa de que
Carlos confirmará en persona) — no rompe nada, simplemente no crea el evento
real ni manda el email hasta que esto esté configurado.

Cuando alguien reserva desde la web, el backend hace tres cosas:
1. Crea el evento en el Google Calendar de `info@soygerson.com`.
2. Añade la fila del lead a un Google Sheet (tu "Excel" de leads).
3. Manda un email de confirmación al lead vía Resend (si dejó un email).

## 1. Cuenta de servicio de Google (Calendar + Sheets)

1. Ve a [Google Cloud Console](https://console.cloud.google.com/) y crea un
   proyecto nuevo (o usa uno existente).
2. En **APIs y servicios → Biblioteca**, activa:
   - **Google Calendar API**
   - **Google Sheets API**
3. En **APIs y servicios → Credenciales → Crear credenciales → Cuenta de
   servicio**. Dale un nombre (ej. `carlos-booking`) y termina el asistente
   (no hace falta darle ningún rol de proyecto).
4. Entra en la cuenta de servicio creada → pestaña **Claves** → **Añadir
   clave → Crear clave nueva → JSON**. Se descarga un archivo `.json`.
5. Del archivo descargado necesitas dos campos:
   - `client_email` → variable `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → variable `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` (pégalo
     tal cual, entre comillas; el archivo ya trae los `\n` escapados).

Una cuenta de servicio no tiene acceso a nada por sí sola — hay que
invitarla explícitamente a cada cosa, como si fuera una persona más:

## 2. Compartir el calendario

1. Abre [Google Calendar](https://calendar.google.com) con la cuenta
   `info@soygerson.com`.
2. Configuración del calendario → **Compartir con determinadas personas** →
   añade el `client_email` de la cuenta de servicio con permiso **"Realizar
   cambios en los eventos"**.

## 3. Crear y compartir el Google Sheet de leads

1. Crea un Google Sheet nuevo (puede llamarse "Leads Carlos"). En la primera
   fila puedes poner cabeceras: `Fecha | Nombre | Contacto | Motivo | Franja
   | Evento`.
2. Compártelo con el `client_email` de la cuenta de servicio, como
   **Editor**.
3. Copia el ID del Sheet: es la parte de la URL entre `/d/` y `/edit`, ej.
   `https://docs.google.com/spreadsheets/d/`**`ESTE_ID`**`/edit`. Esa es la
   variable `GOOGLE_SHEET_ID`.
4. Si la pestaña no se llama "Leads", ajusta `GOOGLE_SHEET_TAB`.

## 4. Resend (email de confirmación)

1. Crea una cuenta gratuita en [resend.com](https://resend.com).
2. En **API Keys**, crea una clave → `RESEND_API_KEY`.
3. Para que el email llegue a cualquier lead (no solo a tu propia bandeja de
   pruebas), verifica un dominio tuyo en Resend → **Domains** y usa una
   dirección de ese dominio en `BOOKING_FROM_EMAIL` (ej.
   `"Carlos <reservas@tudominio.com>"`). Sin dominio verificado, Resend solo
   entrega al email con el que te registraste — válido para probar, no para
   leads reales.

## 5. Variables de entorno en Vercel

En el proyecto de Vercel → **Settings → Environment Variables**, añade todas
las variables de `.env.example` con los valores reales. Vuelve a desplegar
después de guardarlas.

Para desarrollo local, copia `.env.example` a `.env.local` y rellénalo igual
— Next.js lo carga automáticamente y ese archivo ya está en `.gitignore`.

## Notas

- Las franjas horarias del asistente (`Mar · 10:00`, etc.) son un horario
  fijo de demo, no comprueban disponibilidad real del calendario. Si más
  adelante quieres que solo se ofrezcan huecos realmente libres, hay que
  añadir una consulta a la API de `freebusy` antes de mostrarlas.
- Si el motivo de contacto que deja el lead no es un email válido (ej. un
  teléfono), no se manda email de confirmación — el evento y el registro en
  el Sheet se crean igual, con ese contacto en la descripción.
