/* Uchqun Run • millisekund va metr. Brauzerda window.UchqunEncounter. */
(function (root) {
  'use strict';
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => { const t = clamp(n); return t*t*(3-2*t); };
  // Bir soniyadagi joriy tezlikka mos ogohlantirish masofasi.
  function warnDistance(level, metresPerSecond) {
    if (!(metresPerSecond > 0)) throw new RangeError('Tezlik musbat bo‘lishi kerak');
    return level.warningMs * metresPerSecond / 1000;
  }
  // msToPass = (obstacleDistance - runnerDistance) / speed * 1000.
  // Yo‘l chetiga siljish birliklari bir yo‘lak kengligiga nisbatan beriladi.
  function sample(level, msToPass, playerLane, reducedMotion=false) {
    const age=level.warningMs-msToPass;
    const visible=age>=0 && msToPass>=-320;
    const reveal=smooth(age/420);
    const retreat=smooth((680-msToPass)/480);
    const fade=smooth((msToPass+320)/320);
    const offset=level.animalSide;
    const cue=visible && msToPass>0 && msToPass<=level.actionCueMs && playerLane===level.lane;
    return {
      visible, cueText:cue ? level.instruction : '',
      blockedLane:level.lane,
      openLanes:[-1,0,1].filter(i=>i!==level.lane),
      obstacleOpacity:visible ? fade : 0,
      animalOpacity:visible ? reveal*(1-retreat) : 0,
      animalOffsetX:offset*(reducedMotion ? 0.53 : 0.08+0.54*reveal+0.18*retreat),
      animalLift:reducedMotion ? 0 : (level.flies ? 0.65*reveal+0.55*retreat : 0),
      animalCollides:false
    };
  }
  // Faqat g‘ov markazidan bir marta o‘tilganda chaqiring. X o‘qi -1,0,1.
  function crossed(previousDistance, distance, obstacleDistance) {
    return previousDistance < obstacleDistance && distance >= obstacleDistance;
  }
  function result(level, player) {
    if (Math.abs(player.laneX - level.lane) > 0.48) return 'clear';
    if (level.action==='jump' && player.jumpHeight >= 0.30) return 'clear';
    if (level.action==='slide' && player.sliding) return 'clear';
    if (player.invulnerable) return 'clear';
    return player.shield ? 'consumeShield' : 'hitObstacle';
  }
  const api={warnDistance,sample,crossed,result};
  if (typeof module==='object' && module.exports) module.exports=api;
  else root.UchqunEncounter=api;
})(globalThis);
