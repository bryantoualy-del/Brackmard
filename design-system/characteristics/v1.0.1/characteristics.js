/* RPG Connect DS-CAR v1.0.1. The companion provides its own profile and roll handlers. */
(() => {
  'use strict';
  const abilities = [
    ['FOR', 'Force', 'strength'],
    ['DEX', 'Dextérité', 'dexterity'],
    ['CON', 'Constitution', 'constitution'],
    ['INT', 'Intelligence', 'intelligence'],
    ['SAG', 'Sagesse', 'wisdom'],
    ['CHA', 'Charisme', 'charisma']
  ];
  const signed = value => value < 0 ? '−' + Math.abs(value) : '+' + value;
  const iconRoot = 'assets/icons/gold/v1.0.1/webp/characteristics/';

  function mount(host, { profile, rollCheck, rollSave }) {
    const sheet = profile();
    for (const [ability, name, icon] of abilities) {
      const tile = document.createElement('div');
      tile.className = 'rpg-ds-characteristic';
      tile.dataset.ability = ability;
      tile.innerHTML = '<strong><span></span><img class="rpg-ds-characteristic-icon" width="25" height="27" alt=""><b></b></strong><button type="button"><span>Test</span><b></b></button><button type="button"><span>JDS</span><b></b></button>';

      const [score, check, save] = tile.children;
      const mastered = sheet.masteredSaves.includes(ability);
      tile.dataset.proficient = String(mastered);
      score.querySelector('span').textContent = ability;
      score.querySelector('img').src = iconRoot + icon + '.webp';
      score.querySelector('b').textContent = sheet.scores[ability];
      check.querySelector('b').textContent = signed(sheet.abilities[ability]);
      save.querySelector('b').textContent = signed(sheet.saves[ability]);
      check.setAttribute('aria-label', 'Test de ' + name);
      save.setAttribute('aria-label', 'Jet de sauvegarde de ' + name + (mastered ? ' · maîtrisé' : ''));
      check.addEventListener('click', () => rollCheck(ability));
      save.addEventListener('click', () => rollSave(ability));
      host.append(tile);
    }
  }

  window.RPGDesignCharacteristics = Object.freeze({ mount });
})();
