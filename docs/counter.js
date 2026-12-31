// Each public site accepts only its published vocabulary. Counts are per KST day and tab.
(() => {
  const allowed = new Set([
  "visit_photo_home"
]);
  const seen = new Set();
  const database = 'projects/eum-camp-guide-test-20260902/databases/(default)';
  window.eumCount = function count(metric) {
    if (location.protocol !== 'https:' || !["lgh5440.github.io"].includes(location.hostname) || !allowed.has(metric)) return;
    const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    const key = 'eum_cnt_' + day + '_' + metric;
    if (seen.has(key)) return;
    try { if (sessionStorage.getItem(key)) return; } catch { /* Storage can be disabled. */ }
    seen.add(key);
    try { sessionStorage.setItem(key, '1'); } catch { /* Keep in-document deduplication. */ }
    const write = {
      update: {name: database + '/documents/publicCounters/' + day + '/metrics/' + metric, fields: {}},
      updateMask: {fieldPaths: []},
      updateTransforms: [
        {fieldPath: 'count', increment: {integerValue: '1'}},
        {fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME'}
      ]
    };
    void fetch('https://firestore.googleapis.com/v1/' + database + '/documents:commit', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({writes: [write]}),
      credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', keepalive: true
    }).catch(() => {});
  };
})();
