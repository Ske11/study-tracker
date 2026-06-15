const SK = "lc-tracker-v3";

function localLoad() {
  try {
    return JSON.parse(localStorage.getItem(SK)) || [];
  } catch {
    return [];
  }
}

function localSave(data) {
  try {
    localStorage.setItem(SK, JSON.stringify(data));
  } catch {}
}

export const db = {
  async load() {
    return localLoad();
  },

  save(data) {
    localSave(data);
    return Promise.resolve();
  },
};
