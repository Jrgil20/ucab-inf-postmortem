import { useEffect, useState } from "react";

/**
 * Estado de carga de un Markdown:
 * - `undefined`: cargando (o aún sin resolver)
 * - `null`: la referencia no existe / no hay contenido
 * - `string`: contenido listo
 */
export type LoadedContent = string | null | undefined;

interface ContentState {
  ref: string | undefined;
  content: LoadedContent;
}

/**
 * Carga contenido Markdown bajo demanda. El loader debe ser una función
 * estable (exportada a nivel de módulo) para evitar recargas entre renders.
 */
export function useLoadedContent(
  ref: string | undefined,
  loader: (ref: string | undefined) => Promise<string | null>,
): LoadedContent {
  const [state, setState] = useState<ContentState>({ ref: undefined, content: undefined });

  useEffect(() => {
    if (!ref) return;
    let active = true;
    loader(ref).then(
      (value) => {
        if (active) setState({ ref, content: value });
      },
      () => {
        if (active) setState({ ref, content: null });
      },
    );
    return () => {
      active = false;
    };
  }, [ref, loader]);

  if (!ref) return null;
  if (state.ref !== ref) return undefined;
  return state.content;
}
