export type MarkdownModuleLoader = () => Promise<unknown>;

export interface MarkdownCollection {
  /** Rutas relativas disponibles, ordenadas alfabéticamente. */
  refs: string[];
  /** Carga el Markdown bajo demanda; devuelve null si la referencia no existe. */
  load(ref: string | undefined): Promise<string | null>;
}

/**
 * Envuelve un `import.meta.glob` sin `eager` para cargar los Markdown como
 * chunks separados y resolverlos por ruta relativa a la carpeta indicada.
 */
export function createMarkdownCollection(
  modules: Record<string, MarkdownModuleLoader>,
  prefix: string,
): MarkdownCollection {
  const loaders: Record<string, MarkdownModuleLoader> = {};
  for (const [path, loader] of Object.entries(modules)) {
    loaders[path.replace(prefix, "")] = loader;
  }

  return {
    refs: Object.keys(loaders).sort((a, b) => a.localeCompare(b, "es")),
    async load(ref) {
      if (!ref) return null;
      const loader = loaders[ref];
      if (!loader) return null;
      const resolved: unknown = await loader();
      const value =
        typeof resolved === "string"
          ? resolved
          : (resolved as { default?: unknown } | null)?.default;
      return typeof value === "string" ? value : null;
    },
  };
}
