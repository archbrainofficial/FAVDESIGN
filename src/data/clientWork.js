const files = import.meta.glob("../assets/client/cw-*.jpeg", { eager: true, query: "?url", import: "default" });

export const clientWork = Object.keys(files)
  .sort()
  .map((key, i) => ({ id: i + 1, image: files[key] }));