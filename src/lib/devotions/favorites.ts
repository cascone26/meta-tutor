// Favorites for the Devotions subject — novenas and feast-calendar entries.
// Own lane, same localStorage-only pattern as Guitar's progress.ts and
// Veritas's stars.ts, but not shared with either.

export interface DevotionFavorites {
  novenaIds: string[];
  feastKeys: string[]; // "MM-DD|Name" so same-day feasts can be favorited independently
}

const KEY = "devotions-favorites";

function defaults(): DevotionFavorites {
  return { novenaIds: [], feastKeys: [] };
}

export function getFavorites(): DevotionFavorites {
  if (typeof window === "undefined") return defaults();
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults(), ...JSON.parse(raw) } : defaults();
  } catch {
    return defaults();
  }
}

function save(f: DevotionFavorites) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(f));
}

export function toggleFavoriteNovena(novenaId: string): boolean {
  const f = getFavorites();
  const idx = f.novenaIds.indexOf(novenaId);
  if (idx >= 0) {
    f.novenaIds.splice(idx, 1);
    save(f);
    return false;
  }
  f.novenaIds.push(novenaId);
  save(f);
  return true;
}

export function isFavoriteNovena(novenaId: string): boolean {
  return getFavorites().novenaIds.includes(novenaId);
}

export function toggleFavoriteFeast(feastKey: string): boolean {
  const f = getFavorites();
  const idx = f.feastKeys.indexOf(feastKey);
  if (idx >= 0) {
    f.feastKeys.splice(idx, 1);
    save(f);
    return false;
  }
  f.feastKeys.push(feastKey);
  save(f);
  return true;
}

export function isFavoriteFeast(feastKey: string): boolean {
  return getFavorites().feastKeys.includes(feastKey);
}
