# Eventos activos — Noviembre/Diciembre 2026

Documento operativo de los eventos configurados en la landing.

---

## Evento 6 — LA MUBI PERREO LAND (finalizado)

| Campo | Valor |
|---|---|
| ID | 6 |
| Fecha | Sábado 14/11/2026 |
| Hora | 9:00 PM (America/Caracas, UTC-4) |
| Ciudad | Valera |
| Lugar | Discoteca Vocas Bistro Bar |
| Precio | $3 preventa |
| Capacidad | 700 |
| DJs | BJ, Troco y Touch |
| Estado | `closed` (tarjeta oculta) |

- La tarjeta ya no se muestra porque el evento terminó.
- La configuración se conserva en `assets/events-config.js`.
- La fila del evento y sus tickets históricos se conservan en Supabase.
- Si alguien entra directo con `lamubi-evento-id=6`, la compra se bloquea con el mensaje de ventas cerradas.

---

## Evento 7 — LA MUBI POOL NIGHT TRUJILLO (histórico)

| Campo | Valor |
|---|---|
| ID | 7 |
| Fecha | Sábado 28/11/2026 |
| Hora | 9:00 PM (America/Caracas, UTC-4) |
| Ciudad | Trujillo |
| Lugar | 11:11 Good Vibes - Snack and Bar, Trujillo |
| Precio | $3 preventa |
| Capacidad | 700 |
| DJs | Abrahan, Troco y Yeibeat |
| Estado | Histórico, eliminado del frontend público |

- La tarjeta ya no se muestra en la landing.
- No se permite compra online desde un enlace viejo.
- La fila del evento y sus tickets se conservan en la base de datos para el admin.
- El ticket 1325, ya aprobado antes del cambio, conserva su monto original de $5.

---

## Evento 9 — TU ERES MALA - STUFFA

| Campo | Valor |
|---|---|
| ID | 9 |
| Fecha | Sábado 05/12/2026 |
| Hora | 9:00 PM (America/Caracas, UTC-4) |
| Ciudad | Maracaibo |
| Lugar | Stuffa - Av. 5 de Julio con Calle 77 |
| Precio | $10 general |
| Capacidad | 800 |
| Lineup | Valero (artista invitado), Diego Hazze, Royrf, Troco y Touch |
| Estado | `closed` (evento finalizado, tarjeta oculta) |

- Countdown: `2026-12-05T21:00:00-04:00`.
- Contador estático de marketing: `616 vendidas de 800 disponibles`.
- Franja de preventa: `PREVENTA FINALIZADA · 150 DE 150 ENTRADAS`.
- Tarjeta: oculta en el frontend al estar en modo `closed`.
- Compra online: bloqueada en `comprar.html`, `pago.html` y `verificacion.html`.
- Acento visual: `red` (rojo/negro/blanco del flyer).
- La migración `migrations/20261119_001_add_evento_tu_eres_mala.sql` debe ejecutarse **antes** de publicar la tarjeta.

---

## Evento 8 — PLATINIUM CLUB · COCO BAR - LA MUBI POOL NIGHT

| Campo | Valor |
|---|---|
| ID | 8 |
| Fecha | Sábado 12/12/2026 |
| Hora | 7:00 PM (America/Caracas, UTC-4) |
| Ciudad | Maracaibo |
| Lugar | Platinium Club - Coco Bar |
| Precio | $5 preventa |
| Capacidad | 1500 |
| DJs | Troco, Diego Hazze, Touch y Roderick Potella |
| Estado | `closed` (evento finalizado, tarjeta oculta) |

- Countdown: `2026-12-12T19:00:00-04:00`.
- Contador estático de marketing: `210 vendidas de 1500 disponibles` (no se renderiza).
- Compra online: bloqueada en `comprar.html`, `pago.html` y `verificacion.html`.
- Acento visual: `coco` (amarillo y verde del logo Coco Bar).
- La fila en `eventos`, sus tickets y su configuración se conservan.
- La migración `migrations/20261116_001_add_evento_coco_bar.sql` debe ejecutarse **antes** de publicar la tarjeta.
- La migración `migrations/20261116_002_rename_evento_8.sql` actualiza el nombre del evento a `PLATINIUM CLUB · COCO BAR - LA MUBI POOL NIGHT`.

---

## Evento 10 — TU ERES MALA - EL ÚLTIMO AFTER

| Campo | Valor |
|---|---|
| ID | 10 |
| Fecha | Sábado 26/12/2026 |
| Hora | 9:00 PM (America/Caracas, UTC-4) |
| Ciudad | Valera |
| Lugar | The Garden |
| Precio | $10 |
| Capacidad | 800 |
| DJs | DJ Troco, DJ Ronny Mérida, DJ Carlos García |
| Artista invitado | Valero |
| Estado | `closed` (evento finalizado; tarjeta oculta y BD conservada) |

- Countdown: `2026-12-26T21:00:00-04:00`.
- Contador estático de marketing: `44 vendidas de 800 disponibles` (oculto en la tarjeta con `hideCounter: true`).
- Primera preventa: `100 ENTRADAS` (histórico). Franja visible actual: `SEGUNDA PREVENTA` (sin cantidad).
- Artista invitado destacado debajo del título: `ARTISTA INVITADO · VALERO` (campo `ui.card.guest`).
- Evento finalizado el 26/12/2026. Tarjeta oculta en el frontend (`mode: 'closed'`, `featured: false`).
- Flujo de compra bloqueado en `comprar.html`, `pago.html` y `verificacion.html`.
- La fila del evento, las ventas, los 31 tickets de cortesía y el ticket de prueba se conservan intactos en la base de datos para respaldo.
- Reactivación: cambiar `ui.mode` a `'active'`, `ui.featured` a `true` y `ui.buttonLabel` a `COMPRAR ENTRADA - $10`; no requiere cambios en base de datos ni en el checkout.
- Acento visual: `garden` (verde oscuro `#0B3D2E`, crema `#F3EFDF` y gris claro `#E4E5E6` del logo de The Garden).
- La migración `migrations/20261215_001_add_evento_ultimo_after.sql` inserta la fila del evento 10 en Supabase.
- Rollback: `migrations/20261215_001_rollback.sql` (solo si no hay tickets asociados).

---

## Cómo actualizar el contador

El contador es estático. Para actualizarlo:

1. Ejecutar `migrations/consultar-contadores-eventos.sql` en Supabase.
2. Leer la columna `vendidas` para el evento correspondiente.
3. Editar `assets/events-config.js`:
   ```js
   counter: { vendidas: NUEVO_VALOR, disponibles: CAPACIDAD }
   ```
4. Guardar y publicar.

La landing no consulta la base de datos para los contadores.

---

## Cómo cambiar el precio

1. Actualizar `eventos.precio_usd` en la base de datos para el ID correspondiente.
2. Actualizar `precioUsd`, `ui.buttonLabel` y `ui.card.priceLabel` en `assets/events-config.js`.
3. Publicar.

El flujo de pago toma el precio de `eventos.precio_usd` para los eventos distintos de 1.

---

## Cómo desactivar un evento

En `assets/events-config.js`:

- Cambiar `ui.mode` a `'closed'` para bloquear la compra y ocultar la tarjeta.
- Cambiar `ui.mode` a `'info'` para mostrarlo con modal informativo.
- Cambiar `ui.mode` a `'hidden'` para ocultarlo sin bloquear el acceso directo.

No es necesario tocar HTML ni CSS. No se debe eliminar la fila de `eventos` si el evento ya tiene tickets.
