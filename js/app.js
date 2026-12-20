const games=[island,survivor,room,millionaire];
const progress=loadProgress(games);
let state;
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button || button.disabled || event.detail>1) return;
 const d=button.dataset;
 if(button.id==='close') return dialog.close();
 if(button.id==='home'||'home' in d){ state=null; return home(); }
 if(button.id==='collection'||'list' in d){ state=null; return collection(); }
 if('game' in d){
  if(!games[d.game].start || matchMedia('(max-width: 767px)').matches) return preview(d.game);
  state=startGame(games[d.game]);
 } else if('start' in d){
  dialog.close();
  state=startGame(games[d.start]);
 } else if('restart' in d) state=startGame(state.game);
 else if('choice' in d) state=decide(state,d.choice);
 else if(d.ending) return ending(games.find(g=>g.endings?.[d.ending]),d.ending,false);
 else return;
 renderScene(state);
});
home();
