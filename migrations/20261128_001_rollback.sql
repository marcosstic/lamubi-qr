-- ============================================================
-- LA MUBI QR — Rollback 20261128_001
-- Restaura el precio del evento 9 a $5.00.
--
-- Seguridad:
--   - Solo actualiza evento_id = 9.
--   - No toca tickets ni otros eventos.
-- ============================================================

BEGIN;

UPDATE public.eventos
SET precio_usd = 5.00
WHERE id = 9;

COMMIT;

-- Verificación posterior
SELECT id, nombre, precio_usd, activo
FROM public.eventos
WHERE id = 9;
