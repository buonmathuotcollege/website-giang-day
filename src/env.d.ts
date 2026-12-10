/// <reference path="../.astro/types.d.ts" />

declare module 'alpinejs' {
  export interface AlpineInstance {
    plugin(plugin: unknown): void;
    data(name: string, callback: (...args: any[]) => any): void;
    start(): void;
  }
  const Alpine: AlpineInstance;
  export default Alpine;
}

declare module '@alpinejs/collapse' {
  const collapse: unknown;
  export default collapse;
}
