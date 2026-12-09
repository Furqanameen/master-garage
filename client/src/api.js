import { useEffect, useState } from 'react';
import { readBoot } from './boot.js';

export async function api(path, options = {}) {
  const res = await fetch('/api' + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    let msg = res.statusText;
    try { msg = (await res.json()).error || msg; } catch { /* ignore */ }
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

/** A request that failed because the resource does not exist (as opposed to a network/robots/5xx failure). */
export const isNotFound = (error) => error?.status === 404;

const fromBoot = (path) => {
  const hit = readBoot(path);
  return hit === undefined ? null : { data: hit, error: null, loading: false };
};

/**
 * Fetch JSON from the API; refetches whenever `path` changes.
 * Uses data the server embedded in the HTML when present, so the first render needs no request.
 * `data` is undefined (not null) until loaded, so destructuring defaults (`data: x = []`) apply.
 */
export function useApi(path) {
  const [state, setState] = useState(
    () => fromBoot(path) || { data: undefined, error: null, loading: true },
  );
  useEffect(() => {
    const hit = fromBoot(path);
    if (hit) { setState(hit); return undefined; }
    let live = true;
    setState({ data: undefined, error: null, loading: true });
    api(path)
      .then((data) => live && setState({ data, error: null, loading: false }))
      .catch((error) => live && setState({ data: undefined, error, loading: false }));
    return () => { live = false; };
  }, [path]);
  return state;
}
