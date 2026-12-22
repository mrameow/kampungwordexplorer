/* scenes.js — three short scenes from this game, filmed for its window in the "All games" menu. Not part of the game itself.
   len = seconds, ready = get the scene ready, play = what happens at which second. */
window.SCENES = (F, at) => [
  { len: 3.4, ready: () => { F.start(0); F.step(3); }, play: () => at([[0.2, () => F.tapThing(F.game.things[0])], [2.0, () => F.tapThing(F.game.things[2])]]) },
  { len: 3.4, ready: () => { F.start(2); F.step(3); }, play: () => at([[0.2, () => F.tapThing(F.game.things[1])], [2.0, () => F.tapThing(F.game.things[3])]]) },
  { len: 3, ready: () => { F.title(); F.step(1); }, play: () => at([]) }];
