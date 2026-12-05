-- ============================================================
-- LA MUBI QR — Rollback 20261205_001
-- Restaura el precio del evento 9 a $6.00.
-- ============================================================

BEGIN;

UPDATE public.eventos
SET precio_usd = 6.00
WHERE id = 9;

COMMIT;

SELECT id, nombre, precio_usd, activo
FROM public.eventos
WHERE id = 9;
