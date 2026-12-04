(() => {
  'use strict';
  const concepts = {
    A: {
      kicker: 'Alternative A / Shorter material travel',
      title: 'Bring the process closer together.',
      caption: 'The revised A model compresses the material-recovery sequence and studies the travel demand carried by each route. It has the lowest center-based product travel of these three concepts.',
      scaleTitle: 'Reading A’s travel scale',
      scale: 'Green represents shorter full trips (150 ft or less), yellow is around 300 ft, and red represents longer full trips (450 ft or more). The heat reflects the trips using a location, not just the local segment length. Gray is unused or unscored floor.',
      alt: 'Alternative A: dimensioned recovery-center layout with material movement routes and a green-to-red scale of weighted full-trip travel lengths.',
      values: [15907.5, 20372.5, 19638, 9353.5],
      area: [83650, 16025, 0, 34725],
      note: 'A uses the smallest circulation reservation and a compact process sequence. Shared paths and concentrated equipment activity remain design tradeoffs.'
    },
    B: {
      kicker: 'Alternative B / Recommended concept',
      title: 'See where movements interact.',
      caption: 'The revised B model separates equipment directions, provides staff paths, and adds a west freight bypass. Its heatmap highlights the interactions that still need attention.',
      scaleTitle: 'Reading B’s interaction scale',
      scale: 'Green indicates separated or same-direction activity. Yellow and orange show shared, nearby, or crossing activity. Red identifies the highest modeled interaction concern. Gray has no quantified nearby stream.',
      alt: 'Alternative B: a dimensioned 480-by-280-foot facility layout showing 13 departments, directional movement routes, and relative traffic-interaction heat. The native legend distinguishes movement families and higher-interaction areas.',
      values: [16156.5, 20103, 19327, 9646.5],
      area: [84782, 24413, 0, 25205],
      note: 'B dedicates the most floor area to circulation of the three concepts, making traffic separation an explicit space decision.'
    },
    C: {
      kicker: 'Alternative C / More operating flexibility',
      title: 'Make room for a change in work.',
      caption: 'The revised C model adds 4,116 ft² of active shared clean work and a movable Testing–Refurbishment boundary. The blue hatched work area is separate from the background adaptability scale.',
      scaleTitle: 'Reading C’s adaptability scale',
      scale: 'Green marks reserved or less adaptable common floor; yellow is intermediate; red marks more adaptable common floor. Blue hatching identifies active shared clean work and is excluded from that background scale. Red here does not mean higher traffic conflict.',
      alt: 'Alternative C: dimensioned recovery-center layout with movement routes, a background adaptability heatmap, and a separate blue hatched shared clean-work area.',
      values: [16286.5, 21080.5, 22525, 8790],
      area: [85056, 19114, 4116, 26114],
      note: 'C adds a shared clean-work zone and a boundary that can transfer 2,240 ft² between Testing and Refurbishment. Those options require scheduling and a valid equipment test-fit.'
    }
  };
  const baseline = [18520, 25210, 23360, 10140];
  const families = ['product', 'equipment', 'personnel', 'inventory'];
  const areas = ['departments', 'circulation', 'shared', 'common'];
  const byId = id => document.getElementById(id);
  const number = value => value.toLocaleString('en-US', {maximumFractionDigits: 1});
  if (!byId('layout-image')) return;
  function selectConcept(key, announce) {
    const data = concepts[key];
    if (!data) return;
    document.querySelectorAll('[data-concept]').forEach(button => {
      const active = button.dataset.concept === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    byId('concept-kicker').textContent = data.kicker;
    byId('concept-title').textContent = data.title;
    byId('map-caption').textContent = data.caption;
    byId('scale-heading').textContent = data.scaleTitle;
    byId('scale-description').textContent = data.scale;
    byId('layout-image').src = '../../assets/facility/layout-' + key.toLowerCase() + '.webp';
    byId('layout-image').alt = data.alt;
    byId('full-map-link').href = '../../assets/facility/layout-' + key.toLowerCase() + '.png';
    const caption = document.querySelector('.case-results-table caption');
    if (caption) caption.textContent = 'Alternative ' + key + ' compared with the existing layout';
    byId('selected-column').textContent = 'Layout ' + key;
    byId('allocation-concept').textContent = key;
    byId('allocation-note').textContent = data.note;
    families.forEach((family, i) => {
      byId(family + '-value').textContent = number(data.values[i]);
      byId(family + '-reduction').textContent = ((1 - data.values[i] / baseline[i]) * 100).toFixed(1) + '%';
    });
    areas.forEach((area, i) => {
      byId(area + '-value').textContent = number(data.area[i]) + ' ft²';
      byId('allocation-' + area).style.width = (data.area[i] / 134400 * 100) + '%';
    });
    if (announce) byId('concept-status').textContent = 'Alternative ' + key + ' selected. Heatmap, legend, travel results, and floor allocation updated.';
  }
  document.querySelectorAll('[data-concept]').forEach(button => button.addEventListener('click', () => selectConcept(button.dataset.concept, true)));
})();
