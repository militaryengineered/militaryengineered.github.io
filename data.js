/* Everything the site shows comes from this file.
   New video: copy one block in VIDEOS, change the values, keep it at the top of the list.
   New Short: add one line to SHORTS. "video" is the id of the full video it belongs to.
   The id is the part after watch?v= (or /shorts/) in the YouTube link. */

const CHANNEL = "https://www.youtube.com/@MilitaryEngineered";

const MACHINES = [
  ["f14", "F-14 Tomcat"],
  ["f35", "F-35"],
  ["harrier", "Harrier"],
  ["carrier", "Aircraft carrier"],
  ["seat", "Ejection seat"],
  ["talon", "Talon Blue"],
];

const VIDEOS = [
  {
    id: "4IMBdA7RrgE",
    title: "Why Does Britain Launch Jets Off a Ramp?",
    date: "2026-12-29", length: "7:39", machines: ["f35", "carrier", "harrier"],
    text: [
      "An F-35B leaves Britain's aircraft carrier too slow for its wings to hold it up, and there is no catapult behind it. So what keeps it out of the water? The answer is a curved piece of steel, and a stretch of runway that nobody can see.",
      "We look at why a jet that can hover still needs a run-up, how naval officer Doug Taylor worked out the ski-jump ramp in the 1970s, what happened when Britain tried to swap it for a magnetic catapult, the 2021 accident the ramp couldn't prevent, and why America flies the same jet without one.",
      "Harrier, ships, ramps and Talon are our own models, so sizes and fine details are approximate. Everything marked “Illustration” is animation; the 1970s scenes use a modern ship to explain the idea.",
    ],
    chapters: [["0:00","A jet that runs out of ship"],["0:54","Why it can't just go straight up"],["1:44","A navy running out of deck"],["2:33","How a ramp makes the runway longer"],["3:34","The cheap test at Bedford"],["4:24","The ramp goes to sea"],["4:37","The £2 billion catapult"],["5:20","The jet that flies itself up the ramp"],["5:36","The day the ramp couldn't save it"],["6:19","Why America doesn't add one"],["7:02","What comes next"]],
    sources: [
      ["House of Lords, 16 December 1976, Sea Harrier ski-jump", "https://api.parliament.uk/historic-hansard/lords/1976/dec/16/sea-harrier-ski-jump"],
      ["Bedford Aeronautical Heritage Group newsletter", "https://airsciences.org.uk/Bedford-Newsletters/BAHG-Newsletter-23.pdf"],
      ["Navy Lookout, a history of the ski-jump", "https://www.navylookout.com/royal-navy-aircraft-carrier-ski-jumps-a-history/"],
      ["National Audit Office, Carrier Strike, 2013", "https://www.nao.org.uk/wp-content/uploads/2013/05/10149-001-Carriers.Executive-summary.pdf"],
      ["UK Government, the ramp on HMS Queen Elizabeth", "https://www.gov.uk/government/news/royal-navy-aircraft-carrier-ramping-up"],
      ["Service Inquiry into the loss of F-35B ZM152", "https://assets.publishing.service.gov.uk/media/651d73e4e4e658001459d95d/Service_Inquiry_into_the_loss_of_F-35B_Lightning_ZM152__BK-18_.pdf"],
      ["UK Defence Journal, how the F-35B uses a ramp", "https://ukdefencejournal.org.uk/lockheed-martin-details-f-35b-will-work-supercarrier-ski-jumps"],
      ["USNI Proceedings, “Ski Jump into the Future”", "https://www.usni.org/magazines/proceedings/1995/september/ski-jump-future"],
      ["Navy Lookout, the Talon launch planned for 2027", "https://www.navylookout.com/royal-navy-plans-to-launch-talon-jet-drone-from-carrier-in-2027/"],
    ],
  },
  {
    id: "dxHW0sJHBFI",
    title: "Why Did This Stealth Jet Lose Before It Ever Flew?",
    date: "2026-12-24", length: "5:28", machines: ["talon", "carrier"],
    text: [
      "Northrop Grumman's YFQ-48A Talon Blue flew by itself in 2026, after its maker had already lost the US Air Force's robot wingman contest twice. Now Britain's Royal Navy plans to launch it from an aircraft carrier. So what did Northrop change, and why does this new jet look so much like one it kept secret in 1982?",
      "We look at how losing on price led to a jet with about half the parts, a business-jet engine family and borrowed landing gear, why the intake sits on its back, how a ski-jump ramp gets a jet flying below its normal takeoff speed, and the strange aircraft nicknamed the Whale: Tacit Blue.",
      "Talon Blue, Tacit Blue and the ships are our own models, built from public photos, so sizes and fine details are approximate. Shots marked “Illustration” show things that have not happened or have not been published.",
    ],
    chapters: [["0:00","The jet that lost twice"],["0:30","Robot wingmen"],["1:11","How to make a stealth jet cheaper"],["2:00","Borrowed parts and a business-jet engine"],["2:22","Why the intake is on its back"],["3:06","The second loss"],["3:23","Off a ship with no catapult"],["4:09","The secret jet of 1982"],["5:05","What Northrop was really building"]],
    sources: [
      ["Northrop Grumman, first Talon Blue flight (announced 3 October 2026)", "https://news.northropgrumman.com/autonomous-systems/northrop-grumman-advances-autonomous-airpower-with-first-talon-blue-flight"],
      ["Breaking Defense, December 2025 (parts, weight and build-time figures are company claims)", "https://breakingdefense.com/2025/12/project-talon-northrop-unveils-new-loyal-wingman-drone-design/"],
      ["Breaking Defense, June 2026", "https://breakingdefense.com/2026/06/air-force-cca-drone-wingman-anduril-general-atomics-selection/"],
      ["The Aviationist, December 2026 (Royal Navy trial)", "https://theaviationist.com/2026/12/07/royal-navy-yfq-48-project-vanquish/"],
      ["RTX, engine family and flight hours", "https://www.rtx.com/news/news-center/2026/04/17/rtxs-pratt-whitney-engine-powers-northrop-grummans-yfq-48a-talon-blue-autonom"],
      ["NASA, fasteners in composite structures", "https://ntrs.nasa.gov/citations/20205001520"],
      ["NASA, top-mounted intakes", "https://ntrs.nasa.gov/citations/19820035677"],
      ["USNI Proceedings, “Ski Jump into the Future”", "https://www.usni.org/magazines/proceedings/1995/september/ski-jump-future"],
      ["Air & Space Forces Magazine, Tacit Blue", "https://www.airandspaceforces.com/article/0896tacit/"],
      ["The War Zone", "https://www.twz.com/news-features/talon-emerges-from-the-shadows"],
    ],
  },
  {
    id: "SmBdJVguEHQ",
    title: "Why Can't the F-35 Fly as Fast as the F-14?",
    date: "2026-12-17", length: "14:22", machines: ["f35", "f14"],
    text: [
      "The F-35 is the newest fighter in the US fleet, yet its top speed is Mach 1.6. The F-14 Tomcat, first flown in 1970, is listed at Mach 2.34. Did engineers forget how to build fast jets, or did they decide speed wasn't worth it?",
      "In this video we break down what speed really costs (drag, shock waves and supersonic intakes), why the F-14 was built as a sprinter, why its famous number is a best-case figure, and how stealth, internal weapons, one engine, a fixed intake and a heat-sensitive skin shaped the F-35.",
    ],
    chapters: [["0:00","Intro"],["1:12","What Speed Costs"],["2:18","The Sprinter"],["4:15","The Brochure Number"],["5:44","Built to Hide"],["7:12","The Intake Myth"],["8:24","The Hot Skin"],["9:28","Who Sees First"],["10:33","What About the F-22?"]],
    sources: [
      ["US Air Force fact sheet, F-35A Lightning II", "https://www.af.mil/About-Us/Fact-Sheets/Display/Article/478441/f-35a-lightning-ii/"],
      ["Lockheed Martin, F-35A FastFacts"],
      ["Naval History and Heritage Command, F-14 Tomcat", "https://history.navy.mil/research/histories/naval-aviation-history/naval-aircraft/current-aircraft-inventory/f-14-tomcat.html"],
      ["The National Interest, “How Fast Could the F-14 Tomcat Fly?”"],
      ["Air & Space Magazine, “How Things Work: Supersonic Inlets”"],
      ["Defense News, 12 June 2019 and 24 April 2020"],
      ["F-35 Joint Program Office, diverterless supersonic inlet"],
      ["US Air Force fact sheet, F-22 Raptor", "https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104506/f-22-raptor/"],
    ],
  },
  {
    id: "orhzcoQ2a2w",
    title: "Why Can't an Ejection Seat Just Push Harder?",
    date: "2026-12-12", length: "15:55", machines: ["seat", "f35"],
    text: [
      "A pilot has eight tenths of a second. The seat under him is basically a cannon and a rocket, and engineers could easily make it push harder. They don't, because a harder push would break his back.",
      "Here's how the ACES II ejection seat throws a person 200 feet into the air in under two seconds without breaking them, and why the F-35's seat had to be rethought.",
      "Accident scenes are 3D reconstructions, not actual footage. Values marked “our estimate” are our own calculations.",
    ],
    chapters: [["0:00","Eight tenths of a second"],["0:49","How an ejection seat works (the simple version)"],["1:23","The problem"],["2:14","How we got here"],["3:35","Your spine is a spring"],["6:08","The second motor"],["7:42","Two seconds, step by step"],["8:53","The seat's brain, and its limit"],["10:48","The F-35 twist"],["12:20","What it costs the body"],["13:21","Thunderbird Six"],["14:52","Not harder. Smarter."]],
    sources: [
      ["USAF accident report release, Thunderbird 6 crash, Mountain Home AFB (21 Jan 2004)"],
      ["USAF Accident Investigation Board report, F-22A, Edwards AFB (25 Mar 2009)"],
      ["MIL-DTL-9479E, seat system, upward ejection, aircraft"],
      ["US Patent 5,133,515 (STAPAC pitch stabilisation)"],
      ["The Ejection Site (ACES II modes, timing and apogee data)"],
      ["Spurrier et al. 2015 (ejection spinal injury study)"],
      ["Lewis 2006, Journal of Bone & Joint Surgery"],
      ["AGARD 1975, cited in US Patent 4,592,523"],
      ["Flight International 1997 (Martin-Baker Mk16A catapult stroke)"],
      ["US Navy, Grampaw Pettibone 1997"],
      ["Federation of American Scientists military analysis"],
      ["Air & Space Forces Magazine, AF.mil, Military.com (F-35 weight restriction, 2015–2017)"],
      ["Martin-Baker company history; HistoryNet"],
    ],
  },
  {
    id: "BNox6_6Boh8",
    title: "How Can a Jet Hover on Just One Engine?",
    date: "2026-12-05", length: "10:26", machines: ["harrier", "f35"],
    text: [
      "A jet hanging still in the air above a ship, with up to about nine tons of aircraft held up by one engine blowing straight down through four nozzles. No lift fans, no rotors. How does it work?",
      "This 3D breakdown covers the three problems of hovering, the inside of the Rolls-Royce Pegasus, the single lever that turns all four nozzles, the puffer jets that steer with no airflow, water injection, the ski jump, and the handover to the F-35B.",
    ],
    chapters: [["0:00","Intro"],["0:08","A jet that hangs in the air"],["1:10","Where the idea came from"],["2:28","Inside the Pegasus engine"],["3:59","Four nozzles, one lever"],["4:57","Why it doesn't tip over"],["5:30","Puffer jets: control with no airflow"],["6:46","Water injection and ground effect"],["7:57","Takeoff modes, ski jump and VIFF"],["9:08","Retirement and the F-35B"]],
  },
  {
    id: "rawQ5PDIzek",
    title: "How Do You Stop a 150 mph Jet in 2 Seconds?",
    date: "2026-12-03", length: "9:09", machines: ["carrier"],
    text: [
      "A 50,000-pound jet lands on a carrier at 150 mph and stops in about 344 feet, in roughly two seconds. Minutes later the ship throws another jet back into the sky over about 300 feet of deck. How?",
      "This 3D breakdown covers tailhooks and arresting wires, the 43-ton Mk 7 arresting engine below deck, the Ford class's Advanced Arresting Gear, steam catapults, EMALS, and the reliability debate between them.",
    ],
    chapters: [["0:00","Stopping a jet in two seconds"],["0:42","Two systems, opposite directions"],["1:07","Tailhook and arresting wires"],["1:41","Full power on touchdown: the bolter"],["2:15","Below deck: the arresting engine"],["2:55","Setting the gear for each aircraft"],["3:26","Advanced Arresting Gear (Ford class)"],["4:24","Launching: the steam catapult"],["5:41","The limits of steam"],["5:54","EMALS: launching with electricity"],["7:13","The reliability debate"],["8:00","The 2026 steam vs EMALS review"],["8:38","Proven hardware vs new technology"]],
  },
  {
    id: "z7O1cYZXCZA",
    title: "Why Did the F-14 Need Wings That Move?",
    date: "2026-12-02", length: "19:50", machines: ["f14"],
    text: [
      "How do you build one fighter jet that can float onto a pitching aircraft carrier at slow speed and slice through the air at Mach 2? Grumman's answer was the F-14 Tomcat, a jet that physically changed its shape in flight.",
      "This 3D breakdown covers variable-sweep wings from 20° to 68°, the 1960s “mechanical brain” that moved them, the titanium pivots that kept them attached, the lifting body, the 1991 mid-air collision where an F-14 landed with half a wing, Mach tuck, and the engine problem.",
    ],
    chapters: [["0:00","Landing a 61,000 lb jet on a carrier"],["1:46","Two requirements that can't both be true"],["3:18","Variable-sweep wings"],["4:07","The CADC: a mechanical brain"],["5:22","How do the wings not snap off?"],["6:35","The lifting-body fuselage"],["7:41","Testing a shape-shifting jet in the 1960s"],["8:52","The 1991 mid-air collision"],["10:20","Mach tuck"],["12:00","Glove vanes"],["13:10","Why the vanes were disabled"],["14:08","The TF30 engine problem"],["14:35","The GE F110 upgrade"],["16:23","Man or machine? The crew's view"],["17:42","From fighter to bomber"],["18:39","Titanium pivots vs. lines of code"]],
  },
];

const SHORTS = [
  { id: "QEHjknRL_l0", video: "4IMBdA7RrgE", date: "2026-12-31", seconds: 27, title: "Why Is Most of This Runway Made of Air?", text: "A ski-jump ramp throws a slow jet upward, so it keeps gaining speed before it can come down: about 250 feet of deck, then about 1,300 feet of nothing." },
  { id: "k6Qu9ZiT0Do", video: "4IMBdA7RrgE", date: "2026-12-30", seconds: 28, title: "Why Doesn't America Use This Ramp?", text: "The US Navy tested ramps on land in the 1980s. One reason often given for its flat decks: a ramp would take up at least two helicopter spots." },
  { id: "SnQquKfXBdE", video: "4IMBdA7RrgE", date: "2026-12-29", seconds: 36, title: "Why Can't This Jet Just Take Off Straight Up?", text: "The F-35B's lift system pushes with a little over 40,000 pounds, but a fully loaded jet can weigh close to 60,000." },
  { id: "QYnvbjp9BB8", video: "dxHW0sJHBFI", date: "2026-12-28", seconds: 37, title: "Why Does This New Jet Look Like a 1982 Secret?", text: "Shovel nose, V tail, intake on its back. Talon Blue shares a lot with Tacit Blue, the secret jet nicknamed the Whale." },
  { id: "yVeORaVhmnw", video: "dxHW0sJHBFI", date: "2026-12-26", seconds: 33, title: "Why Is This Jet's Intake on Its Back?", text: "A spinning engine fan is one of the worst things you can show a radar, so Talon Blue's own body hides it from the ground." },
  { id: "3alXLCROSPs", video: "dxHW0sJHBFI", date: "2026-12-24", seconds: 32, title: "How Do You Launch a Jet That's Too Slow to Fly?", text: "A ski-jump ramp can throw a jet into the air before its wings can hold it up. The Royal Navy plans to try it with Talon Blue." },
  { id: "XI-OdG_SPwY", video: "SmBdJVguEHQ", date: "2026-12-22", seconds: 42, title: "Why Can the F-35 Only Go Fast for Seconds?", text: "In 2011 tests, the F-35's stealth coating bubbled after repeated supersonic runs. So the jet flies on a timer at high speed." },
  { id: "lAybCaAYg5U", video: "SmBdJVguEHQ", date: "2026-12-19", seconds: 46, title: "Is This Bump Why the F-35 Is Slow?", text: "That bump in front of the F-35's intake replaces moving ramps and gaps with zero moving parts." },
  { id: "P9LTWwHpuBI", video: "SmBdJVguEHQ", date: "2026-12-18", seconds: 42, title: "Why Is a 1970 Jet Faster Than the F-35?", text: "The F-35 tops out at Mach 1.6. The F-14 Tomcat, first flown in 1970, is listed at Mach 2.34." },
  { id: "T0rAkbrHmjs", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 35, title: "Why the Harrier Carries 500 lb of Water", text: "Water cools the turbine so the engine can run harder. It does not make thrust by itself." },
  { id: "AP6i3pd5wyo", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 71, title: "How a Harrier Steers With No Airflow", text: "Puffer jets in the nose, tail and wingtips use bleed air from the compressor." },
  { id: "LtJm9hqboyQ", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 32, title: "Why a Hovering Harrier Stays Level", text: "The nozzles sit on both sides of the centre of gravity, so their turning forces cancel." },
  { id: "zCbdZfONOIo", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 58, title: "One Lever Moves All Four Harrier Nozzles", text: "98.5° of travel, about 81° to hover, and past vertical to brake." },
  { id: "iHZkzNrcYPI", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 32, title: "Why the Harrier's Engine Shafts Spin Opposite Ways", text: "The two shafts counter-rotate so that much of the gyroscopic effect cancels in a hover." },
  { id: "s7hDkRzzht4", video: "BNox6_6Boh8", date: "2026-12-05", seconds: 59, title: "How One Engine Feeds Four Nozzles", text: "Cold fan air goes to the front nozzles, hot core gas to the rear." },
  { id: "Ap_8yzV13uQ", video: "rawQ5PDIzek", date: "2026-12-03", seconds: 42, title: "EMALS vs Steam: The Reliability Problem", text: "Pentagon testing reported EMALS at roughly 600 launches between operational mission failures against a requirement of 4,166." },
  { id: "zP5JPxsjvN8", video: "rawQ5PDIzek", date: "2026-12-03", seconds: 57, title: "EMALS: Launching Jets With Magnets", text: "The Ford-class carrier replaces steam with a linear induction motor, an electric motor unrolled into a straight line." },
  { id: "Kyf0YqfupiM", video: "rawQ5PDIzek", date: "2026-12-03", seconds: 57, title: "How a Steam Catapult Throws a Jet Into the Sky", text: "The pistons drag a shuttle hooked to the jet's nose gear, from standstill to over 140 knots in about 2–3 seconds." },
  { id: "uRd3oLQVQ-E", video: "rawQ5PDIzek", date: "2026-12-03", seconds: 50, title: "How a 43-Ton Engine Stops a Landing Jet", text: "Through the wire and purchase cables, around the sheaves, into a hydraulic arresting engine below deck." },
  { id: "cecv0fbxJOU", video: "rawQ5PDIzek", date: "2026-12-03", seconds: 29, title: "Why Navy Pilots Go Full Power When Landing", text: "If the tailhook misses every wire (a “bolter”), the jet needs that thrust to fly off and go around." },
  { id: "TeHJ1829ulY", video: "z7O1cYZXCZA", date: "2026-12-02", seconds: 50, title: "What Happens When One Engine Dies at Launch?", text: "Full afterburner on a steam catapult, and one engine stalls. That's asymmetric thrust." },
  { id: "QpFXbAgg4Jw", video: "z7O1cYZXCZA", date: "2026-12-02", seconds: 57, title: "The Tiny Fins That Beat Mach Tuck", text: "Past Mach 1, the F-14's nose wanted to dive. Grumman's fix: two tiny vanes that popped out of the wing glove." },
  { id: "KEI_YZwDVl4", video: "z7O1cYZXCZA", date: "2026-12-02", seconds: 34, title: "This F-14 Landed With Half a Wing", text: "In 1991 an F-14 lost more than half its right wing in a mid-air collision, and still landed safely." },
  { id: "cCWpjA_1M9c", video: "z7O1cYZXCZA", date: "2026-12-02", seconds: 48, title: "Why the F-14 Swings Its Wings", text: "One wing can't do slow carrier landings and Mach 2. So Grumman built a jet that changes its wing shape in flight." },
];

/* Home page, third column: [figure, what it is, video id, chapter start] */
const FIGURES = [
  ["344 ft", "to stop a 50,000 lb jet on a carrier deck", "rawQ5PDIzek", "0:00"],
  ["98.5°", "of nozzle travel on one Harrier lever", "BNox6_6Boh8", "3:59"],
  ["0.8 s", "for a pilot to get out", "orhzcoQ2a2w", "0:00"],
];
/* Home page, second column: [video id, chapter start] */
const PICKS = [["SmBdJVguEHQ","7:12"],["orhzcoQ2a2w","3:35"],["z7O1cYZXCZA","8:52"]];
