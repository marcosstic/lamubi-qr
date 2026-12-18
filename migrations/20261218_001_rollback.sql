-- ============================================================
-- LA MUBI QR — Rollback 20261218_001
-- Restaura el precio del evento 10 a $6.00.
-- ============================================================

BEGIN;

UPDATE public.eventos
SET precio_usd = 6.00
WHERE id = 10;

COMMIT;

SELECT id, nombre, precio_usd, activo
FROM public.eventos
WHERE id = 10;
