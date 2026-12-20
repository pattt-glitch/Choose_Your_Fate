const main=document.querySelector('main');
const dialog=document.querySelector('dialog');
function display(html,screen){
 document.body.className=screen;
 main.innerHTML=html;
 main.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function artwork(sheet,n){
 const [cols,rows]=sheet==='scenes'?[3,3]:sheet==='covers'?[2,2]:[2,3];
 return `<div class="art"><img alt="" src="assets/images/${sheet}.png" style="--cols:${cols};--rows:${rows};--x:${n%cols};--y:${Math.floor(n/cols)}"></div>`;
}
function home(){
 display(`<div class="hero"><small>◆ &nbsp; Interactive stories &nbsp; ◆</small>
 <h1>Choose Your Fate</h1><p>Four stories. Twenty endings. Every decision matters.</p></div>
 <section class="grid">${games.map((g,i)=>`
 <button class="card ${g.id}" data-game="${i}">
 ${artwork('covers',i)}
 <span class="info"><small>${g.genre}</small><strong>${g.title}</strong>
 <span class="action">${g.start?'Start Game &nbsp; →':'Coming Soon'}</span></span></button>`).join('')}</section>`,'landing');
}
function preview(i){
 const g=games[i];
 dialog.querySelector('div').innerHTML=`${artwork('covers',i)}<h2 id="preview">${g.title}</h2>
 <small>${g.genre}</small><p>${g.intro}</p>${g.start?'<p>5 possible endings</p><button class="primary" data-start="'+i+'">Start Game</button>':'<p>Coming Soon</p>'}`;
 dialog.showModal();
}
function renderScene(state){
 const {game,id}=state;
 if(game.endings[id]) return ending(game,id,unlock(progress,id),state);
 const s=game.scenes[id];
 const index=id-1;
 const lines=resolve(s.text,state).split('|').join(' <br>');
 display(`<section class="stage ${game.id}">
 <nav><button data-home>← Home</button><small>${game.title}</small><button data-restart>Restart ↻</button></nav>
 <figure><img src="assets/images/${game.id}-${Math.floor(index/4)+1}.png" alt="${s.title}"
 style="transform:translate(${index%2*-50}%,${Math.floor(index/2)%2*-50}%)"></figure>
 <article><h2>${s.title}</h2><p>${lines}</p><strong>${s.question}</strong>
 ${choices(state).map((c,i)=>`<button class="choice" data-choice="${i}"><b>${'ABC'[i]}</b> ${c.label}</button>`).join('')}</article></section>`,'playing');
}
function meter(){
 return `<p>Collection Progress &nbsp; ${progress.size}/20 &nbsp; · &nbsp; ${progress.size*5}%</p><progress max="20" value="${progress.size}"></progress>`;
}
function count(g){return Object.keys(g.endings).filter(id=>progress.has(id)).length}
function ending(g,id,fresh,state){
 const e=g.endings[id];
 const bridge=state && e.lead ? resolve(e.lead,state) : '';
 display(`<section class="result"><small>${g.title}</small><h1>${e.title}</h1>
 ${artwork('results',e.art)}
 <div class="details"><small>${fresh?'✦ New ending unlocked':'Discovered'} · ${e.type} ending</small>
 <p>${bridge} ${e.text}</p><b>Endings discovered &nbsp; ${count(g)}/5</b>${meter()}
 <footer><button class="primary" data-start="${games.indexOf(g)}">Play Again</button>
 <button data-list>View Collection</button><button data-home>Return Home</button></footer></div></section>`,'finished');
}
function collection(){
 display(`<section class="library"><h1>Ending Collection</h1>${meter()}
 ${games.map(g=>`<h2>${g.title} · ${g.start?count(g)+'/5':'Coming Soon'}</h2>
 ${Object.keys(g.endings||{}).map(id=>progress.has(id)?`<button data-ending="${id}">✦ ${g.endings[id].title}</button>`:'<button disabled>◇ Locked</button>').join('')}`).join('')}
 <footer><button data-home>Return Home</button></footer></section>`,'archive');
}
