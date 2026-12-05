import { useEffect, useState } from 'react';
export function useRemote(fetcher, dependencies = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [reload, setReload] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });
    Promise.resolve().then(() => fetcher(controller.signal)).then((data) => {
      if (!controller.signal.aborted) setState({ data, loading: false, error: null });
    }).catch((error) => { if (!controller.signal.aborted) setState({ data: null, loading: false, error }); });
    return () => controller.abort();
  }, [...dependencies, reload]);
  return { ...state, retry: () => setReload((x) => x + 1) };
}
