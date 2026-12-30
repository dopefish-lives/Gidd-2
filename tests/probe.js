// Appended only to disposable browser responses. Never enters a build.
window.recoveryProbe = () => {
  const pack = new $q(() => 4);
  pack.add(CA, 4);
  pack.add(mA, 23 * $(mA).stack);
  const blocked = pack.fabricate([[CA, 1]], _V, 3);
  const remaining = pack.get(CA);
  pack.set(mA, 21 * $(mA).stack);
  const fits = pack.fabricate([[CA, 1]], _V, 3);
  const shift = NA.landing(6);
  const restored = NA.restore(shift.serialize());
  const plant = new lB();
  const heat = plant.heatTime;
  plant.lined = true;
  const mast = NA.landing(6);
  mast.setDown();
  mast.skipScene();
  mast.arrive(AA.quarters.x);
  mast.collected.set(RA,4);
  mast.buildHouse();
  mast.drillLost=false;
  mast.heard.add('serial');
  mast.arrive(mast.mastX);
  mast.collected.set(oA,2);
  mast.collected.set(VA,7);
  const below=mast.beaconReady;
  mast.collected.set(VA,4);
  const first=ri(mast,_C);
  const repeat=ri(mast,_C);
  const before=mast.amount(VA);
  const repaired=mast.repairMast();
  const lane = [[Bq,0,iV,0,OA,0,0]];
  return {
    voices: Object.fromEntries([...document.querySelectorAll('#cast button')].map(button => {
      button.click();
      return [button.textContent, [...document.querySelectorAll('#takes button')].map(take => ({
        file: take.dataset.file, number: take.dataset.index,
        label: take.querySelector('b').textContent, condition: take.querySelector('small').textContent,
      }))];
    })),
    terrain: Object.fromEntries(yE), items: CC, supplies: Pq, construction: PB, plans: nV, fittings: zg,
    reactions: xE, archive: document.querySelector('#openArchive').textContent,
    layers: _A, hotbar: SB(), salvage: [Ao,$C.scrap],
    simulation: {tile:Y, surface:t, step:YA, ladder:kQ, weight:Do,
      motors:[0,1,2].map(n=>eB(n,false)), heat, lined:plant.heatTime},
    seed6: {seed:restored.groveSeed,width:shift.cols,rows:shift.tiles.length,
      name:shift.playerName,rooms:shift.network.facilities.rooms.map(r=>[r.kind,r.x,r.y])},
    checks: {
      mast:{below,first,repeat,before,repaired,scrap:mast.amount(VA),biomass:mast.amount(oA)},
      blocked,remaining,fits,kits:pack.get(_V),copper:pack.get(CA),
      gate:[9,10].map(p=>String(NI({hp:1,minPenetration:10},1,p))),
      tough:String(NI({hp:4,toughness:1},1,0)),
      arc:cQ(lane,0,0,0).length,
    },
  };
};
window.decodeAll = async () => {
  const ctx = new OfflineAudioContext(1,1,44100);
  const clips = new Set([...Object.values(iQ), ...Object.values(Ua), $a]);
  for (const clip of clips) {
    const bytes = Uint8Array.from(atob(clip.split(',')[1]), c=>c.charCodeAt(0));
    const buffer = await ctx.decodeAudioData(bytes.buffer);
    if (!buffer.length) throw Error('Empty sound');
  }
  return clips.size;
};
