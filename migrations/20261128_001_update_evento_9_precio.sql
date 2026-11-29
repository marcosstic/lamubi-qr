-- ============================================================
-- LA MUBI QR — Migración 20261128_001
-- Cambia el precio del evento 9:
--   TU ERES MALA - STUFFA
--   De $5.00 a $6.00
--
-- Seguridad:
--   - Solo actualiza evento_id = 9.
--   - No modifica tickets existentes.
--   - No toca otros eventos.
--   - Transaccional e idempotente.
-- ============================================================

BEGIN;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM public.eventos WHERE id = 9
    ) THEN
        RAISE EXCEPTION 'El evento 9 no existe';
    END IF;
END $$;

UPDATE public.eventos
SET precio_usd = 6.00
WHERE id = 9;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM public.eventos
        WHERE id = 9
          AND precio_usd = 6.00
    ) THEN
        RAISE EXCEPTION 'El evento 9 no quedó con el precio esperado';
    END IF;
END $$;

COMMIT;

-- Verificación posterior
SELECT id, nombre, precio_usd, activo
FROM public.eventos
WHERE id = 9;

-- Los tickets ya existentes conservan su monto original.
SELECT id, evento_id, monto, estado
FROM public.verificaciones_pagos
WHERE evento_id = 9
ORDER BY id DESC
LIMIT 5;
