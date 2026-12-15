-- ============================================================
-- LA MUBI QR — Rollback 20261215_002
-- Restaura el precio del evento 10 a $5.00.
-- ============================================================

BEGIN;

UPDATE public.eventos
SET precio_usd = 5.00
WHERE id = 10;

COMMIT;

SELECT id, nombre, precio_usd, activo
FROM public.eventos
WHERE id = 10;
