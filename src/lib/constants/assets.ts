export const ASSETS_PATH = "/assets" as const;

export function assetPath(fileName: string) {
  return `${ASSETS_PATH}/${fileName}`;
}