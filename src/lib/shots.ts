// Screenshots of the Toledo apps, keyed by "app/name" (e.g. "explorer/presets").
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/{apps,pjm}/**/*.png", { eager: true });

export const shots: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.replace("../assets/apps/", "").replace("../assets/", "").replace(/\.png$/, ""), mod.default])
);

export function shot(key: string): ImageMetadata {
  const s = shots[key];
  if (!s) throw new Error(`No screenshot for "${key}"`);
  return s;
}
