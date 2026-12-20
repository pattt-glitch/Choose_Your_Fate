const key = 'chooseYourFate_progress_v1';
function warn() {
 document.querySelector('aside').textContent='Browser storage unavailable or unreadable. New discoveries may last only for this visit.';
}
function loadProgress(games) {
 const valid = games.flatMap(g=>Object.keys(g.endings || {}));
 try {
  const data=JSON.parse(localStorage.getItem(key) ?? '[]');
  return new Set(data.filter(id=>valid.includes(id)));
 } catch { warn(); return new Set(); }
}
function unlock(progress,id) {
 if(progress.has(id)) return false;
 progress.add(id);
 try { localStorage.setItem(key,JSON.stringify([...progress])); }
 catch { warn(); }
 return true;
}
