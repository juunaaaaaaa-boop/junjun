/* =========================================
   AFTERPLAY — LOCAL STORAGE
========================================= */

const Storage = {

  prefix: "afterplay_",

  get(key, fallback = null) {
    try {
      const value = localStorage.getItem(this.prefix + key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      console.warn("Storage read error:", error);
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(
        this.prefix + key,
        JSON.stringify(value)
      );
      return true;
    } catch (error) {
      console.warn("Storage write error:", error);
      return false;
    }
  },

  getHighScore(gameId) {
    return this.get("score_" + gameId, 0);
  },

  saveHighScore(gameId, score) {
    const previous = this.getHighScore(gameId);

    if (score > previous) {
      this.set("score_" + gameId, score);
      return true;
    }

    return false;
  },

  getTheme() {
    return this.get("theme", "dark");
  },

  saveTheme(theme) {
    this.set("theme", theme);
  },

  getSound() {
    return this.get("sound", true);
  },

  saveSound(enabled) {
    this.set("sound", enabled);
  },

  getAllScores() {
    const scores = {};

    GAMES_DATA.forEach(game => {
      scores[game.id] = this.getHighScore(game.id);
    });

    return scores;
  },

  resetScores() {
    GAMES_DATA.forEach(game => {
      try {
        localStorage.removeItem(
          this.prefix + "score_" + game.id
        );
      } catch (error) {
        console.warn(error);
      }
    });
  }

};
