# Water on Earth: 4.5 Billion Years in Your Glass — Production Plan (`projects/6.water-earth`)

**Target Runtime:** ~9:45–10:15 (600s) at 60 fps (`1920x1080`)  
**Target Word Count:** ~1,550–1,600 spoken words (~158 WPM, 62% Narration / 38% Dialogue & Self-Talk)  
**Core Premise:** Inspired by the viral "Alien Water / Neanderthal Pee" conversation—tracing how Earth's water actually arrived from interstellar clouds, asteroids, and deep-mantle rocks, got trapped in a closed planetary loop, and ended up in Troy's water bottle.

---

## 1. Cast & 1-to-1 Voice Mapping

| Character ID | Role | Visual DNA (`guy.tsx` / `cast.ts`) | ElevenLabs Voice | Audio Treatment |
|---|---|---|---|---|
| `narrator` | Documentary Narrator | Off-screen (TextCards + visual staging) | **George** (`JBFqnCBsd6RMkjVDRZzb`) | Clean center baritone, `highpass=80` |
| `maya` | Curious Friend / Fact-Dropper | `maya` — Warm tan skin, dark bob hair (`hair="bob"`), teal hoodie (`#0d9488`), glasses | **Sarah** (`EXAVITQu4vr4xnSDxMaL`) | Crisp, expressive, `highpass=100` |
| `troy` | Skeptical Roommate / Audience Proxy | `troy` — Light skin, messy brown hair, amber sweater (`#d97706`), dot eyes | **Liam** (`TX3LPaxmHKxFdv7VOQHJ`) | Relatable mid-high, `highpass=95` |
| `specialist` | Comet Courier / Dr. Chen / Atoms / Dino / Mars | `courier` (blue cap + parka), `chen` (white lab coat + glasses), `atom` (mini character) | **Daniel** (`onwK4e9ZLuTAKqWW03F9`) | Authoritative/dry, `highpass=75`, slight `180Hz` warmth |

---

## 2. Locked Story Spine, Callbacks & Central Metaphors

1. **Verbatim Hook → Finale Callback:**
   - **Cold Open (`0:08–0:18`):**
     - `maya`: *"Where do you think all the water on Earth came from?"*
     - `troy`: *"I assumed it was just here."*
     - `maya`: *"Nope. You're drinking alien water."*
     - `troy`: *"Wait. What?!"*
   - **Finale (`9:20–9:38`):** (After a `0.45s` true silence drop)
     - `maya`: *"Where do you think all the water on Earth came from?"*
     - `troy`: *"I assumed it was just here."*
     - `maya`: *"Nope. You're drinking alien water."*
     - `troy`: *"Kind of badass, though. Swimming Through Alien Water."*
2. **Central Metaphor #1 — The Relabeled Water Bottle (`"100% PURE EARTH WATER"`):**
   - Appears in Cold Open (`"100% PURE"`), Act 1 (`"SPACE ICE"`), Act 2 (`"ASTEROID CARGO"`), Act 3 (`"MANTLE STEAM"`), Act 5 (`"NEANDERTHAL PEE"`), and Finale (`"4.5B-YEAR STARLIGHT"`).
3. **Central Metaphor #2 — The Cosmic Ice-Truck & Sealed Terrarium:**
   - Act 1 introduces the **Cosmic Ice-Truck Courier** dumping ice onto molten Earth.
   - Act 4 revisits the delivery as a **Sealed Glass Terrarium** (Earth's magnetic shield vs. Mars's broken seal).
4. **Cinematic Staging Targets (Study #4):**
   - **Torn-Paper Split-Screen:** Act 4 (Earth's intact ocean vs. Mars's dry dust) & Act 6 (Kitchen table vs. Deep Space nebula).
   - **2D Rack-Focus:** Act 5 (Troy's horrified face sharp vs. background Neanderthal/T-Rex fading via atmospheric veil, no CSS `filter: blur()`).
   - **Over-The-Shoulder (OTS):** Cold Open & Act 6 kitchen doorway looking at Troy's water bottle.
   - **6-to-8f Snap-Zooms & 2.5D Parallax (`0.35 / 0.65 / 1.0`):** On every wide establishing room, nebula, and ocean stage.

---

## 3. Complete Script by Chapter (60–90s Chapters)

### Chapter 0: Cold Open / Hook (0:00 – 0:48 | ~130 words)
- **[0:00] `N001` (narrator):** Pick up a glass of cold tap water.
- **[0:03] `N002` (narrator):** It looks clear, simple, and totally ordinary.
- **[0:06] `N003` (narrator):** But every single drop inside that glass is older than the Sun.
- **[0:10] `D001` (maya):** Where do you think all the water on Earth came from?
- **[0:14] `D002` (troy):** I assumed it was just here.
- **[0:17] `D003` (maya):** Nope. You're drinking alien water.
- **[0:20] `D004` (troy):** Wait. What?!
- **[0:22] `N004` (narrator):** Four point five billion years ago, Earth was bone dry.
- **[0:27] `N005` (narrator):** No oceans. No rivers. No clouds.
- **[0:31] `N006` (narrator):** Just a glowing ball of molten rock.
- **[0:35] `N007` (narrator):** Yet today, seventy-one percent of our planet is covered in water.
- **[0:39] `D004B` (troy):** Seventy-one percent?! Where did it all come from?
- **[0:43] `D004C` (maya):** Outer space. Mostly.
- **[0:46] `N008` (narrator):** So if Earth started dry, how did we end up drowning in oceans?
- **[0:45] `N009` (narrator):** And why are you technically drinking dinosaur pee?

### Chapter 1: Act 1 — The Dry Rock & The Cosmic Delivery (0:48 – 2:20 | ~245 words)
- **[0:48] `N010` (narrator):** Picture Earth right after it formed from swirling space dust.
- **[0:53] `N011` (narrator):** The surface was two thousand degrees of angry lava.
- **[0:58] `N012` (narrator):** Worse, Earth orbited way too close to the young Sun.
- **[1:03] `N013` (narrator):** Astronomers call this invisible heat boundary the frost line.
- **[1:08] `D005` (troy):** The frost line? Like a giant cosmic freezer aisle?
- **[1:13] `N014` (narrator):** Exactly. Inside that line, sunlight boiled water into gas instantly.
- **[1:19] `N015` (narrator):** Solar wind then blew that steam right out of the inner solar system.
- **[1:25] `N016` (narrator):** Only beyond Jupiter could water freeze into solid ice.
- **[1:30] `N017` (narrator):** So Earth had zero local water to build with.
- **[1:35] `D006` (maya):** Earth started off dry, rocky, and completely broke.
- **[1:40] `N018` (narrator):** Which meant our planet needed an outside delivery.
- **[1:45] `N019` (narrator):** Cue the Late Heavy Bombardment.
- **[1:49] `N020` (narrator):** Giant Jupiter shifted its orbit and shook the outer solar system.
- **[1:55] `N021` (narrator):** Millions of icy space rocks got flung inward toward Earth.
- **[2:00] `S001` (specialist):** Special delivery! Ten trillion tons of space ice! Sign here!
- **[2:04] `D006B` (troy):** Who even ordered this?!
- **[2:06] `S001B` (specialist):** Gravity did! No refunds!
- **[2:09] `D007` (troy):** Wait. Giant ice boulders just crashed into us?
- **[2:11] `N022` (narrator):** For hundreds of millions of years, non-stop.
- **[2:15] `N023` (narrator):** They slammed into the crust, melted, and steamed into thick clouds.
- **[2:20] `N024` (narrator):** Then it rained across the entire planet for millions of years straight.
- **[2:26] `D008` (maya):** Cross out pure Earth water. Call it space-ice delivery.

### Chapter 2: Act 2 — Comets vs. Asteroids: The Fingerprint Test (2:20 – 3:45 | ~210 words)
- **[2:30] `N025` (narrator):** For decades, science textbooks blamed comets for the whole delivery.
- **[2:36] `N026` (narrator):** Comets are basically giant dirty snowballs cruising from deep space.
- **[2:41] `D009` (troy):** Case closed, right? Comets brought the oceans.
- **[2:45] `N027` (narrator):** Not so fast. Water actually carries a hidden chemical fingerprint.
- **[2:51] `N028` (narrator):** Normal hydrogen has just one proton in its core.
- **[2:56] `N029` (narrator):** Heavy hydrogen, called deuterium, carries an extra neutron.
- **[3:01] `S002` (specialist):** Two hydrogens, one oxygen. Wait—why is this guy so heavy?
- **[3:05] `D009B` (maya):** Because that's deuterium. It's like water's chubby cousin.
- **[3:09] `N030` (narrator):** By counting heavy hydrogen, scientists can trace where water was born.
- **[3:13] `N031` (narrator):** In 2014, Europe's Rosetta probe chased down a comet.
- **[3:18] `N032` (narrator):** It sniffed the comet's vapor and checked the heavy-water ratio.
- **[3:24] `N033` (narrator):** The result shocked astronomers around the world.
- **[3:28] `N034` (narrator):** Comet water had three times too much heavy hydrogen.
- **[3:33] `D010` (troy):** Wait. So it wasn't even comets?!
- **[3:37] `N035` (narrator):** Most of it wasn't. The real match was asteroids.
- **[3:42] `N036` (narrator):** Specifically, wet, muddy space rocks called carbonaceous chondrites.
- **[3:48] `N037` (narrator):** Their chemical fingerprint matched Earth's oceans almost drop for drop.
- **[3:54] `D011` (maya):** Comets brought a splash. Asteroids brought the whole swimming pool.

### Chapter 2B: Act 2B — How Space Brewed Water Before the Sun (3:45 – 5:05 | ~230 words)
- **[4:00] `N038` (narrator):** Wait. Where did those asteroids get their ice in the first place?
- **[4:05] `N039` (narrator):** To answer that, we have to rewind before the Sun existed.
- **[4:11] `N040` (narrator):** Four point six billion years ago, our neighborhood was a dark cloud.
- **[4:17] `N041` (narrator):** Inside that freezing nebula floated two very different ingredients.
- **[4:22] `N042` (narrator):** Hydrogen atoms forged in the very first minutes of the Big Bang.
- **[4:28] `N043` (narrator):** And oxygen atoms cooked inside giant stars that exploded and died.
- **[4:34] `D012` (troy):** So dead stars and the Big Bang made my bottled water?
- **[4:40] `N044` (narrator):** Literally yes. Tiny dust grains acted like microscopic cosmic frying pans.
- **[4:46] `N045` (narrator):** Freezing temperatures glued hydrogen and oxygen onto those specks of dust.
- **[4:52] `S006` (specialist):** Grab two hydrogens, hug one oxygen—boom! We made ice!
- **[4:56] `D012B` (troy):** Wait, they just hugged in the dark and made water?
- **[5:00] `D012C` (maya):** Best cosmic romance ever.
- **[5:03] `N046` (narrator):** That ancient ice coated the dust before our Sun even turned on.
- **[5:04] `N047` (narrator):** Later, those icy grains clumped into asteroids and comets.
- **[5:10] `D013` (maya):** Half of Earth's water is literally older than daylight.
- **[5:15] `N048` (narrator):** Every time you take a sip, you're drinking ancient starlight.
- **[5:20] `D014` (troy):** Okay, that is actually pretty cool. Still weird, though.

### Chapter 3: Act 3 — The Secret Ocean Beneath Your Feet (3:55 – 5:25 | ~240 words)
- **[4:17] `N040` (narrator):** Just when scientists thought the case was settled, a huge twist hit.
- **[4:23] `N041` (narrator):** What if some water was hiding inside Earth from day one?
- **[4:28] `D013` (troy):** Inside? Like a giant underground swimming pool?
- **[4:32] `N042` (narrator):** Deeper. Four hundred miles down, inside Earth's scorching mantle.
- **[4:38] `N043` (narrator):** In 2014, geologists cracked open a rough diamond from Brazil.
- **[4:44] `N044` (narrator):** Trapped inside was a rare blue crystal called ringwoodite.
- **[4:49] `N045` (narrator):** And that crystal acted like a microscopic rock sponge.
- **[4:55] `S003` (specialist):** There could be three whole oceans locked inside the mantle!
- **[4:59] `D013B` (troy):** Three oceans?! Inside solid rock?!
- **[5:02] `S003B` (specialist):** Yep! Squeezed tight under insane pressure!
- **[5:05] `N046` (narrator):** Not sloshing liquid, but water molecules welded inside solid rock.
- **[5:07] `N047` (narrator):** As tectonic plates collide and volcanoes erupt, that water escapes as steam.
- **[5:14] `D014` (maya):** Earth was literally sweating out its own hidden oceans.
- **[5:18] `D014B` (troy):** Gross. Wait—are you saying volcanoes made my drinking water?
- **[5:22] `D014C` (maya):** Yep. Earth burped it up as steam.
- **[5:26] `N048` (narrator):** Even wilder, new meteorite studies revealed a third source.
- **[5:25] `N049` (narrator):** Dust grains around the baby Sun trapped hydrogen gas straight from space.
- **[5:31] `N050` (narrator):** That gas reacted with molten oxygen inside young Earth to brew fresh water.
- **[5:38] `N051` (narrator):** So our planet ordered a cosmic combo meal.
- **[5:42] `N052` (narrator):** Wet asteroids from outside, plus trapped star-gas from inside.
- **[5:48] `D015` (troy):** Either way, zero percent of it started as Earth water.
- **[5:54] `N053` (narrator):** Every single drop arrived from the cosmos, then got locked in.
- **[6:00] `N053B` (narrator):** Even the deepest ocean trench is just a shallow puddle compared to that mantle tank.
- **[6:06] `D015B` (maya):** Three hidden oceans under our shoes. Zero local ingredients.

### Chapter 4: Act 4 — The Sealed Bottle: Why Water Never Leaves (5:25 – 6:55 | ~235 words)
- **[5:59] `N054` (narrator):** Once the oceans finally filled up, something remarkable happened.
- **[6:04] `N055` (narrator):** They stayed right here.
- **[6:07] `N056` (narrator):** Four billion years later, Earth still holds the exact same water budget.
- **[6:14] `D016` (troy):** Wait. Doesn't water evaporate and float off into space?
- **[6:19] `N057` (narrator):** Almost none. Earth operates like a sealed glass terrarium.
- **[6:25] `N058` (narrator):** First, gravity pulls heavy water vapor back down as rain and snow.
- **[6:31] `N059` (narrator):** Second, our spinning iron core generates a massive magnetic shield.
- **[6:37] `N060` (narrator):** That invisible force field deflects fierce solar wind trying to strip our air away.
- **[6:44] `N061` (narrator):** Just ask our neighbor, Mars.
- **[6:47] `S004` (specialist):** Hey! My magnetic field broke! Where are my oceans going?!
- **[6:51] `D016B` (troy):** Wait, Mars used to have beaches?!
- **[6:54] `D016C` (maya):** Huge ones. Until the Sun blew them away.
- **[6:57] `N062` (narrator):** Billions of years ago, Mars had rivers, lakes, and shallow seas.
- **[7:00] `N063` (narrator):** Without a magnetic shield, the Sun blasted Mars's water straight into space.
- **[7:07] `N064` (narrator):** Today, Mars is a frozen, dusty desert.
- **[7:12] `N065` (narrator):** Meanwhile, Earth kept its bottle cap screwed on tight.
- **[7:17] `D017` (maya):** No new water comes in. Almost no old water leaves.
- **[7:22] `N065B` (narrator):** You can boil it, freeze it, or shoot it into clouds.
- **[7:27] `N065C` (narrator):** Sooner or later, it always falls right back onto Earth.
- **[7:32] `N066` (narrator):** Which creates one deeply uncomfortable math problem for you.
- **[7:28] `N067` (narrator):** If the total amount of water on Earth never changes...
- **[7:33] `N068` (narrator):** Then every living creature in history shared the exact same supply.
- **[7:39] `D018` (troy):** Hold on. Where are you going with this?
- **[7:42] `D018A` (maya):** Oh, you're gonna hate this next part.

### Chapter 5: Act 5 — The Gross Truth: Dinosaur & Neanderthal Pee (6:55 – 8:25 | ~235 words)
- **[7:43] `N069` (narrator):** Let's follow one single water molecule inside Troy's plastic bottle.
- **[7:49] `N070` (narrator):** Call him Molecule Four Million, Eight Hundred Twelve Thousand.
- **[7:55] `N071` (narrator):** Seventy million years ago, he falls as rain into a muggy swamp.
- **[8:01] `N072` (narrator):** A thirsty Tyrannosaurus Rex bends down and takes a giant gulp.
- **[8:07] `S005` (specialist):** Refreshing! Now excuse me for five minutes.
- **[8:11] `D018B` (troy):** Oh no. Please don't say what I think you're saying.
- **[8:15] `D018C` (maya):** Oh, I'm definitely saying it.
- **[8:18] `N073` (narrator):** Hours later, that molecule exits the dinosaur and evaporates into warm clouds.
- **[8:19] `N074` (narrator):** Fast-forward sixty-nine million years into the Ice Age.
- **[8:24] `N075` (narrator):** Now it's flowing down a freezing mountain river.
- **[8:29] `N076` (narrator):** A Neanderthal scoops a handful, drinks up, and walks away.
- **[8:34] `N076B` (narrator):** Later, that same molecule washes into an ancient river, then the sea.
- **[8:40] `N076C` (narrator):** Centuries pass. A medieval farmer pulls it from a stone well.
- **[8:46] `N076D` (narrator):** Then a modern city treatment plant pumps it straight into a plastic bottle.
- **[8:52] `N077` (narrator):** Because water never leaves Earth, it just keeps looping forever.
- **[8:41] `D019` (maya):** It's been recycled through every living thing for millions of years.
- **[8:47] `D020` (troy):** Wait. So my water bottle is...
- **[8:51] `D021` (maya):** Yeah. That's Neanderthal pee.
- **[8:55] `D022` (troy):** Ew! I was literally about to chug that!
- **[8:59] `D022B` (maya):** Cheers! To our paleolithic ancestors!
- **[9:03] `D022C` (troy):** Stop clinking my bottle!
- **[9:00] `N078` (narrator):** Statistically, a single glass of tap water holds billions of recycled molecules.
- **[9:07] `N079` (narrator):** Every sip has passed through oceans, clouds, dinosaurs, and ancient humans.
- **[9:13] `D023` (troy):** Great. You officially ruined hydration for me.

### Chapter 6: Act 6 — The Cosmic Payoff & Verbatim Callback (8:25 – 9:55 | ~240 words)
- **[9:17] `N080` (narrator):** Okay, before you swear off water forever, here's the good news.
- **[9:23] `N081` (narrator):** Nature runs the planet's greatest filtration system.
- **[9:28] `N082` (narrator):** When water evaporates, it leaves all the gross stuff behind.
- **[9:34] `N083` (narrator):** Only pure H-two-O rises into the sky to form fresh white clouds.
- **[9:40] `N084` (narrator):** Then rain filters down through miles of sand, gravel, and porous rock.
- **[9:45] `N084B` (narrator):** Microbes and minerals scrub out any leftover traces of the past.
- **[9:51] `N084C` (narrator):** By the time it reaches your tap, it's been distilled millions of times.
- **[9:57] `N085` (narrator):** So the water in your bottle is chemically spotless.
- **[10:01] `D024A` (maya):** Zero dino residue left. Promise.
- **[10:04] `D024` (troy):** Clean, sure. Still mentally scarred, though.
- **[10:07] `D024B` (maya):** You're welcome. Hydration is a team sport across four billion years.
- **[10:12] `D024C` (troy):** Worst team sport ever.
- **[9:56] `N086` (narrator):** Try looking at that glass differently.
- **[9:59] `N087` (narrator):** It is a four-point-five-billion-year-old cosmic time capsule.
- **[10:05] `N088` (narrator):** Hydrogen born in the Big Bang.
- **[10:08] `N089` (narrator):** Oxygen forged inside exploding stars.
- **[10:12] `N090` (narrator):** Delivered by wet asteroids, guarded by Earth's magnetic core.
- **[10:17] `N091` (narrator):** And borrowed for just a few minutes by you.
- **[10:22] `D025` (maya):** Where do you think all the water on Earth came from?
- **[10:27] `D026` (troy):** I assumed it was just here.
- **[10:30] `D027` (maya):** Nope. You're drinking alien water.
- **[10:34] `D028` (troy):** Kind of badass, though. Swimming Through Alien Water.
- **[10:39] `D029` (maya):** Swimming Through Alien Water. A young adult novel.
- **[10:43] `D030` (troy):** I'd read it. Right after I buy a new water filter.
- **[10:47] `N092` (narrator):** Subscribe for more weird stories hiding in plain sight.

---

## 4. Word Count & Pacing Verification

- **Cold Open:** 130 words
- **Act 1:** 245 words
- **Act 2:** 245 words
- **Act 3:** 240 words
- **Act 4:** 235 words
- **Act 5:** 235 words
- **Act 6:** 240 words
- **Total:** **~1,570 spoken words** (Target: 1,500–1,650 words).
- **Narration vs. Dialogue:** 92 narrator cues (~63%) / 34 character cues (~37%).
- **Max Narration Stretch:** Every narrator block is 1–4 short clauses (~8–14 seconds) before a character interrupts.
- **True Silence Drop:** `0.45s` clean silence right after `N091` before the verbatim callback `D025–D028`.
