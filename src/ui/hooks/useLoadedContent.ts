import { useCallback, useEffect, useState } from "react";

/**
 * Estado de carga de un Markdown:
 * - `undefined`: cargando (o aún sin resolver)
 * - `null`: la referencia no existe / no hay contenido
 * - `string`: contenido listo
 */
export type LoadedContent = string | null | undefined;

export type ContentStatus = "idle" | "loading" | "ready" | "empty" | "error";

export interface LoadedContentState {
  content: LoadedContent;
  status: ContentStatus;
  retry: () => void;
}

interface InternalContentState {
  ref: string | undefined;
  attempt: number;
  content: string | null;
  status: Exclude<ContentStatus, "idle" | "loading">;
}

/**
 * Carga contenido Markdown bajo demanda distinguiendo entre vacío y error,
 * y exponiendo `retry()` para reintentar ante fallos de carga.
 * El loader debe ser una función estable (exportada a nivel de módulo).
 */
export function useLoadedContentState(
  ref: string | undefined,
  loader: (ref: string | undefined) => Promise<string | null>,
): LoadedContentState {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<InternalContentState | null>(null);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  useEffect(() => {
    if (!ref) return;
    let active = true;
    loader(ref).then(
      (value) => {
        if (!active) return;
        setState({
          ref,
          attempt,
          content: value,
          status: value ? "ready" : "empty",
        });
      },
      () => {
        if (!active) return;
        setState({ ref, attempt, content: null, status: "error" });
      },
    );
    return () => {
      active = false;
    };
  }, [ref, loader, attempt]);

  if (!ref) return { content: null, status: "idle", retry };
  if (!state || state.ref !== ref || state.attempt !== attempt) {
    return { content: undefined, status: "loading", retry };
  }
  return { content: state.content, status: state.status, retry };
}

/**
 * Carga contenido Markdown bajo demanda. El loader debe ser una función
 * estable (exportada a nivel de módulo) para evitar recargas entre renders.
 */
export function useLoadedContent(
  ref: string | undefined,
  loader: (ref: string | undefined) => Promise<string | null>,
): LoadedContent {
  return useLoadedContentState(ref, loader).content;
}
