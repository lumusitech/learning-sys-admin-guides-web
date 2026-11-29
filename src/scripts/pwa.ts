/**
 * Registro del service worker y aviso de actualización.
 *
 * La política llega en `version.json` (optional/required). El service worker
 * espera a que el usuario acepte; no se activa solo para no romper la sesión.
 */

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

type UpdateInfo = { version: string; policy: 'optional' | 'required' };

function initPwa(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  const dialog = document.querySelector<HTMLElement>('[data-pwa-update]');
  if (!dialog) return;

  const refresh = dialog.querySelector<HTMLButtonElement>('[data-pwa-refresh]');
  const dismiss = dialog.querySelector<HTMLButtonElement>('[data-pwa-dismiss]');
  const title = dialog.querySelector<HTMLElement>('[data-pwa-title]');
  const message = dialog.querySelector<HTMLElement>('[data-pwa-message]');
  const kicker = dialog.querySelector<HTMLElement>('[data-pwa-kicker]');

  let waiting: ServiceWorker | null = null;
  let reloadRequested = false;
  let updateInfo: UpdateInfo = { version: '', policy: 'optional' };

  const hide = (): void => {
    dialog.hidden = true;
    dialog.dataset.required = 'false';
  };

  const show = async (worker: ServiceWorker): Promise<void> => {
    waiting = worker;

    try {
      const response = await fetch(`${BASE}version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (response.ok) {
        const data = (await response.json()) as Partial<UpdateInfo>;
        updateInfo = {
          version: typeof data.version === 'string' ? data.version : '',
          policy: data.policy === 'required' ? 'required' : 'optional',
        };
      }
    } catch {
      updateInfo = { version: '', policy: 'optional' };
    }

    if (updateInfo.policy === 'optional' && updateInfo.version) {
      try {
        if (sessionStorage.getItem(`pwa-dismissed-${updateInfo.version}`) === '1') return;
      } catch {
        /* almacenamiento no disponible */
      }
    }

    const required = updateInfo.policy === 'required';
    dialog.dataset.required = required ? 'true' : 'false';
    if (kicker) kicker.textContent = required ? 'Actualización obligatoria' : 'Actualización';
    if (title) {
      title.textContent = required ? 'Actualiza para continuar' : 'Nueva versión disponible';
    }
    if (message) {
      message.textContent = required
        ? 'Esta versión corrige un problema de interfaz. Actualiza para seguir usando la app.'
        : 'Hay una versión nueva del contenido. Puedes actualizar ahora o seguir con la versión actual.';
    }
    if (dismiss) dismiss.hidden = required;
    if (refresh) {
      refresh.disabled = false;
      refresh.textContent = 'Actualizar ahora';
    }

    dialog.hidden = false;
    refresh?.focus();
  };

  refresh?.addEventListener('click', () => {
    if (!waiting) {
      location.reload();
      return;
    }

    reloadRequested = true;
    refresh.disabled = true;
    refresh.textContent = 'Actualizando…';
    waiting.postMessage({ type: 'SKIP_WAITING' });
  });

  dismiss?.addEventListener('click', () => {
    if (dialog.dataset.required === 'true') return;
    if (updateInfo.version) {
      try {
        sessionStorage.setItem(`pwa-dismissed-${updateInfo.version}`, '1');
      } catch {
        /* almacenamiento no disponible */
      }
    }
    hide();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.dataset.required !== 'true') {
      hide();
    }
  });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadRequested) location.reload();
  });

  navigator.serviceWorker
    .register(`${BASE}sw.js`, { scope: BASE, updateViaCache: 'none' })
    .then((registration) => {
      if (registration.waiting) void show(registration.waiting);

      registration.addEventListener('updatefound', () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state !== 'installed') return;
          if (!navigator.serviceWorker.controller) return;
          void show(registration.waiting ?? installing);
        });
      });

      const check = (): void => {
        if (navigator.onLine) void registration.update().catch(() => undefined);
      };

      window.addEventListener('online', check);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
      setInterval(check, 30 * 60 * 1000);
    })
    .catch(() => undefined);

  if (navigator.storage?.persist) {
    void navigator.storage.persist().catch(() => undefined);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPwa, { once: true });
} else {
  initPwa();
}
