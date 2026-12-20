function startGame(game) {
 return {game, id:game.start, flags:{}};
}
function choices(state) {
 const scene = state.game.scenes[state.id];
 return scene ? scene.choices.filter(c=>!c.requires || state.flags[c.requires]) : [];
}
function resolve(value,state){
 return typeof value === "function" ? value(state.flags) : value;
}
function decide(state,index) {
 const choice = choices(state)[index];
 const to=resolve(choice?.to,state);
 if (!(state.game.scenes[to] || state.game.endings[to]))
  throw Error('Invalid choice at '+state.id);
 return {game:state.game,id:to,flags:{...state.flags,...choice.set}};
}
