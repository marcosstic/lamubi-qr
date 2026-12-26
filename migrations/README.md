# Migraciones de base de datos — LA MUBI QR

Esta carpeta contiene los cambios de base de datos del proyecto.

## Reglas

1. Toda migración debe ser **aditiva** y **transaccional**.
2. No se permite `DROP`, `TRUNCATE`, `ALTER` destructivo ni `DELETE` de datos existentes en una migración forward.
3. Cada migración debe poder verificarse con consultas de solo lectura.
4. Cada migración debe tener un rollback separado y condicionado.
5. Antes de ejecutar, hacer respaldo de las tablas afectadas.
6. Ejecutar desde el SQL Editor de Supabase con un rol de servicio, nunca con la anon key.

## Archivos

| Archivo | Propósito |
|---|---|
| `20261106_001_add_eventos_perreo_pool_trujillo.sql` | Inserta los eventos 6 y 7. |
| `20261106_001_rollback.sql` | Revierte solo esos dos eventos, únicamente si no tienen tickets. |
| `20261106_002_update_evento_7_ubicacion.sql` | Actualiza la ubicación del evento 7 a 11:11 Good Vibes - Snack and Bar. |
| `20261106_002_rollback.sql` | Restaura la ubicación anterior del evento 7. |
| `20261106_003_add_qr_token.sql` | Agrega el token aleatorio `qr_token` para los QR seguros. |
| `20261106_003_rollback.sql` | Elimina `qr_token` si se decide volver al QR numérico. |
| `20261106_004_add_public_ticket_code.sql` | Agrega el código público `LM-XXXXXXXXXXXX` para mostrar en el ticket. |
| `20261106_004_rollback.sql` | Elimina el código público si se decide volver al ID visible. |
| `20261107_005_update_evento_7_precio.sql` | Cambia el precio del evento 7 de $5 a $3. |
| `20261107_005_rollback.sql` | Restaura el precio del evento 7 a $5. |
| `20261116_001_add_evento_coco_bar.sql` | Inserta el evento 8: Platinium Club · Coco Bar - La Mubi Pool Night. |
| `20261116_001_rollback.sql` | Revierte solo el evento 8, únicamente si no tiene tickets. |
| `20261116_002_rename_evento_8.sql` | Cambia el nombre del evento 8 a `PLATINIUM CLUB · COCO BAR - LA MUBI POOL NIGHT`. |
| `20261116_002_rollback.sql` | Restaura el nombre anterior del evento 8. |
| `20261119_001_add_evento_tu_eres_mala.sql` | Inserta el evento 9: Tu Eres Mala - Stuffa (05/12/2026, Maracaibo). |
| `20261119_001_rollback.sql` | Revierte solo el evento 9, únicamente si no tiene tickets. |
| `20261128_001_update_evento_9_precio.sql` | Cambia el precio del evento 9 de $5 a $6. |
| `20261128_001_rollback.sql` | Restaura el precio del evento 9 a $5. |
| `20261205_001_update_evento_9_precio.sql` | Cambia el precio del evento 9 de $6 a $10. |
| `20261205_001_rollback.sql` | Restaura el precio del evento 9 a $6. |
| `20261215_001_add_evento_ultimo_after.sql` | Inserta el evento 10: Tu Eres Mala - El Último After (26/12/2026, The Garden, Valera). |
| `20261215_001_rollback.sql` | Revierte solo el evento 10, únicamente si no tiene tickets. |
| `20261215_002_update_evento_10_precio.sql` | Cambia el precio del evento 10 de $5 a $6. |
| `20261215_002_rollback.sql` | Restaura el precio del evento 10 a $5. |
| `20261218_001_update_evento_10_precio.sql` | Cambia el precio del evento 10 de $6 a $8. |
| `20261218_001_rollback.sql` | Restaura el precio del evento 10 a $6. |
| `20261226_001_update_evento_10_precio.sql` | Cambia el precio del evento 10 de $8 a $10. |
| `20261226_001_rollback.sql` | Restaura el precio del evento 10 a $8. |
| `consultar-contadores-eventos.sql` | Consulta de solo lectura para actualizar los contadores estáticos. |

## Cómo ejecutar

> Importante: ejecutar la migración **antes** de publicar el frontend. Las tarjetas ya están en el código, pero el flujo de pago consulta `eventos.precio_usd`; si las filas no existen, el precio puede caer al valor por defecto.

1. Abrir Supabase → SQL Editor.
2. Ejecutar `20261106_001_add_eventos_perreo_pool_trujillo.sql`.
3. Revisar las consultas de verificación incluidas al final.
4. Confirmar que los eventos 6 y 7 existen con los datos correctos.
5. Ejecutar `20261106_003_add_qr_token.sql` **antes** de publicar el frontend con QR por token.
6. Confirmar que todos los tickets tienen `qr_token` único.
7. Ejecutar `20261106_004_add_public_ticket_code.sql` **antes** de publicar el ticket con código público.
8. Confirmar que todos los tickets tienen `public_code` único.
9. Ejecutar `20261116_001_add_evento_coco_bar.sql` **antes** de publicar la tarjeta de Platinium Club · Coco Bar.
10. Confirmar que el evento 8 existe con los datos correctos y que el evento 6 sigue intacto.
11. Ejecutar `20261116_002_rename_evento_8.sql` para cambiar el nombre del evento 8 a `PLATINIUM CLUB · COCO BAR - LA MUBI POOL NIGHT`.
12. Confirmar que el evento 8 ya no muestra la "x" en el nombre.
13. Ejecutar `20261119_001_add_evento_tu_eres_mala.sql` **antes** de publicar la tarjeta de Tu Eres Mala.
14. Confirmar que el evento 9 existe con fecha 05/12/2026, hora 21:00 y precio $6.
15. La migración `20261128_001_update_evento_9_precio.sql` registra el cambio de precio a $6. Ya fue aplicado manualmente; ejecutarla de nuevo es idempotente.
16. La migración `20261205_001_update_evento_9_precio.sql` registra el cambio de precio a $10. Ya fue aplicado; ejecutarla de nuevo es idempotente.
17. La migración `20261215_001_add_evento_ultimo_after.sql` inserta el evento 10. Ya fue aplicada; ejecutarla de nuevo es idempotente.
18. La migración `20261215_002_update_evento_10_precio.sql` registra el cambio de precio del evento 10 a $6. Ya fue aplicada; ejecutarla de nuevo es idempotente.
19. La migración `20261218_001_update_evento_10_precio.sql` registra el cambio de precio del evento 10 a $8. Ya fue aplicada; ejecutarla de nuevo es idempotente.
20. La migración `20261226_001_update_evento_10_precio.sql` registra el cambio de precio del evento 10 a $10. Ya fue aplicada; ejecutarla de nuevo es idempotente.

> Las migraciones 003 y 004 son obligatorias antes de desplegar el frontend nuevo. Si el frontend se publica sin ellas, la confirmación y los validadores fallarán al buscar `qr_token` o `public_code`.

> La migración 005 debe ejecutarse antes de publicar la landing con el precio de Pool Night Trujillo en $3. Si se publica antes, la landing mostraría $3 pero el pago seguiría cobrando $5.

> La migración 20261116_001 debe ejecutarse antes de publicar la tarjeta de Platinium Club · Coco Bar. Si se publica antes, el pago usaría el precio por defecto y el ticket podría quedar sin un evento válido.

La migración 20261106_001 inserta IDs explícitos (6 y 7) y luego sincroniza la secuencia `eventos_id_seq` solo si está por detrás del máximo ID. Así los próximos eventos no chocan con estos IDs.

La migración 20261116_001 inserta el ID explícito 8 y repite la sincronización de la secuencia. No modifica ni elimina el evento 6: sus tickets históricos y su fila en la BD se conservan.

## Cómo revertir

Solo si es necesario:

1. Ejecutar `20261106_001_rollback.sql`.
2. Si hay tickets asociados, el script se detendrá y no borrará nada.
3. Revisar que los eventos 6 y 7 ya no existan.
4. Para el evento 8, ejecutar `20261116_001_rollback.sql`. También se detendrá si ya tiene tickets.
5. Si solo se quiere restaurar el nombre anterior del evento 8, ejecutar `20261116_002_rollback.sql`.
6. Para el evento 9, ejecutar `20261119_001_rollback.sql`. También se detendrá si ya tiene tickets.
7. Para restaurar el precio anterior del evento 9, ejecutar `20261128_001_rollback.sql`.
8. Para volver del precio $10 al precio $6, ejecutar `20261205_001_rollback.sql`.
9. Para el evento 10, ejecutar `20261215_001_rollback.sql`. También se detendrá si ya tiene tickets.
10. Para volver del precio $6 al precio $5 del evento 10, ejecutar `20261215_002_rollback.sql`.
11. Para volver del precio $8 al precio $6 del evento 10, ejecutar `20261218_001_rollback.sql`.
12. Para volver del precio $10 al precio $8 del evento 10, ejecutar `20261226_001_rollback.sql`.

## Contadores estáticos

El contador de la landing se actualiza manualmente en `assets/events-config.js`.
Para saber el número real de entradas aprobadas por evento, ejecutar `consultar-contadores-eventos.sql` y copiar el valor de `vendidas`.
