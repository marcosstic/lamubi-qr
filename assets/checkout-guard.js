// ============================================================
// LA MUBI - Guardia del flujo de compra
// Evita que un usuario llegue directo a las páginas del carrito
// saltándose la landing. Usa sessionStorage: el permiso vive
// únicamente en la pestaña actual.
// ============================================================

(function () {
    'use strict';

    const STATE_KEY = 'lamubi-checkout-state';
    const REDIRECT_URL = 'index.html#proximos-eventos';
    const MAX_AGE_MS = 2 * 60 * 60 * 1000;
    const STEP_ORDER = {
        event: 1,
        details: 2,
        payment: 3
    };
    const TRANSIENT_KEYS = ['lamubi-form-data', 'lamubi-purchase'];

    function safeGet(storage, key) {
        try {
            return storage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function safeSet(storage, key, value) {
        try {
            storage.setItem(key, value);
            return true;
        } catch (error) {
            return false;
        }
    }

    function safeRemove(storage, key) {
        try {
            storage.removeItem(key);
        } catch (error) {
            // Ignorar bloqueos de almacenamiento.
        }
    }

    function readState() {
        const raw = safeGet(sessionStorage, STATE_KEY);
        if (!raw) return null;

        try {
            const state = JSON.parse(raw);
            if (!state || typeof state !== 'object') return null;
            return state;
        } catch (error) {
            return null;
        }
    }

    function writeState(state) {
        return safeSet(sessionStorage, STATE_KEY, JSON.stringify(state));
    }

    function isExpired(state) {
        if (!state || !state.startedAt) return true;
        return (Date.now() - Number(state.startedAt)) > MAX_AGE_MS;
    }

    function clearTransientData() {
        TRANSIENT_KEYS.forEach((key) => safeRemove(localStorage, key));
    }

    function clearCheckout() {
        clearTransientData();
        safeRemove(localStorage, 'lamubi-evento-id');
        safeRemove(sessionStorage, STATE_KEY);
    }

    function createId() {
        if (window.crypto?.randomUUID) {
            return window.crypto.randomUUID();
        }
        return `checkout-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    function start(eventId) {
        clearTransientData();

        const state = {
            id: createId(),
            eventId: Number(eventId),
            step: 'event',
            startedAt: Date.now(),
            updatedAt: Date.now()
        };

        safeSet(localStorage, 'lamubi-evento-id', String(eventId));
        writeState(state);

        return state;
    }

    function advance(step) {
        const state = readState();
        if (!state || !STEP_ORDER[step] || isExpired(state)) return null;

        const currentRank = STEP_ORDER[state.step] || 0;
        const nextRank = STEP_ORDER[step];

        if (nextRank < currentRank) return state;

        const nextState = {
            ...state,
            step,
            updatedAt: Date.now()
        };

        writeState(nextState);
        return nextState;
    }

    function requireStep(requiredStep) {
        const state = readState();
        const requiredRank = STEP_ORDER[requiredStep] || 0;
        const currentRank = state ? (STEP_ORDER[state.step] || 0) : 0;

        if (!state || isExpired(state) || currentRank < requiredRank) {
            clearCheckout();
            window.location.replace(REDIRECT_URL);
            return false;
        }

        return true;
    }

    function getStoredEventId() {
        const rawFormData = safeGet(localStorage, 'lamubi-form-data');
        if (rawFormData) {
            try {
                const formData = JSON.parse(rawFormData);
                const id = Number(formData?.eventoId);
                if (Number.isFinite(id) && id > 0) return id;
            } catch (error) {
                // Continuar con el resto de fuentes.
            }
        }

        const state = readState();
        if (state?.eventId) {
            const id = Number(state.eventId);
            if (Number.isFinite(id) && id > 0) return id;
        }

        const storedId = Number(safeGet(localStorage, 'lamubi-evento-id'));
        return Number.isFinite(storedId) && storedId > 0 ? storedId : 0;
    }

    function requirePurchasableEvent(eventId) {
        const id = Number(eventId ?? getStoredEventId());
        if (!Number.isFinite(id) || id <= 0) return true;

        const event = window.LAMUBI_EVENTS?.getById?.(id);
        if (!event || !window.LAMUBI_EVENTS?.isPurchasable?.(id)) {
            window.location.replace(REDIRECT_URL);
            return false;
        }

        return true;
    }

    window.LAMUBI_CHECKOUT = Object.freeze({
        start,
        advance,
        requireStep,
        requirePurchasableEvent,
        getState: readState
    });

    const script = document.currentScript || document.querySelector('script[data-required-step]');
    const requiredStep = script?.dataset?.requiredStep;

    if (requiredStep) {
        requireStep(requiredStep);
    }
})();
