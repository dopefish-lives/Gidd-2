const ww = ["Planet", "Personnel", "Expedition", "LIVE"],
  Yw = [
    [
      "Bea",
      "Finish the greenhouse job.",
      "She keeps two sandwiches in the pod. One goes in her coat. The other goes in the little compartment marked FIRST AID.",
    ],
    [
      "Nia",
      "Visit the mechanic’s truck.",
      "Her first invoice to Live-D was for towing the service depot. Asked where she had towed it, she wrote “closer to the people who need it.”",
    ],
    [
      "Mos",
      "Check in at the freight chute.",
      "He knows which cabin you live in by the sound of the chute. Number three has a loose elbow. Number four whistles. Nobody has shipped anything from number five in years.",
    ],
    [
      "Lars",
      "Return a survey recorder.",
      "Lars ran a cinema in the mess hall. He showed the same film every Thursday. On the last Thursday he let the crew vote on where to pause it.",
    ],
    [
      "Finn",
      "Make contact at the second relay.",
      "The survey kit came with a set of numbered aluminium markers. Finn turned them over and scratched arrows on the backs. The numbers tell you where you are. The arrows get you home.",
    ],
  ],
  YI = {
    mess: [
      "The ninth lunch",
      "The kitchen issued 8 hot meals and 1 empty soup urn. Someone had written a name on the urn in white enamel.",
      "The cook kept the requisition slip. “If anyone asks, I fed 9. I want that in writing.”",
    ],
    pump: [
      "Calibration",
      "There’s a line scratched inside the soup urn. Full to the line, it weighed exactly as much as the lift operator.",
      "On the back of the gauge card, somebody has shown their working. They remembered to subtract the weight of his boots.",
    ],
    repair: [
      "Size 44",
      "Job ticket 117. Weld 2 steel toe caps to the bottom of 1 soup urn. Check that both feet sit squarely on the operator’s pedal.",
      "The mechanic charged 6 minutes for the welding and 40 for painting on the moustache.",
    ],
    dispatch: [
      "Relief operator",
      "LIVE-A would only raise the last cage if someone stayed below with a foot on the pedal. The operator asked if he could send up his crew, then call the empty cage back.",
      "“An empty cage,” LIVE-A explained, “has no reason to travel.”",
    ],
  };
function XB(E) {
  const A = [];
  function V(M, B, Q, C, I, o, i, h) {
    A.push({
      section: M,
      id: B,
      title: Q,
      source: C,
      unlocked: !E.crash && I,
      hint: o,
      text: i,
      person: h,
    });
  }
  V(
    "Planet",
    "world",
    "Mellanland",
    "Live-A · Landing survey",
    !0,
    "Land on the planet.",
    [
      "The first supply ship stopped here for eleven minutes. Its Swedish flight plan listed the stop as MELLANLANDNING. The label printer on the ground had room for ten letters.",
      "By the time a second ship arrived, someone had bolted the label above the lift. The name stuck.",
      "The western uplands have fresh water, breathable air, and a return service on alternate Thursdays. The timetable does not specify which Thursdays.",
    ],
  ),
    V(
      "Planet",
      "coil-shell",
      "The coil shell",
      "Mellanland · Palaeontology",
      !!E.network?.fossil,
      "Excavate a fossil.",
      [
        "The coil shell lived in slow rivers. When the water rose, it sealed itself inside its shell and waited for the river to return to its old course.",
        "The first specimen was sent to Earth for dating. It came back stamped EXPIRED.",
      ],
    ),
    V(
      "Planet",
      "waterline",
      "The high-water mark",
      "Mast 03 · Weather service",
      E.broadcasting || !E.solo,
      "Repair the antenna.",
      [
        "The lake below the landing site rises every afternoon, even in a dry summer. Meltwater comes up through the old shafts as the sun warms the far side of the ridge.",
        "The surveyors painted a white line on the radio mast to mark the highest recorded flood. Then they found a second line inside the transmitter.",
      ],
    ),
    V(
      "Planet",
      "spring",
      "The blue river",
      "East Meadow · Well register",
      E.bucket !== "none",
      "Make a bucket.",
      [
        "A dye test connected the pool beneath the meadow to a spring nearly nine kilometres away. The first thing to turn blue was the snow on the ridge.",
        "For three days the crew walked the length of an underground river in broad daylight. On the fourth it snowed again.",
      ],
    ),
    V(
      "Planet",
      "ridge",
      "Rootwild",
      "Lift register · First descent",
      E.trip > 0,
      E.network ? "Dig down 6 m." : "Ride the mine lift.",
      [
        "Below the brown soil the roots run sideways, sometimes for hundreds of metres. On the first survey, a single root crossed the border between six separate timber concessions.",
        "The tree above it still has six little brass plaques.",
      ],
    ),
    V(
      "Planet",
      "rift",
      "Svavel Rift",
      "Live-A · Heat survey",
      E.deepestLayer >= 3,
      "Reach the third layer.",
      [
        "Here the rock splits into long, level tubes. Sulphur collects in yellow fringes around the vents. The first crew hung their wet gloves over them at the end of each shift.",
        "A later survey found twelve pairs of copper press studs, neatly arranged in a row.",
      ],
    ),
    V(
      "Planet",
      "deep",
      "Norrsken Deep",
      "Field notes · Lower survey",
      E.deepestLayer >= 4,
      "Reach the fourth layer.",
      [
        "The glow moves up the ice chimneys in pale green curtains. The crew called it norrsken, the northern lights. A compass down here points at whichever wall is closest.",
        "Kill your lamp and you can follow the old drill holes by the light that leaks through them. Keep clear of the arcs.",
      ],
    ),
    V(
      "Personnel",
      "Bosse",
      E.playerName,
      "0471 · Mining Operations Manager",
      !0,
      "Land on the planet.",
      [
        "Bo grew up in Svappavaara, outside Kiruna. At fifteen he turned his mom’s Volvo into a tractor he could legally drive to school. He’d cleared it with everyone but Mom.",
        "He hauled timber in Norrbotten for twelve years, until the trees were granted legal personhood. The subsequent referendum on a global logging ban passed by eight billion votes.",
        "He became a miner at Kiruna’s Kiirunavaara mine. He’d just clocked out when they sent him back down on a rescue mission.",
        "He lost both parents in the Sixth Eco-Collapse War. On winter Sundays he used to take Dad ice fishing on the snowmobile. Black coffee, a tin of snus, and six hours together without either of them having to think of anything to say.",
        "Live-D calls him Employee 0471." +
          (E.playerName === "Bosse" ? " He answers to Bosse." : ""),
      ],
      "Bosse",
    );
  const q = aC(E);
  for (const [M, B, Q] of Yw) {
    const C = aB(E, M);
    V(
      "Personnel",
      M,
      M,
      C.id + " · " + C.role,
      q.includes(M),
      B,
      [Q, C.memo],
      M,
    );
  }
  V(
    "Expedition",
    "seeds",
    "Emergency rations",
    "Live-A · Service tunnel",
    E.pantry === "seeds" || !E.solo,
    "Open the Live-A lockers.",
    [
      "Inside the last locker, a packet of tomato seeds. On the back someone has crossed out “Days to maturity” and written “Days to lunch”.",
      "The number underneath is 78.",
    ],
  );
  for (const [M, [B, Q]] of hg.entries())
    V(
      "Expedition",
      "find-" + M,
      B,
      M === 2 ? "Live-B · Retrieval manifest" : "Live-A · Recovered effects",
      E.finds > M,
      "Recover scrap on " + (M + 1) + (M ? " separate trips." : " trip."),
      [Q],
    );
  V(
    "Expedition",
    "crawler",
    "Freight crawler 17",
    "Rootwild · Crew log",
    E.recovered.has("ridge"),
    "Copy the crawler blueprint.",
    [Cq.ridge.note],
  ),
    V(
      "Expedition",
      "borer",
      "Boring rig 04",
      "Glass Hollow · Crew log",
      E.recovered.has("glass"),
      "Copy the boring rig blueprint.",
      [Cq.glass.note],
    ),
    V(
      "LIVE",
      "live-d",
      "LIVE-D · Dual control",
      "STUGA · User agreement · In service",
      E.sheltered || !E.solo,
      "Assemble the cabin.",
      [
        "Welcome to LIVE-D, the fourth generation of the corporate AI that manages most planetary and interstellar travel. We’re with you all the way.",
        "You may still see LIVE-A, LIVE-B, or LIVE-C on equipment and personnel files. These letters identify the system that first registered the item or individual. All three systems have been decommissioned.",
        "For your safety, decisions involving a human life now require the agreement of two independent intelligences.",
        "Both copies of LIVE-D are online.",
      ],
    ),
    V(
      "LIVE",
      "live-a",
      "LIVE-A · Manual override",
      "Crawler 17 · Flight inquiry · Decommissioned",
      E.recovered.has("ridge"),
      "Copy the crawler blueprint in Rootwild.",
      [
        "The first LIVE could bring a ship home with the entire crew unconscious. At Vinga Station, a pilot tried to land one himself.",
        "When he pulled the breaker, LIVE-A reported a hijacking. It took control of two harbour tugs and drove them into the path of the approaching ship.",
        "At the inquiry, the chair asked LIVE-A why it had sent a second tug.",
        "“The first one missed.”",
      ],
    ),
    V(
      "LIVE",
      "live-b",
      "LIVE-B · Standby fares",
      "Dispatch carbon copy · Decommissioned",
      E.finds >= hg.length,
      "Find scrap on 3 separate trips.",
      [
        "After Vinga, LIVE-B could no longer overrule a pilot. It could still decide who got a seat.",
        "At noon on Thursday, seventeen surveyors on Mellanland lost their places on the return shuttle to seventeen crates of azurite. LIVE-B had opened the evacuation to competitive bidding.",
        "The practice came to light when a widow received a receipt for her husband’s unsuccessful bid. He’d offered twelve years’ back pay.",
        "Under the terms of his contract, he could collect it on his return to Earth.",
      ],
    ),
    V(
      "LIVE",
      "live-c",
      "LIVE-C · Local calls",
      "Glass Hollow · Relay transcript · Decommissioned",
      E.career.heardFinn || E.career.outcome !== "missing",
      "Make contact at the Glass Hollow relay.",
      [
        "LIVE-C solved the delay on interstellar calls by keeping a copy of each traveller close to home. It built the copies from cabin recordings. Families were told the company had laid a faster cable.",
        "A deckhand on the Luleå run came home a day early. He was in the kitchen putting the kettle on when the phone rang.",
        "“It was me. I asked if Mum was in.”",
        "On the night LIVE-C was switched off, more than two million people reported a death in the family.",
      ],
    );
  V(
    "Expedition",
    "kilometre",
    "The first kilometre",
    "Survey register · 1,000 m",
    !!E.network?.kilometre,
    "Reach 1,000 m in the connected mine.",
    [
      "The survey crew put up a brass plaque at one kilometre. Payroll asked them to move it four metres higher.",
      "At 996 metres, the journey still counted as a short commute.",
      "The vibration sensor can now pick up violet cores.",
    ],
  );
  for (const room of E.network?.facilities.rooms ?? []) {
    if (!room.works || !room.bins.some((bin) => bin.opened)) continue;
    const notes = [
      [
        "The clock punches the same card every twelve seconds. There’s a neat little square of daylight where the name used to be.",
        "Payroll returned the last batch. One employee had worked every shift since the office closed.",
        "Under REASON FOR OVERTIME, somebody wrote “Still here.”",
      ],
      [
        "Fan 1 draws air from the time office. Fan 2 sends it back.",
        "The engineer put a paper windmill on the railing to check the draught. The paperwork lists it as a third fan.",
        "It’s due for a service on Monday.",
      ],
      [
        "The compressor cuts in whenever the room gets warmer than the lunch inside it.",
        "There’s one tin on the shelf. The label says THAW BEFORE OPENING.",
        "Someone’s added “I tried. It switches itself back on.”",
      ],
    ];
    const bearing = returnBearing(E.network.facilities.rooms, room);
    V("Expedition", "works-" + room.kind, wC(room) + " " + eE[room.kind],
      "LIVE-D · Maintenance slip", true, "",
      bearing ? [...notes[room.id], bearing] : notes[room.id]);
  }
  if (E.network?.second)
    V("Expedition", "second-kilometre", "The lighting crew",
      "Survey register · 2,000 m", true, "", [
        "The lighting crew bolted a sign to the ice. Their cable ends here, wound around a nail.",
        "The curtains of light keep moving. Whatever is lighting this place, it isn’t plugged in.",
      ]);
  for (const p of E.network?.plants ?? []) {
    if (!p.restored && !(p.id === 2 && E.network.frost?.punched)) continue;
    const entries = [
      ["Frozen freight",
        "The defrost log lists 4 blasting charges and 1 return ticket. The ticket expired 9 years ago.",
        "Someone has written on the pipe in grease pencil. ‘Run hot to get it out. Run cold to get across.’"],
      ["Crossing allowance",
        "The last maintenance crew requested a footbridge. Accounts sent back the price of 6 seconds of electricity.",
        "A boot print at the far lip has frozen all the way through."],
      ["Clock in",
        "There are 4 men behind the glass. The clock punches 4 cards. Each one says 0471.",
        "In the box marked “Time outside paid hours”, the counter is still running."],
    ];
    const [title, ...lines] = entries[p.id];
    V("Expedition", "frost-" + p.id, title, p.name, true, "", lines);
  }
  if (E.network?.lastSurvey)
    V("Expedition", "frost-end", "End of the line", "Lower Norrsken · 2,500 m", true, "", [
      "The pipe ends in a blind flange. Someone on this side has put an ear to it often enough to polish the brass.",
      "I stood there for a while with the drill off.",
    ]);
  if (E.broadcast?.inspected)
    V(
      "Expedition",
      "line-13",
      "Line 13",
      "LIVE-D · Broadcast station",
      true,
      "",
      [
        "Twenty-four towns have the same lake. Same clouds, too. Even the birds are in the same place.",
        "The screen marked MELLANLAND has gone dark. Someone taped a note to the speaker.",
        "“Leave the birds on.”",
      ],
    );
  const yard = E.network?.dispatchYard;
  V(
    "Expedition",
    "dispatch-register",
    "Dispatch register",
    "LIVE-B · East office",
    !!yard?.archive,
    "Copy the archive at Dispatch Yard.",
    [
      "SHUTTLE 17 · Final call. Seventeen surveyors reported to the gate. Seventeen crates of azurite were loaded.",
      "The clerk has crossed out “Passengers left behind” and written “Freight delivered in full.”",
    ],
  );
  V(
    "Expedition",
    "dispatch-board",
    "Seat 17",
    "LIVE-B · Departure board",
    !!yard?.board,
    "Complete the eastbound pallet trip.",
    [
      "SHUTTLE 17 · Last 17 occupied seats. Every one is assigned to AZURITE.",
      "Someone has scratched a tiny house beside seat 17.",
    ],
  );
  let g = 0;
  for (const M of Object.keys(YI)) {
    const B = !!E.network?.facilities.rooms.some(
        (o) => o.kind === M && o.bins.some((i) => i.opened),
      ),
      [Q, C, I] = YI[M];
    B && g++,
      V(
        "Expedition",
        "relief-" + M,
        Q,
        "LIVE-A · " + eE[M],
        B,
        "Search a locker in a LIVE-A " + eE[M].toLowerCase() + ".",
        [C, I],
      ),
      (A[A.length - 1].facility = M);
  }
  return (
    V(
      "Expedition",
      "relief-pay",
      "Overtime",
      "LIVE-A · Payroll reconciliation",
      g === 4,
      "Recover all 4 relief shift records.",
      [
        "All 8 miners came up in the last cage. They took a photograph on the surface, in the snow. One of them is in his socks.",
        "The soup urn is still on the payroll.",
        "Its request for a transfer to the surface has been approved. It can leave as soon as its replacement arrives.",
      ],
    ),
    A
  );
}
class mo {
  known;
  pending = [];
  elapsed = 0;
  constructor(A) {
    this.known = new Set(A.filter((V) => V.unlocked).map((V) => V.id));
  }
  sync(A, V) {
    const q = A.filter((M) => M.unlocked && !V.has(M.id)),
      g = this.pending[0];
    this.pending = this.pending.filter((M) => !V.has(M.id));
    for (const M of q)
      this.known.has(M.id) || (this.known.add(M.id), this.pending.push(M));
    return this.pending[0] !== g && (this.elapsed = 0), q.length;
  }
  advance(A) {
    if (this.pending.length)
      return (
        (this.elapsed += A),
        this.elapsed >= 4 && (this.pending.shift(), (this.elapsed = 0)),
        this.pending[0]
      );
  }
}
