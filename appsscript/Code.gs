/**
 * Backend de reservas de la web de Carlos — Google Apps Script.
 *
 * Un único Web App con dos acciones (sin agentes, solo llamadas directas):
 *   GET  ?action=availability        → huecos libres reales del calendario
 *   POST { action: "book", ... }     → crea evento + fila en el Sheet + email
 *
 * CÓMO DESPLEGARLO (una sola vez, ~3 minutos):
 *   1. Entra en https://script.google.com con la cuenta info@soygerson.com.
 *   2. Nuevo proyecto → borra el contenido y pega este archivo entero.
 *   3. Ajusta la CONFIG de abajo (sobre todo SHEET_ID).
 *   4. Desplegar → Nueva implementación → tipo "Aplicación web":
 *        - Ejecutar como: Tú (info@soygerson.com)
 *        - Acceso: Cualquier usuario
 *   5. Copia la URL /exec que te da y pégala en Vercel como APPS_SCRIPT_URL.
 *      Pon también el mismo valor de SHARED_SECRET en Vercel como
 *      APPS_SCRIPT_SECRET.
 *
 * Para actualizar el script más adelante: editar → Desplegar →
 * Administrar implementaciones → editar → Nueva versión.
 */

// ------------------------------- CONFIG ------------------------------------

var CONFIG = {
  // Calendario donde se crean las reservas. "primary" = el calendario
  // principal de la cuenta que ejecuta el script (info@soygerson.com).
  CALENDAR_ID: 'primary',

  // ID del Google Sheet de leads (la parte de la URL entre /d/ y /edit).
  SHEET_ID: 'PEGA_AQUI_EL_ID_DEL_SHEET',

  // Nombre de la pestaña donde se añaden los leads.
  SHEET_TAB: 'Leads',

  // Secreto compartido con la web: la web lo manda en cada petición y aquí
  // se comprueba. Pon cualquier cadena larga aleatoria, la misma que en
  // Vercel (APPS_SCRIPT_SECRET).
  SHARED_SECRET: 'CAMBIA_ESTE_SECRETO',

  // Horario de atención de Carlos (hora de Madrid) para ofrecer huecos.
  TIMEZONE: 'Europe/Madrid',
  WORK_DAYS: [1, 2, 3, 4, 5],     // 1=lunes … 5=viernes
  DAY_START_HOUR: 10,             // primer hueco del día: 10:00
  DAY_END_HOUR: 19,               // último hueco termina a las 19:00
  SLOT_MINUTES: 30,               // duración de la llamada
  DAYS_AHEAD: 7,                  // cuántos días vista se ofrecen
  MAX_SLOTS: 8,                   // máximo de huecos que devuelve

  // Email de confirmación al lead.
  EMAIL_SUBJECT: 'Tu llamada con Carlos está confirmada',
};

// ------------------------------ ENTRADAS -----------------------------------

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.secret !== CONFIG.SHARED_SECRET) return jsonOut({ ok: false, error: 'unauthorized' });
    if (p.action === 'availability') return jsonOut({ ok: true, slots: getAvailability() });
    return jsonOut({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var body = {};
    if (e && e.postData && e.postData.contents) body = JSON.parse(e.postData.contents);
    if (body.secret !== CONFIG.SHARED_SECRET) return jsonOut({ ok: false, error: 'unauthorized' });
    if (body.action === 'book') return jsonOut(book(body));
    return jsonOut({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// --------------------------- DISPONIBILIDAD --------------------------------

function getCalendar() {
  return CONFIG.CALENDAR_ID === 'primary'
    ? CalendarApp.getDefaultCalendar()
    : CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
}

/**
 * Devuelve los próximos huecos realmente libres del calendario, como
 * [{ id: "2026-08-03T10:00", label: "Lun 3 ago · 10:00" }, ...]
 */
function getAvailability() {
  var cal = getCalendar();
  var tz = CONFIG.TIMEZONE;
  var now = new Date();
  var slots = [];

  for (var d = 0; d < CONFIG.DAYS_AHEAD && slots.length < CONFIG.MAX_SLOTS; d++) {
    var day = new Date(now.getTime() + d * 24 * 60 * 60 * 1000);
    var dow = Number(Utilities.formatDate(day, tz, 'u')); // 1=lunes … 7=domingo
    if (CONFIG.WORK_DAYS.indexOf(dow) === -1) continue;

    var dayStr = Utilities.formatDate(day, tz, 'yyyy-MM-dd');

    for (var h = CONFIG.DAY_START_HOUR; h < CONFIG.DAY_END_HOUR && slots.length < CONFIG.MAX_SLOTS; h++) {
      for (var m = 0; m < 60 && slots.length < CONFIG.MAX_SLOTS; m += CONFIG.SLOT_MINUTES) {
        var hh = (h < 10 ? '0' : '') + h;
        var mm = (m < 10 ? '0' : '') + m;
        var localId = dayStr + 'T' + hh + ':' + mm;
        var start = parseLocal(localId);
        if (start.getTime() <= now.getTime() + 60 * 60 * 1000) continue; // mínimo 1h de antelación
        var end = new Date(start.getTime() + CONFIG.SLOT_MINUTES * 60 * 1000);
        if (cal.getEvents(start, end).length > 0) continue; // ocupado
        slots.push({ id: localId, label: formatLabel(start) });
      }
    }
  }
  return slots;
}

/** "2026-08-03T10:00" (hora Madrid) → Date. */
function parseLocal(localId) {
  var parts = localId.split('T');
  var d = parts[0].split('-');
  var t = parts[1].split(':');
  // Construye la fecha interpretándola en la zona del script (fijada abajo
  // en appsscript.json / propiedades del proyecto a Europe/Madrid).
  return new Date(Number(d[0]), Number(d[1]) - 1, Number(d[2]), Number(t[0]), Number(t[1]), 0);
}

function formatLabel(date) {
  var tz = CONFIG.TIMEZONE;
  var days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return (
    days[date.getDay()] + ' ' + Utilities.formatDate(date, tz, 'd') + ' ' +
    months[Number(Utilities.formatDate(date, tz, 'M')) - 1] + ' · ' +
    Utilities.formatDate(date, tz, 'HH:mm')
  );
}

// ------------------------------- RESERVA -----------------------------------

function book(body) {
  var nombre = String(body.nombre || '').trim();
  var contacto = String(body.contacto || '').trim();
  var motivo = String(body.motivo || '').trim();
  var slotId = String(body.slotId || '').trim();
  var slotLabel = String(body.slotLabel || slotId).trim();

  if (!nombre || !contacto || !slotId) return { ok: false, error: 'missing_fields' };

  var start = parseLocal(slotId);
  var end = new Date(start.getTime() + CONFIG.SLOT_MINUTES * 60 * 1000);
  var cal = getCalendar();

  // El hueco pudo ocuparse entre que se mostró y se pulsó.
  if (cal.getEvents(start, end).length > 0) {
    return { ok: false, error: 'slot_taken', slots: getAvailability() };
  }

  var event = cal.createEvent(
    'Llamada con ' + nombre + (motivo ? ' (' + motivo + ')' : ''),
    start,
    end,
    { description: 'Lead desde la web de Carlos.\nMotivo: ' + (motivo || 'sin especificar') + '\nContacto: ' + contacto }
  );

  var warnings = [];

  // Fila en el Sheet de leads.
  try {
    var sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_TAB);
    if (!sheet) {
      sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).insertSheet(CONFIG.SHEET_TAB);
      sheet.appendRow(['Fecha', 'Nombre', 'Contacto', 'Motivo', 'Franja', 'Evento']);
    }
    sheet.appendRow([new Date(), nombre, contacto, motivo, slotLabel, event.getId()]);
  } catch (err) {
    warnings.push('lead_log_failed: ' + String(err));
  }

  // Email de confirmación (solo si el contacto parece un email).
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto)) {
    try {
      MailApp.sendEmail({
        to: contacto,
        subject: CONFIG.EMAIL_SUBJECT,
        body:
          'Hola ' + nombre + ',\n\n' +
          'Tu llamada queda reservada para el ' + slotLabel + '.\n' +
          'Si necesitas cambiarla, responde a este correo.\n\n' +
          '— Carlos',
      });
    } catch (err) {
      warnings.push('email_failed: ' + String(err));
    }
  } else {
    warnings.push('contacto_not_email_no_confirmation_sent');
  }

  return { ok: true, eventId: event.getId(), warnings: warnings };
}
