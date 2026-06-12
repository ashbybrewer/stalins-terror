import React, { useState, useEffect, useRef } from "react";

/* ============================== DATA ============================== */

const SNAPS = [
  {
    tag: "1929", era: "THE HEIR ASCENDS", sub: "Lenin's succession settled by maneuver — not yet by blood",
    mood: "CONSOLIDATING",
    grip: 55, terror: 12, eliteFear: 25, popFear: 32, threat: 60,
    head: `By 1929 Stalin has outmaneuvered every rival for Lenin's mantle. Trotsky, defeated in the inner-party struggle, is expelled from the USSR in February; Zinoviev and Kamenev have been humbled and readmitted as broken men; the "Right" of Bukharin, Rykov and Tomsky is being stripped of its posts for opposing forced collectivization. Power is won — but through votes, alliances and exile, not the firing squad. The machinery of mass terror does not yet exist.`,
    anec: `Stalin's 50th birthday in December 1929 brings the first great wave of public adulation — the opening note of a cult that will swell until his portrait hangs in every schoolroom, factory and field office in the country.`,
    citizen: `For the peasant, 1929 is the year the world ends. "Dekulakization" and forced collectivization tear the village apart; millions are branded kulaks, deported or shot. Terror in the countryside is already total — it simply has not yet turned on the Party itself.`,
    elite: `An Old Bolshevik can still lose an argument and keep his life, his flat and his Party card. Defeated oppositionists recant, are demoted, and wait for rehabilitation. The unwritten rule that intra-Party disputes are never settled by death still holds — for now.`,
    events: ["Trotsky deported from the USSR — Feb 1929", "Forced collectivization & 'dekulakization' launched", "Bukharin removed from the Politburo — Nov 1929", "The birthday cult of Stalin begins — Dec 1929"],
  },
  {
    tag: "1932–33", era: "THE FAMINE & THE WHISPER", sub: "A secret platform demands Stalin's removal — and survives the vote",
    mood: "PRESSURED",
    grip: 60, terror: 35, eliteFear: 36, popFear: 72, threat: 64,
    head: `Collectivization produces catastrophe. Famine engulfs Ukraine, Kazakhstan and the Volga — millions die in 1932–33. Inside the Party the disaster breeds dissent: Mikhail Ryutin circulates a 200-page platform branding Stalin "the evil genius of the Russian Revolution" and calling for his overthrow. Stalin demands Ryutin be shot. The Politburo — invoking the old taboo against killing Party members — refuses. It is the last time that taboo will hold.`,
    anec: `In November 1932 Stalin's wife, Nadezhda Alliluyeva, dies of a gunshot in their Kremlin apartment after a public quarrel — almost certainly suicide. Those near him date a darker, more vengeful Stalin from that night.`,
    citizen: `Death by starvation on a continental scale. Internal passports bind peasants to the land; requisition squads strip villages bare; cannibalism is recorded in Party reports. The "Law of Spikelets" makes gleaning leftover grain a capital crime — children are shot for gathering ears of wheat.`,
    elite: `The Ryutin Affair proves the danger now runs both ways: to criticize Stalin, even in a private document, is to risk arrest. Yet the Politburo's refusal to shoot Ryutin convinces the upper Party that its own are still protected. That belief is a fatal misreading.`,
    events: ["Soviet famine / Holodomor at its peak — 1932–33", "Ryutin Platform calls for Stalin's overthrow — 1932", "Politburo refuses Stalin's demand to execute Ryutin", "Nadezhda Alliluyeva dies — Nov 1932"],
  },
  {
    tag: "1 DEC 1934", era: "THE SHOT AT THE SMOLNY", sub: "Kirov is murdered — and a pretext is born",
    mood: "THE PRETEXT",
    grip: 65, terror: 50, eliteFear: 52, popFear: 55, threat: 54,
    head: `On 1 December 1934 Sergei Kirov, the popular Leningrad Party boss, is shot dead in the corridor of the Smolny Institute. Within hours Stalin drafts the Law of 1 December, stripping anyone accused of "terrorism" of any right to a defence, an appeal, or a delay before execution. Whether or not Stalin ordered the killing — historians still divide on this — he turns it instantly into the founding crime of the Terror: proof of a vast hidden conspiracy that only mass arrests can root out.`,
    anec: `Kirov's assassin had been detained weeks earlier loitering near him with a revolver — and released. His NKVD bodyguard died in a suspicious truck "accident" the day after the murder, while being driven to interrogation. The loose ends were tidied with bullets.`,
    citizen: `For the ordinary citizen little changes yet — but the legal architecture of the storm is now in place. Anyone, on a single word, can be named a "terrorist" and shot within a day, with no lawyer and no appeal.`,
    elite: `Tens of thousands of former oppositionists are swept up in the first wave. Zinoviev and Kamenev are jailed for "moral complicity." The protected class is no longer protected; the only open question is the timing.`,
    events: ["Kirov assassinated at the Smolny — 1 Dec 1934", "Law of 1 December: summary execution, no appeal", "First mass arrests of ex-oppositionists", "Zinoviev & Kamenev jailed for 'moral complicity'"],
  },
  {
    tag: "AUG 1936", era: "THE TRIAL OF THE SIXTEEN", sub: "The Old Bolsheviks confess to crimes that never happened",
    mood: "SPECTACLE",
    grip: 72, terror: 62, eliteFear: 70, popFear: 56, threat: 44,
    head: `The first great Moscow show trial opens in August 1936. Zinoviev, Kamenev and fourteen others — the "Trotskyite-Zinovievite Terrorist Centre" — confess in open court to murdering Kirov and plotting to kill Stalin on Trotsky's orders. The confessions are wrung out by months of interrogation, threats to families, and a promise (broken) that they will live. All sixteen are shot within twenty-four hours of the verdict. Genrikh Yagoda's NKVD runs the machine.`,
    anec: `Zinoviev and Kamenev held out until Stalin's agents promised, in his name, that they and their families would be spared if they confessed. They confessed. They were shot the same night — and many of their relatives followed them into the cellars.`,
    citizen: `The trial is broadcast and printed in millions of copies. Citizens are summoned to factory meetings to vote resolutions demanding death for the "mad dogs." Joining the ritual of denunciation becomes a public test of loyalty.`,
    elite: `Terror among the leadership turns existential. If Zinoviev and Kamenev — Lenin's closest comrades — can be shot as fascist assassins, no record of service is a shield. Yagoda, who built the case, has eighteen months to live himself.`,
    events: ["Trial of the Sixteen — Aug 1936", "Zinoviev, Kamenev & 14 others shot", "Yezhov replaces Yagoda as NKVD chief — Sept 1936", "Stalin: the NKVD is 'four years behind' on unmasking enemies"],
  },
  {
    tag: "JUN 1937", era: "THE ARMY IS BEHEADED", sub: "The Red Army's high command is shot on forged evidence",
    mood: "DECAPITATION",
    grip: 80, terror: 80, eliteFear: 88, popFear: 62, threat: 32,
    head: `After the second show trial (January 1937 — Pyatakov, Radek and the "Parallel Centre") comes the blow that nearly destroys the country's defences. In June 1937 Marshal Tukhachevsky and seven of the army's most senior commanders are tried in secret for a "military-fascist conspiracy" with Germany and shot the same night. The purge then tears through the officer corps: three of five marshals, thirteen of fifteen army commanders, and roughly half of all officers are killed or imprisoned — two years before the Wehrmacht arrives.`,
    anec: `The "proof" of Tukhachevsky's treason rested partly on a dossier of forged documents — possibly seeded by Nazi intelligence, possibly by the NKVD itself. His confession, Stalin's circle noted, was literally "spattered with blood." It had been beaten out of him.`,
    citizen: `The February–March Plenum has proclaimed that hidden enemies grow more dangerous the closer socialism comes to victory. This doctrine — that success itself proves the existence of saboteurs — licenses a hunt for "wreckers" in every factory, farm and office.`,
    elite: `Generals, commissars and managers now live in nightly dread. The packed suitcase by the door becomes a Soviet cliché. To be promoted into a dead man's chair is to inherit his sentence. Denouncing others first is the only visible survival strategy.`,
    events: ["Trial of the Seventeen — Jan 1937", "Feb–March Plenum: 'enemies sharpen as socialism wins'", "Tukhachevsky & 7 commanders shot — 11–12 Jun 1937", "~half the officer corps purged on the eve of war"],
  },
  {
    tag: "1937–38", era: "THE YEZHOVSHCHINA", sub: "Order No. 00447 — terror by quota, against the whole people",
    mood: "MASS TERROR",
    grip: 85, terror: 100, eliteFear: 92, popFear: 100, threat: 22,
    head: `On 30 July 1937 Yezhov issues Operational Order No. 00447. The Terror now leaves the Party elite and falls on all of society. Each region is handed a quota: an initial 76,000 to be shot ("first category") and 193,000 for the camps ("second category"). Local NKVD chiefs beg Moscow for higher limits to prove their zeal; the death quota is multiplied roughly fivefold. Parallel "national operations" target Poles, Germans, Latvians and others. In sixteen months over 1.5 million are arrested; the official tally of executions for 1937–38 is 681,692.`,
    anec: `Quotas were filled like a harvest plan. Troikas of three officials condemned hundreds a night, processing names in minutes; the condemned were shot in basements and tipped into pits at sites like Butovo and Kuropaty. Regional bosses wired Moscow asking for "supplements" — permission to kill still more.`,
    citizen: `This is the Terror most Soviet families remember: the knock at the door before dawn, the black "raven" van, an arrest on a neighbour's denunciation — a careless joke, an old photograph, a foreign-sounding surname. Children are drilled to renounce arrested parents; whole families vanish into the camps.`,
    elite: `The terror is now eating the men who run it. NKVD officers who filled yesterday's quota are shot tomorrow. Provincial Party committees are wiped out and rebuilt two and three times over. Survival has become a matter of luck, not loyalty.`,
    events: ["Order No. 00447 issued — 30 Jul 1937", "Quota of 76,000 to be shot — multiplied ~5×", "Polish Operation (Order 00485): 111,000+ shot", "1937–38: 1.5M+ arrested, 681,692 executed (official)"],
  },
  {
    tag: "MAR 1938", era: "THE REVOLUTION DEVOURS ITS OWN", sub: "Bukharin, Rykov and Yagoda go to the cellars",
    mood: "CANNIBALISM",
    grip: 88, terror: 92, eliteFear: 90, popFear: 90, threat: 16,
    head: `The third and greatest show trial — the Trial of the Twenty-One — opens in March 1938. Bukharin and Rykov, leaders of the old "Right," stand beside Genrikh Yagoda, the very secret-police chief who staged the first trial. They confess to a fantastical "Bloc of Rights and Trotskyites": espionage, sabotage, plotting to kill Lenin and Stalin, and poisoning the writer Maxim Gorky. Almost all are shot. The purge has now consumed its own architects.`,
    anec: `Bukharin, once "the darling of the whole Party," half-confessed in courtroom riddles while sending Stalin private letters that ended, "Koba, why do you need me to die?" He was shot anyway — and left a final testament memorized by his young wife, who carried it through twenty years of camps to deliver it.`,
    citizen: `The mass operations still grind on in the provinces even as the famous names die in Moscow. For the citizen, the show trial is theatre; the real terror is the local NKVD and its quota.`,
    elite: `The lesson is now absolute: no rank, no record, no office confers safety — not even command of the secret police. Loyalty to Stalin is necessary but never sufficient. The single constant left in Soviet life is Stalin himself.`,
    events: ["Trial of the Twenty-One — Mar 1938", "Bukharin, Rykov, Yagoda & others shot", "Charge: poisoning Gorky, plotting to kill Lenin", "Krestinsky retracts his confession — then restores it overnight"],
  },
  {
    tag: "1938–40", era: "THE PURGER PURGED", sub: "Yezhov falls, Beria throttles the machine, Trotsky is found",
    mood: "RECALIBRATION",
    grip: 90, terror: 52, eliteFear: 74, popFear: 64, threat: 14,
    head: `The Terror has begun to cripple the state's ability to function. In late 1938 Stalin halts the mass operations, blames the "excesses" on Yezhov, and installs Lavrentiy Beria at the head of the NKVD. Some prisoners are released; a few torturers are themselves shot as scapegoats. Yezhov — architect of the slaughter — is arrested in 1939 and executed in February 1940. In August 1940 a Soviet agent buries an ice axe in Trotsky's skull in Mexico City, closing the last open account.`,
    anec: `Yezhov, who had dispatched hundreds of thousands, spent his final night hiccuping and weeping and had to be dragged to the execution cellar — a cellar he had personally ordered built, with a sloping concrete floor and drainage hoses, for exactly this purpose.`,
    citizen: `The knock at the door grows rarer. The fear does not lift — it settles into the permanent background hum of Soviet life. The lesson has been absorbed: say nothing, trust no one, and applaud loudest of all.`,
    elite: `A new elite climbs into the dead men's chairs — Khrushchev, Malenkov, Beria — the men who will rule after Stalin. They owe everything to the Terror and remember it in their bones. Obedience is now instinctive and total.`,
    events: ["Mass operations halted; Yezhov demoted — late 1938", "Beria appointed NKVD chief", "Yezhov shot — 4 Feb 1940", "Trotsky assassinated in Mexico — Aug 1940"],
  },
  {
    tag: "1941–45", era: "THE TEST OF FIRE", sub: "The decapitated army bleeds — then the obedient machine wins",
    mood: "TOTAL WAR",
    grip: 92, terror: 60, eliteFear: 68, popFear: 78, threat: 18,
    head: `The bill for the military purge comes due in June 1941. Hitler's invasion shatters a Red Army stripped of its best commanders; Stalin, who had ignored every warning, briefly collapses. Catastrophe follows. Yet the same machine of fear that gutted the army also makes it utterly obedient — and lets the state mobilize, deport and execute on a colossal scale. Purged officers like Rokossovsky are pulled from their cells to win the war. Victory in 1945 fuses Stalin's cult and his control into something close to absolute.`,
    anec: `Marshal Rokossovsky, tortured in 1937–40 and returned to high command with his teeth knocked out, is said to have carried a pistol throughout the war, vowing never to be taken alive again. He led the armies that broke the Germans at Stalingrad and in Operation Bagration.`,
    citizen: `War folds into terror. Order No. 227 — "Not One Step Back" — posts blocking detachments to shoot retreating soldiers; whole nations (Chechens, Crimean Tatars, Volga Germans) are deported wholesale on suspicion of disloyalty. To be encircled or captured is itself treated as treason.`,
    elite: `Stalin's authority is now total and personal — every front commander reports to him, every decision flows from him. Victory makes him untouchable. The Terror has finally produced the instrument it was built for: a state that obeys one man without question.`,
    events: ["Barbarossa exposes the gutted command — Jun 1941", "Order No. 227 'Not One Step Back' — 1942", "Mass deportation of the 'punished peoples'", "Victory 1945 cements the absolute cult"],
  },
  {
    tag: "1949–53", era: "THE LAST PARANOIA", sub: "Leningrad Affair, Doctors' Plot — the aging tyrant turns on his own court",
    mood: "SUSPICION",
    grip: 90, terror: 64, eliteFear: 86, popFear: 70, threat: 26,
    head: `In his final years Stalin's suspicion curdles into something colder. The Leningrad Affair (1949–50) wipes out a rising group of leaders — Voznesensky, Kuznetsov — on invented charges. The Mingrelian Affair menaces Beria himself. In 1952–53 the antisemitic Doctors' Plot is fabricated: Kremlin physicians, most of them Jewish, are accused of medically murdering Soviet leaders. Every sign points to a new general purge — this time of the inner circle itself.`,
    anec: `Convinced his own doctors were assassins, Stalin had the best of them arrested and tortured. So when he himself collapsed, the country's finest physicians were sitting in his cells — and the guards, conditioned never to disturb him uninvited, left him lying on the floor for many hours.`,
    citizen: `A fresh wave of fear, now openly antisemitic, spreads through the press. Citizens brace for another round of arrests. The campaign against "rootless cosmopolitans" makes Jews the designated enemy of the late-Stalin state.`,
    elite: `For the first time since 1938 the very summit feels the cold. The men who survived the Great Terror by serving it now suspect they are next on the list. It is this shared dread that will shape what happens the night their master falls.`,
    events: ["Leningrad Affair: Voznesensky, Kuznetsov shot — 1950", "Mingrelian Affair threatens Beria — 1951–52", "Doctors' Plot fabricated — 1952–53", "Unmistakable signs of a new purge of the elite"],
  },
  {
    tag: "5 MAR 1953", era: "DEATH AT KUNTSEVO", sub: "The machine outlives its master — by months",
    mood: "THE END",
    grip: 4, terror: 42, eliteFear: 96, popFear: 60, threat: 100,
    head: `On the night of 1 March 1953 Stalin suffers a stroke alone at his Kuntsevo dacha. His guards, trained never to disturb him, wait many hours; the inner circle — perhaps not wholly grieved — delays calling doctors, and the best doctors are in prison from his own Doctors' Plot. He dies on 5 March of a cerebral haemorrhage. Within weeks the Plot is exposed as a fabrication and the doctors freed. Within months Beria — the last secret-police chief — is arrested by his terrified colleagues and shot. The Terror machine devours its master's heir.`,
    anec: `As Stalin lay dying, paralyzed and speechless, witnesses said he raised his left hand in a final gesture no one could read — a threat, a curse, or nothing at all. Beria, the story runs, dropped to his knees to kiss that hand as the breath seemed to fail — then sprang up cursing him the instant he rallied.`,
    citizen: `Millions weep in genuine grief; others feel a fearful, unspeakable relief. In the crush of the Moscow funeral hundreds are trampled to death — the Terror claiming victims to the very last. The Gulag still holds some 2.5 million; the first amnesties begin within weeks.`,
    elite: `The survivors move at once to destroy the threat to themselves. Beria is lured to a Presidium meeting, seized by army officers, and shot. Three years later Khrushchev's Secret Speech names the dead and the crimes aloud — and the spell of the cult is finally broken.`,
    events: ["Stalin felled by a stroke at Kuntsevo — 1 Mar 1953", "Dies of cerebral haemorrhage — 5 Mar 1953", "Doctors' Plot exposed; the doctors freed", "Beria arrested and shot — Jun–Dec 1953"],
  },
];

/* Roster: arc entries give status at a snapshot index; latest entry with i<=current wins */
const ROSTER = [
  {
    name: "Leon Trotsky", role: "Rival for Lenin's mantle",
    arc: [
      { i: 0, s: "EXILED", n: "Expelled from the USSR; becomes the off-stage villain of every show trial to come." },
      { i: 7, s: "KILLED", n: "Tracked to Mexico and struck down by NKVD agent Ramón Mercader." },
    ],
    charge: "Mastermind of a worldwide 'Trotskyite' terror-and-sabotage conspiracy",
    fate: "Ice axe to the skull — Coyoacán, Mexico, 21 Aug 1940",
    legit: 8,
    legitNote: "A genuine political opponent of Stalin — but the charges of running assassination rings, wrecking, and Nazi-Japanese espionage inside the USSR were pure invention.",
  },
  {
    name: "Grigory Zinoviev", role: "Old Bolshevik · ex-Comintern chief",
    arc: [
      { i: 0, s: "MARKED", n: "Defeated oppositionist, readmitted to the Party as a broken man." },
      { i: 2, s: "ARRESTED", n: "Jailed for 'moral complicity' in Kirov's murder." },
      { i: 3, s: "EXECUTED", n: "Lead defendant in the Trial of the Sixteen; shot." },
    ],
    charge: "Heading the 'Trotskyite-Zinovievite Terrorist Centre'; murdering Kirov; plotting to kill Stalin",
    fate: "Shot — Aug 1936, within 24 hours of the verdict",
    legit: 3,
    legitNote: "Confession extracted by threats to his family and a promise of mercy that was broken. No credible evidence of any terror plot ever existed.",
  },
  {
    name: "Lev Kamenev", role: "Old Bolshevik · Lenin's brother-in-law",
    arc: [
      { i: 0, s: "MARKED", n: "Defeated oppositionist, repeatedly forced to recant." },
      { i: 2, s: "ARRESTED", n: "Imprisoned after Kirov's murder." },
      { i: 3, s: "EXECUTED", n: "Shot beside Zinoviev." },
    ],
    charge: "The same 'terrorist-centre' charges as Zinoviev",
    fate: "Shot — Aug 1936",
    legit: 3,
    legitNote: "Confessed only after agents promised, in Stalin's name, to spare his sons. The sons were shot too.",
  },
  {
    name: "Nikolai Bukharin", role: "'Darling of the Party' · theorist of the Right",
    arc: [
      { i: 0, s: "MARKED", n: "Removed from the Politburo for opposing forced collectivization." },
      { i: 4, s: "ACCUSED", n: "Named in the trials as a secret conspirator; under investigation." },
      { i: 6, s: "EXECUTED", n: "Condemned in the Trial of the Twenty-One; shot." },
    ],
    charge: "Leading the 'Bloc of Rights and Trotskyites'; espionage; plotting to kill Lenin & Stalin; poisoning Gorky",
    fate: "Shot — Mar 1938",
    legit: 2,
    legitNote: "Baroque fictions from start to finish. His private letters to Stalin pleaded innocence even as he confessed in open court to save his family.",
  },
  {
    name: "Alexei Rykov", role: "Lenin's successor as head of government",
    arc: [
      { i: 0, s: "MARKED", n: "Stripped of the premiership as a leader of the Right." },
      { i: 4, s: "ACCUSED", n: "Drawn into the conspiracy narrative." },
      { i: 6, s: "EXECUTED", n: "Shot with Bukharin in the Trial of the Twenty-One." },
    ],
    charge: "Membership of the Rights-Trotskyite bloc; treason and sabotage",
    fate: "Shot — Mar 1938",
    legit: 3,
    legitNote: "Fabricated. A genuine past policy dissenter — guilty of no crime.",
  },
  {
    name: "Sergei Kirov", role: "Leningrad Party boss · the popular favourite",
    arc: [
      { i: 0, s: "LOYAL", n: "Rising star, widely liked — seen as a possible counterweight to Stalin." },
      { i: 2, s: "KILLED", n: "Shot in the Smolny corridor — the spark for the entire Terror." },
    ],
    charge: "— the victim, not the accused",
    fate: "Assassinated — 1 Dec 1934; his death weaponized into the founding 'conspiracy'",
    legit: null,
    legitNote: "Whether Stalin ordered the killing is still debated; what is certain is that he used it to license mass arrests. The assassin and inconvenient witnesses were quickly shot.",
  },
  {
    name: "Mikhail Tukhachevsky", role: "Marshal · the 'Red Napoleon'",
    arc: [
      { i: 0, s: "LOYAL", n: "Brilliant modernizer; architect of Soviet mechanized-warfare doctrine." },
      { i: 4, s: "EXECUTED", n: "Tried in secret for treason; shot the same night." },
    ],
    charge: "'Military-fascist conspiracy'; spying for Germany; plotting a coup",
    fate: "Shot — 11–12 Jun 1937; confession beaten out of him",
    legit: 2,
    legitNote: "Built partly on forged documents. His death triggered the destruction of half the officer corps two years before the German invasion.",
  },
  {
    name: "Genrikh Yagoda", role: "NKVD chief 1934–36 · built the early terror",
    arc: [
      { i: 0, s: "LOYAL", n: "Secret-police chief; organizes the first show trial." },
      { i: 3, s: "MARKED", n: "Replaced by Yezhov; deemed 'four years behind' on enemies." },
      { i: 6, s: "EXECUTED", n: "Defendant in the Trial of the Twenty-One; shot." },
    ],
    charge: "Conspiracy, espionage, poisoning Gorky and others",
    fate: "Shot — Mar 1938, in a trial much like the ones he staged",
    legit: 6,
    legitNote: "A genuine perpetrator of terror — but tried on invented charges of treason and poisoning, not for the crimes he actually committed.",
  },
  {
    name: "Nikolai Yezhov", role: "NKVD chief 1936–38 · the 'Bloody Dwarf'",
    arc: [
      { i: 3, s: "LOYAL", n: "Takes the NKVD; his name becomes the era — the Yezhovshchina." },
      { i: 5, s: "LOYAL", n: "At his peak: portrait beside Stalin's; signs Order 00447." },
      { i: 7, s: "EXECUTED", n: "Blamed for the 'excesses,' arrested, and shot." },
    ],
    charge: "Conspiracy, treason, espionage, plotting a coup, 'excesses'",
    fate: "Shot — 4 Feb 1940; wept and was dragged to the cellar he had equipped",
    legit: 8,
    legitNote: "A mass murderer many times over — yet executed as a foreign spy, scapegoated for a terror Stalin himself had ordered.",
  },
  {
    name: "Mikhail Ryutin", role: "Party official · author of the anti-Stalin platform",
    arc: [
      { i: 1, s: "ARRESTED", n: "Jailed for the platform; Stalin's demand to shoot him is refused." },
      { i: 4, s: "EXECUTED", n: "Shot in 1937, once the taboo on killing Party members is gone." },
    ],
    charge: "Counter-revolutionary agitation; calling for Stalin's overthrow",
    fate: "Shot — 1937",
    legit: 28,
    legitNote: "Unusually, the core fact was true — he really did call for Stalin's removal. But that was dissent, not the 'terrorism' he died for. The highest legitimacy on this list — and still no crime worthy of death.",
  },
  {
    name: "Lavrentiy Beria", role: "Last NKVD chief · Stalin's enforcer",
    arc: [
      { i: 7, s: "LOYAL", n: "Installed to replace Yezhov and rein the Terror back in." },
      { i: 9, s: "MARKED", n: "Menaced by the Mingrelian Affair as Stalin's suspicion turns inward." },
      { i: 10, s: "EXECUTED", n: "Seized by his terrified colleagues weeks after Stalin's death; shot." },
    ],
    charge: "Espionage for Britain; conspiracy to seize power; mass crimes",
    fate: "Shot — 23 Dec 1953; the machine's last master's heir, devoured in turn",
    legit: 15,
    legitNote: "Guilty of monstrous real crimes — but his trial was a political settling of scores by rivals who feared him; the 'British spy' charge was a fiction.",
  },
];

const STATUS = {
  LOYAL:    { c: "#3f7d4f", g: "#5fae6f", t: "LOYAL" },
  RIVAL:    { c: "#b06a1e", g: "#d8902f", t: "RIVAL" },
  MARKED:   { c: "#9a7d1a", g: "#d4b62b", t: "MARKED" },
  ACCUSED:  { c: "#9a5a16", g: "#d68a2b", t: "ACCUSED" },
  ARRESTED: { c: "#8a3d12", g: "#c96a23", t: "ARRESTED" },
  EXILED:   { c: "#3c5566", g: "#6f93a8", t: "EXILED" },
  EXECUTED: { c: "#7c1212", g: "#d62b2b", t: "SHOT" },
  KILLED:   { c: "#7c1212", g: "#d62b2b", t: "KILLED" },
};

const CAUSES = [
  { h: "Absolute power", w: 95, d: "Destroying anyone with the independent prestige to oppose him — above all the Old Bolsheviks who had actually made the Revolution and remembered Lenin's misgivings about Stalin." },
  { h: "The Kirov pretext", w: 80, d: "A single murder reframed as proof of a vast hidden conspiracy, supplying the legal machinery (the Law of 1 December) and the moral licence for mass arrest." },
  { h: "Pre-war 'fifth column' fear", w: 78, d: "A conviction that the coming war demanded the pre-emptive destruction of every potential internal enemy, waverer, or 'unreliable' nationality." },
  { h: "The scapegoat economy", w: 70, d: "Blaming 'wreckers' and 'saboteurs' for the chaos and shortfalls of forced collectivization and breakneck industrialization, rather than the policies themselves." },
  { h: "A self-feeding machine", w: 84, d: "Regional quotas, torture-extracted confessions that named ever-more names, and officials competing to prove their zeal — the Terror expanded under its own murderous momentum." },
  { h: "Stalin's psychology", w: 72, d: "A documented, deepening paranoia and appetite for revenge — which several of those close to him date from his wife's suicide in 1932." },
];

/* ============================== GAUGE ============================== */

function Gauge({ value, label, color, danger }) {
  const W = 168, H = 104, cx = W / 2, cy = 90, r = 70;
  const track = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const needleAngle = value * 1.8 - 90; // -90 at 0, +90 at 100
  const ticks = [0, 25, 50, 75, 100];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: W }}>
      <svg width={W} height={H} style={{ overflow: "visible" }}>
        <path d={track} fill="none" stroke="#2a1916" strokeWidth="13" strokeLinecap="round" />
        <path d={track} fill="none" stroke="#0d0807" strokeWidth="13" strokeLinecap="round" opacity="0.5" />
        {ticks.map((t) => {
          const a = (t * 1.8 - 180) * Math.PI / 180;
          const x1 = cx + (r - 9) * Math.cos(a), y1 = cy + (r - 9) * Math.sin(a);
          const x2 = cx + (r + 4) * Math.cos(a), y2 = cy + (r + 4) * Math.sin(a);
          return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a3a32" strokeWidth="1.5" />;
        })}
        <path
          d={track} fill="none" stroke={color} strokeWidth="13" strokeLinecap="round"
          pathLength="100" strokeDasharray="100" strokeDashoffset={100 - value}
          style={{ transition: "stroke-dashoffset .65s cubic-bezier(.22,.85,.25,1)", filter: `drop-shadow(0 0 6px ${color}aa)` }}
        />
        <g transform={`rotate(${needleAngle} ${cx} ${cy})`} style={{ transition: "transform .65s cubic-bezier(.22,.85,.25,1)" }}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - r + 6} stroke="#f1e6cf" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx} y2={cy - r + 6} stroke={color} strokeWidth="1" strokeLinecap="round" />
        </g>
        <circle cx={cx} cy={cy} r="6" fill="#1a0f0d" stroke={color} strokeWidth="2" />
        <text x={cx} y={cy - 16} textAnchor="middle" style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 24, fill: "#f1e6cf", fontWeight: 700 }}>
          {value}
        </text>
      </svg>
      <div style={{ marginTop: 2, fontFamily: "'Oswald', sans-serif", fontSize: 11.5, letterSpacing: "0.13em", color: danger && value >= 75 ? "#e36b6b" : "#c9b48d", textAlign: "center", fontWeight: 500, textTransform: "uppercase" }}>
        {label}
      </div>
    </div>
  );
}

/* ============================== TRAJECTORY ============================== */

function Trajectory({ idx, onPick }) {
  const W = 920, H = 92, pad = 14;
  const n = SNAPS.length;
  const xs = (i) => pad + (i * (W - 2 * pad)) / (n - 1);
  const ys = (v) => H - 12 - (v / 100) * (H - 26);
  const line = (key) => SNAPS.map((s, i) => `${xs(i)},${ys(s[key])}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: 92, display: "block" }}>
      <defs>
        <linearGradient id="gripFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${pad},${H - 12} ${line("grip")} ${W - pad},${H - 12}`} fill="url(#gripFill)" />
      <polyline points={line("terror")} fill="none" stroke="#d62b2b" strokeWidth="2" opacity="0.85" />
      <polyline points={line("grip")} fill="none" stroke="#d4af37" strokeWidth="2.5" />
      <line x1={xs(idx)} y1="6" x2={xs(idx)} y2={H - 10} stroke="#f1e6cf" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      {SNAPS.map((s, i) => (
        <g key={i} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
          <circle cx={xs(i)} cy={ys(s.grip)} r={i === idx ? 5 : 3} fill={i === idx ? "#f1e6cf" : "#d4af37"} stroke="#1a0f0d" strokeWidth="1.5" />
          <circle cx={xs(i)} cy={ys(s.terror)} r={i === idx ? 4 : 2.5} fill={i === idx ? "#f1e6cf" : "#d62b2b"} stroke="#1a0f0d" strokeWidth="1.2" />
          <rect x={xs(i) - 22} y="0" width="44" height={H} fill="transparent" />
        </g>
      ))}
    </svg>
  );
}

/* ============================== ROSTER CARD ============================== */

function statusAt(fig, idx) {
  let cur = null;
  for (const a of fig.arc) if (a.i <= idx) cur = a;
  if (!cur) return { s: "PENDING", n: "Not yet drawn into the Terror.", pending: true };
  return cur;
}

function Star({ size = 16, color = "#d62b2b" }) {
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const ao = (i * 72 - 90) * Math.PI / 180;
    const ai = (i * 72 - 90 + 36) * Math.PI / 180;
    pts.push(`${size / 2 + (size / 2) * Math.cos(ao)},${size / 2 + (size / 2) * Math.sin(ao)}`);
    pts.push(`${size / 2 + (size / 5) * Math.cos(ai)},${size / 2 + (size / 5) * Math.sin(ai)}`);
  }
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><polygon points={pts.join(" ")} fill={color} /></svg>;
}

/* ============================== APP ============================== */

export default function App() {
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(null);
  const [play, setPlay] = useState(false);
  const timer = useRef(null);
  const s = SNAPS[idx];

  useEffect(() => {
    if (play) {
      timer.current = setInterval(() => {
        setIdx((i) => (i >= SNAPS.length - 1 ? (setPlay(false), i) : i + 1));
      }, 3600);
    }
    return () => clearInterval(timer.current);
  }, [play]);

  const panel = {
    background: "linear-gradient(165deg,#23120f,#190d0b)",
    border: "1px solid #4a201a",
    boxShadow: "inset 0 1px 0 #5a2a22, 0 10px 30px rgba(0,0,0,.5)",
    position: "relative",
  };
  const kicker = {
    fontFamily: "'Oswald', sans-serif", fontSize: 12, letterSpacing: "0.26em",
    color: "#d4af37", textTransform: "uppercase", fontWeight: 600, marginBottom: 10,
    display: "flex", alignItems: "center", gap: 9,
  };

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(120% 80% at 50% 0%,#2a1411 0%,#150b09 55%,#0c0605 100%)", padding: "0 0 64px", fontFamily: "'PT Serif', Georgia, serif", color: "#e8ddc7" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Share+Tech+Mono&display=swap');
        * { box-sizing: border-box; }
        ::selection { background:#d62b2b; color:#fff; }
        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 20px; }
        .hatch { background-image: repeating-linear-gradient(45deg,#d62b2b08 0 8px,transparent 8px 16px); }
        .figcard { cursor:pointer; transition: transform .18s ease, border-color .18s ease, background .18s; }
        .figcard:hover { transform: translateY(-3px); border-color:#8a3d2e !important; background:#27130f !important; }
        .navbtn { font-family:'Oswald',sans-serif; letter-spacing:.12em; text-transform:uppercase; font-size:12px; font-weight:600;
          background:#2a130f; color:#e8ddc7; border:1px solid #5a2a22; padding:9px 16px; cursor:pointer; transition:.15s; }
        .navbtn:hover { background:#7c1212; border-color:#d62b2b; color:#fff; }
        .navbtn:disabled { opacity:.35; cursor:not-allowed; }
        .navbtn.on { background:#7c1212; border-color:#d62b2b; color:#fff; }
        @keyframes flick { 0%,97%,100%{opacity:1} 98%{opacity:.6} }
        .fade { animation: fadein .5s ease; }
        @keyframes fadein { from{opacity:0; transform:translateY(6px)} to{opacity:1; transform:none} }
        .scroller::-webkit-scrollbar{height:8px} .scroller::-webkit-scrollbar-thumb{background:#5a2a22}
      `}</style>

      {/* ===================== MASTHEAD ===================== */}
      <div style={{ borderBottom: "3px solid #7c1212", background: "linear-gradient(180deg,#1c0d0a,#140908)", position: "relative", overflow: "hidden" }}>
        <div className="hatch" style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
        <div className="wrap" style={{ padding: "30px 20px 26px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <Star size={20} />
            <div style={{ fontFamily: "'Oswald',sans-serif", letterSpacing: "0.4em", fontSize: 12, color: "#c9a227", fontWeight: 500 }}>
              ОРГАНЫ ГОСУДАРСТВЕННОЙ БЕЗОПАСНОСТИ · ORGANS OF STATE SECURITY
            </div>
          </div>
          <h1 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 700, color: "#f3ead2", margin: "0 0 4px", fontSize: "clamp(34px,6vw,62px)", lineHeight: 0.95, letterSpacing: "0.01em", textTransform: "uppercase" }}>
            The Stalin <span style={{ color: "#d62b2b" }}>Terror</span>
          </h1>
          <div style={{ fontFamily: "'PT Serif',serif", fontStyle: "italic", color: "#c9b48d", fontSize: "clamp(15px,2.2vw,19px)", maxWidth: 760 }}>
            A machine of control built by feeding the state into the furnace — the purges, the trials, the quotas, and the trajectory of one man's grip from succession to the dacha floor.
          </div>
        </div>
      </div>

      <div className="wrap" style={{ paddingTop: 22 }}>

        {/* ===================== TIMELINE / TRAJECTORY ===================== */}
        <div style={{ ...panel, padding: "16px 18px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
            <div style={kicker}><Star size={13} color="#d4af37" /> Trajectory of Control · 1929 — 1953</div>
            <div style={{ display: "flex", gap: 16, fontFamily: "'Oswald',sans-serif", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase" }}>
              <span style={{ color: "#d4af37" }}>● Stalin's Grip</span>
              <span style={{ color: "#d62b2b" }}>● Terror Intensity</span>
            </div>
          </div>
          <Trajectory idx={idx} onPick={(i) => { setPlay(false); setIdx(i); }} />
          <input
            type="range" min="0" max={SNAPS.length - 1} value={idx}
            onChange={(e) => { setPlay(false); setIdx(+e.target.value); }}
            style={{ width: "100%", accentColor: "#d62b2b", marginTop: 4 }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, gap: 8, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="navbtn" disabled={idx === 0} onClick={() => { setPlay(false); setIdx(idx - 1); }}>‹ Back</button>
              <button className="navbtn" disabled={idx === SNAPS.length - 1} onClick={() => { setPlay(false); setIdx(idx + 1); }}>Forward ›</button>
              <button className={"navbtn" + (play ? " on" : "")} onClick={() => setPlay(!play)}>{play ? "❚❚ Pause" : "▶ Play"}</button>
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {SNAPS.map((sn, i) => (
                <button key={i} onClick={() => { setPlay(false); setIdx(i); }} title={sn.era}
                  style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 10.5, padding: "3px 7px", cursor: "pointer",
                    background: i === idx ? "#7c1212" : "transparent", color: i === idx ? "#fff" : "#9a7f6a",
                    border: "1px solid " + (i === idx ? "#d62b2b" : "#3a1c17") }}>
                  {sn.tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ===================== SNAPSHOT HEADER ===================== */}
        <div key={"h" + idx} className="fade" style={{ ...panel, padding: "20px 22px", marginTop: 18, borderLeft: "4px solid #d62b2b" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontFamily: "'Share Tech Mono',monospace", color: "#d62b2b", fontSize: 15, letterSpacing: ".14em" }}>{s.tag}</div>
              <h2 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 700, fontSize: "clamp(24px,4vw,38px)", color: "#f3ead2", margin: "2px 0 4px", textTransform: "uppercase", lineHeight: 1 }}>{s.era}</h2>
              <div style={{ fontStyle: "italic", color: "#c9b48d", fontSize: 16, maxWidth: 680 }}>{s.sub}</div>
            </div>
            <div style={{ textAlign: "center", border: "1px solid #5a2a22", padding: "8px 14px", background: "#1a0d0a", minWidth: 120 }}>
              <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 9.5, letterSpacing: ".2em", color: "#9a7f6a" }}>STATE OF THE TERROR</div>
              <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 18, fontWeight: 700, color: "#d62b2b", letterSpacing: ".06em", marginTop: 2 }}>{s.mood}</div>
            </div>
          </div>
        </div>

        {/* ===================== GAUGES ===================== */}
        <div key={"g" + idx} className="fade" style={{ ...panel, padding: "20px 18px 18px", marginTop: 14 }}>
          <div style={kicker}><Star size={13} color="#d4af37" /> Instruments of Power</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: 8 }}>
            <Gauge value={s.grip} label="Stalin's Grip" color="#d4af37" />
            <Gauge value={s.terror} label="Terror Intensity" color="#d62b2b" danger />
            <Gauge value={s.eliteFear} label="Elite Fear" color="#e08a2b" danger />
            <Gauge value={s.popFear} label="Popular Fear" color="#c95b3a" danger />
            <Gauge value={s.threat} label="Threat to Stalin" color="#6f93a8" />
          </div>
          <div style={{ fontSize: 13, color: "#9a8268", fontStyle: "italic", marginTop: 12, textAlign: "center", borderTop: "1px dashed #3a1c17", paddingTop: 10 }}>
            As rivals are eliminated, the <span style={{ color: "#6f93a8" }}>Threat to Stalin</span> collapses while his <span style={{ color: "#d4af37" }}>Grip</span> climbs toward the absolute — bought with spikes of <span style={{ color: "#d62b2b" }}>Terror</span> and <span style={{ color: "#c95b3a" }}>Fear</span>.
          </div>
        </div>

        {/* ===================== NARRATIVE ===================== */}
        <div key={"n" + idx} className="fade" style={{ ...panel, padding: "22px 24px", marginTop: 14 }}>
          <div style={kicker}><Star size={13} color="#d4af37" /> What Happened</div>
          <p style={{ fontSize: 16.5, lineHeight: 1.62, margin: "0 0 16px", color: "#e8ddc7" }}>{s.head}</p>
          <div style={{ borderLeft: "3px solid #d4af37", background: "#1c0f0c", padding: "12px 16px", fontStyle: "italic", color: "#cdb88f", fontSize: 14.5, lineHeight: 1.55 }}>
            <span style={{ fontFamily: "'Oswald',sans-serif", fontStyle: "normal", color: "#d4af37", fontSize: 11, letterSpacing: ".2em", display: "block", marginBottom: 4 }}>FROM THE RECORD</span>
            {s.anec}
          </div>
        </div>

        {/* ===================== LIFE: CITIZEN vs ELITE ===================== */}
        <div key={"l" + idx} className="fade" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
          <div style={{ ...panel, padding: "18px 20px", borderTop: "3px solid #c95b3a" }}>
            <div style={{ ...kicker, color: "#c95b3a" }}>Life of the Citizen</div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0, color: "#ddd0b8" }}>{s.citizen}</p>
          </div>
          <div style={{ ...panel, padding: "18px 20px", borderTop: "3px solid #d4af37" }}>
            <div style={{ ...kicker, color: "#d4af37" }}>Life of the Elite</div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0, color: "#ddd0b8" }}>{s.elite}</p>
          </div>
        </div>

        {/* ===================== EVENTS TICKER ===================== */}
        <div key={"e" + idx} className="fade" style={{ ...panel, padding: "16px 20px", marginTop: 14 }}>
          <div style={kicker}><Star size={13} color="#d4af37" /> Dispatches</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 26px" }}>
            {s.events.map((e, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 13.5, color: "#d3c5a8", borderBottom: "1px dotted #3a1c17", paddingBottom: 6 }}>
                <span style={{ color: "#d62b2b", fontFamily: "'Share Tech Mono',monospace", fontSize: 11 }}>{String(i + 1).padStart(2, "0")}</span>
                <span>{e}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ===================== PURGE ROSTER ===================== */}
        <div style={{ ...panel, padding: "20px 20px 24px", marginTop: 24, borderTop: "3px solid #7c1212" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }}>
            <div style={kicker}><Star size={13} color="#d62b2b" /> The Purge Roster — {s.tag}</div>
            <div style={{ fontSize: 12, color: "#9a8268", fontStyle: "italic" }}>tap a name for charge, fate & legitimacy of the case against them</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(208px,1fr))", gap: 10, marginTop: 6 }}>
            {ROSTER.map((f, i) => {
              const st = statusAt(f, idx);
              const meta = st.pending ? { c: "#2a1c14", g: "#6a5a44", t: "—" } : STATUS[st.s];
              const dead = !st.pending && (st.s === "EXECUTED" || st.s === "KILLED");
              return (
                <div key={i} className="figcard" onClick={() => setOpen(i)}
                  style={{ background: dead ? "#1c0c0a" : "#20100d", border: "1px solid " + (dead ? "#7c1212" : "#3e2019"), padding: "11px 12px", position: "relative", opacity: st.pending ? 0.5 : 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                    <span style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 9.5, letterSpacing: ".14em", color: meta.g, border: "1px solid " + meta.c, padding: "1px 6px", textTransform: "uppercase" }}>{meta.t}</span>
                    {dead && <span style={{ color: "#d62b2b", fontSize: 13 }}>✕</span>}
                  </div>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 16, color: dead ? "#e0b3b3" : "#f0e6ce", lineHeight: 1.05, textDecoration: dead ? "line-through" : "none", textDecorationColor: "#7c1212" }}>{f.name}</div>
                  <div style={{ fontSize: 11.5, color: "#9a8268", fontStyle: "italic", margin: "2px 0 6px" }}>{f.role}</div>
                  <div style={{ fontSize: 12, color: "#c2b193", lineHeight: 1.4 }}>{st.n}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================== ANALYSIS: CAUSES + LEGITIMACY ===================== */}
        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 14, marginTop: 24 }}>
          <div style={{ ...panel, padding: "20px 22px" }}>
            <div style={kicker}><Star size={13} color="#d4af37" /> Why? — Drivers of the Terror</div>
            {CAUSES.map((c, i) => (
              <div key={i} style={{ marginBottom: 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 15, color: "#f0e6ce", letterSpacing: ".02em" }}>{c.h}</span>
                  <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 11, color: "#d4af37" }}>{c.w}</span>
                </div>
                <div style={{ height: 4, background: "#2a1812", margin: "4px 0 5px", overflow: "hidden" }}>
                  <div style={{ width: c.w + "%", height: "100%", background: "linear-gradient(90deg,#7c1212,#d62b2b)" }} />
                </div>
                <div style={{ fontSize: 12.5, color: "#b8a685", lineHeight: 1.45 }}>{c.d}</div>
              </div>
            ))}
          </div>

          <div style={{ ...panel, padding: "20px 22px", borderTop: "3px solid #d62b2b" }}>
            <div style={kicker}><Star size={13} color="#d62b2b" /> Were the Charges Real?</div>
            <div style={{ textAlign: "center", margin: "6px 0 14px" }}>
              <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 52, color: "#d62b2b", lineHeight: 1 }}>~3%</div>
              <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5, letterSpacing: ".18em", color: "#9a8268", textTransform: "uppercase" }}>Evidentiary legitimacy of the great-terror cases</div>
              <div style={{ height: 8, background: "#2a1812", marginTop: 10, border: "1px solid #3e2019" }}>
                <div style={{ width: "3%", height: "100%", background: "#d62b2b" }} />
              </div>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#c2b193", margin: 0 }}>
              Overwhelmingly, <b style={{ color: "#e0b3b3" }}>no</b>. The cases ran on confessions extracted by torture, sleep deprivation and threats to families; on forged documents; on scripts written in advance by the prosecution; and on promises of mercy that were never kept. Charges of Nazi-Japanese espionage, mass poisoning and vast assassination rings collapsed the moment they met evidence. Khrushchev's 1956 Secret Speech and decades of posthumous rehabilitations confirmed the great majority died innocent of the crimes named. The rare grain of truth — that a few (Ryutin, Trotsky) had genuinely opposed Stalin in <i>politics</i> — was dressed up as fictional <i>treason</i>.
            </p>
          </div>
        </div>

        {/* ===================== FOOTER ===================== */}
        <div style={{ marginTop: 26, padding: "18px 4px 0", borderTop: "1px solid #3a1c17", fontSize: 11.5, color: "#7d6b52", lineHeight: 1.6 }}>
          <b style={{ color: "#9a8268", fontFamily: "'Oswald',sans-serif", letterSpacing: ".1em" }}>ON THE FIGURES — </b>
          Hard numbers (681,692 executions recorded for 1937–38; 1.5M+ arrests; Order 00447's 76,000 / 193,000 quotas; the Polish Operation's 111,000+) come from declassified NKVD and Soviet-archive records as compiled by historians and the Memorial society (Werth, Conquest, Snyder, Getty &amp; Naumov). The five gauges — Grip, Terror, Elite Fear, Popular Fear, Threat — are <i>interpretive indices</i> assigned to dramatize the trajectory, not measured data. Stalin's personal role in the Kirov murder remains debated among historians; the per-figure "legitimacy" ratings are summary judgements of the documented evidentiary record, not precise quantities.
        </div>
      </div>

      {/* ===================== DETAIL MODAL ===================== */}
      {open !== null && (() => {
        const f = ROSTER[open];
        const st = statusAt(f, idx);
        const meta = st.pending ? { c: "#5a4a34", g: "#9a8a64", t: "NOT YET TARGETED" } : STATUS[st.s];
        return (
          <div onClick={() => setOpen(null)} style={{ position: "fixed", inset: 0, background: "rgba(8,4,3,.82)", display: "flex", alignItems: "center", justifyContent: "center", padding: 18, zIndex: 50, backdropFilter: "blur(3px)" }}>
            <div onClick={(e) => e.stopPropagation()} className="fade" style={{ ...panel, maxWidth: 560, width: "100%", padding: "26px 28px", borderTop: "4px solid #d62b2b", maxHeight: "88vh", overflow: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 600, fontSize: 10, letterSpacing: ".16em", color: meta.g, border: "1px solid " + meta.c, padding: "2px 8px", textTransform: "uppercase" }}>{meta.t}</span>
                  <h3 style={{ fontFamily: "'Oswald',sans-serif", fontWeight: 700, fontSize: 30, color: "#f3ead2", margin: "8px 0 1px", textTransform: "uppercase", lineHeight: 1 }}>{f.name}</h3>
                  <div style={{ fontStyle: "italic", color: "#c9b48d", fontSize: 14 }}>{f.role}</div>
                </div>
                <button onClick={() => setOpen(null)} style={{ background: "none", border: "1px solid #5a2a22", color: "#c9b48d", width: 30, height: 30, cursor: "pointer", fontSize: 16, lineHeight: 1 }}>✕</button>
              </div>

              <div style={{ marginTop: 18, display: "grid", gap: 12 }}>
                <div>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5, letterSpacing: ".2em", color: "#d62b2b", marginBottom: 3 }}>THE CHARGE</div>
                  <div style={{ fontSize: 14.5, color: "#e8ddc7", lineHeight: 1.5 }}>{f.charge}</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5, letterSpacing: ".2em", color: "#d62b2b", marginBottom: 3 }}>FATE / CAUSE OF DEATH</div>
                  <div style={{ fontSize: 14.5, color: "#e0b3b3", lineHeight: 1.5 }}>{f.fate}</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5, letterSpacing: ".2em", color: "#d4af37", marginBottom: 5 }}>WERE THE CHARGES LEGITIMATE?</div>
                  {f.legit === null ? (
                    <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 18, color: "#6f93a8", letterSpacing: ".06em" }}>THE TRIGGER — NOT THE ACCUSED</div>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ flex: 1, height: 12, background: "#2a1812", border: "1px solid #3e2019" }}>
                        <div style={{ width: f.legit + "%", height: "100%", background: f.legit > 20 ? "linear-gradient(90deg,#9a7d1a,#d4af37)" : "linear-gradient(90deg,#7c1212,#d62b2b)" }} />
                      </div>
                      <span style={{ fontFamily: "'Share Tech Mono',monospace", color: f.legit > 20 ? "#d4af37" : "#d62b2b", fontSize: 16 }}>{f.legit}%</span>
                    </div>
                  )}
                  <div style={{ fontSize: 13, color: "#b8a685", lineHeight: 1.5, marginTop: 7, fontStyle: "italic" }}>{f.legitNote}</div>
                </div>
                <div style={{ borderTop: "1px dashed #3a1c17", paddingTop: 10 }}>
                  <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5, letterSpacing: ".2em", color: "#9a8268", marginBottom: 3 }}>STATUS AS OF {s.tag}</div>
                  <div style={{ fontSize: 14, color: "#d3c5a8", lineHeight: 1.5 }}>{st.n}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
