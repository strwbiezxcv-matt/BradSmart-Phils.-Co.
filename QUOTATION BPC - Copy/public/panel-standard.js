(function (root, factory) {
  if (typeof module === 'object') module.exports = factory();
  else root.PanelStandard = factory();
})(this, function () {
  'use strict';

  const voltageColumns = Object.freeze({
    220: 'kaic230', 230: 'kaic230', 240: 'kaic230', 380: 'kaic380',
    400: 'kaic400', 415: 'kaic400', 440: 'kaic440', 460: 'kaic440',
    480: 'kaic480N', 600: 'kaic600'
  });
  const standardFamily = /^(?:MCB (?:63|125)AF|MCCB (?:100|250|300-630)AF)$/;
  const fallbackNote = 'Standard busbar length not available - legacy rule used';
  const appliesToPanel = input => (input.profile || 'BRADSMART') === 'BRADSMART' && (input.panelType || 'PANELBOARD') === 'PANELBOARD';

  function kaicForVoltage(breaker, voltage) {
    const v = Number(String(voltage ?? '').trim().replace(/V$/i, ''));
    if (breaker?.origin_series) return breaker[voltageColumns[v]] || 'N/A';
    return breaker?.[[220, 230, 240].includes(v) ? 'kaic240' : 'kaic480'] || '';
  }

  function breakerFrame(breaker) {
    const label = String(breaker?.atf ?? '').match(/(\d+)\s*AF\b/i);
    return label ? Number(label[1]) : null;
  }

  function breakerType(breaker) {
    return String(breaker?.type || breaker?.source_type || '').toUpperCase().match(/\b(MCCB|MCB)\b/)?.[1];
  }

  function familyForBreaker(breaker) {
    if (!breaker) return null;
    if (standardFamily.test(breaker.standard_family)) return breaker.standard_family;
    if (!breaker.origin_series) return null;
    const frame = breakerFrame(breaker);
    if (!frame) return null;
    const type = breakerType(breaker);
    if (type === 'MCB') return frame <= 63 ? 'MCB 63AF' : frame === 125 ? 'MCB 125AF' : null;
    if (type !== 'MCCB') return null;
    if (frame === 100) return 'MCCB 100AF';
    if (frame >= 125 && frame <= 250) return 'MCCB 250AF';
    if ([400, 600, 630].includes(frame)) return 'MCCB 300-630AF';
    return null;
  }

  function lengthRow(breaker, rows) {
    const family = familyForBreaker(breaker);
    if (!family) return null;
    const frame = breakerFrame(breaker);
    const listedFrame = family === 'MCB 63AF' ? 63 : frame === 630 ? 600 : frame;
    const type = breakerType(breaker);
    return rows.find(row => row.type === type && row.pole === Number(breaker.pole) && row.frame === listedFrame) || null;
  }

  function layoutBranches(branches) {
    const layout = [];
    const maxDisplayedLayers = 10000;
    let branchCount = 0;
    let layers = 0;
    let openPole = null;
    for (const row of branches) {
      if (!row?.model || !Number(row.qty)) continue;
      const {model, atf, pole, origin_series} = row;
      const breaker = {model, atf, pole, origin_series};
      const poleCount = Number(pole);
      const knownPole = Number.isInteger(poleCount) && poleCount > 0;
      let remaining = Number(row.qty);
      branchCount += remaining;
      if (knownPole && openPole === poleCount) {
        if (layers <= maxDisplayedLayers) layout[layers - 1].right = breaker;
        remaining--;
      }
      const perLayer = knownPole ? 2 : 1;
      const added = Math.ceil(remaining / perLayer);
      for (let index = 0; index < added && layers + index < maxDisplayedLayers; index++) {
        const right = knownPole && remaining > index * perLayer + 1 ? breaker : null;
        layout.push({layer: layers + index + 1, left: breaker, right});
      }
      layers += added;
      openPole = knownPole && remaining % 2 === 1 ? poleCount : null;
    }
    return {layout, layers, branchCount, layoutComplete: layout.length === layers};
  }

  return {appliesToPanel, kaicForVoltage, familyForBreaker, lengthRow, layoutBranches, voltageColumns, fallbackNote};
});
