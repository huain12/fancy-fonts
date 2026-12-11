/* Fancy Font Generator Pro — favorites.js
 * Favorite styles persisted in localStorage (key: ffp-favorites).
 * Stores style ids only; previews are re-rendered from the current input.
 */
(function () {
  'use strict';

  var KEY = 'ffp-favorites';
  var MAX_FAVORITES = 500;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) { return typeof id === 'string'; });
    } catch (e) {
      return [];
    }
  }

  function save(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_FAVORITES)));
      return true;
    } catch (e) {
      return false;
    }
  }

  function isFavorite(id) {
    return load().indexOf(id) !== -1;
  }

  function toggle(id) {
    var list = load();
    var idx = list.indexOf(id);
    var added;
    if (idx === -1) {
      if (list.length >= MAX_FAVORITES) return { added: false, full: true };
      list.push(id);
      added = true;
    } else {
      list.splice(idx, 1);
      added = false;
    }
    save(list);
    return { added: added, full: false };
  }

  function remove(id) {
    var list = load();
    var idx = list.indexOf(id);
    if (idx !== -1) { list.splice(idx, 1); save(list); }
  }

  function clearAll() {
    save([]);
  }

  window.FancyFavorites = {
    load: load,
    save: save,
    isFavorite: isFavorite,
    toggle: toggle,
    remove: remove,
    clearAll: clearAll
  };
})();
