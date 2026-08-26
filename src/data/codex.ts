export interface CodexSection {
  title: string;
  content: string[];
}

export interface CodexEntry {
  id: string;
  name: string;
  scientificName?: string;
  category: 'fauna' | 'flora' | 'alchemy';
  commonNames?: string[];
  role?: string;
  habitat?: string;
  quote?: string;
  description: string;
  sections: CodexSection[];
  imgUrl?: string;
}

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: "ash-bison",
    name: "Ash-Bison",
    scientificName: "Bison Cinereus",
    category: "fauna",
    commonNames: ["Grey-Back", "The Living Rock"],
    role: "Primary Biomass Food Source, Heavy Armor Leather, Structural Bone",
    habitat: "The Steppes (Migratory)",
    description: "A colossal, migratory bovine relied upon heavily by the nomadic factions of the steppes for pure survival in the ash-laden wastes.",
    sections: [
      {
        title: "1.0 Physiology & The Concrete Coat",
        content: [
          "• **The Build:** Colossal creatures growing roughly 1.5 times the size of a standard ox. They possess a highly specialized defense mechanism of four horns—two curving upward for goring predators, and two curving downward to guard their vulnerable throats.",
          "• **The Concrete Coat:** Unlike normal animals, they do not groom themselves. They instinctively wallow in the volcanic ash and thick mud of the steppes. This caustic mixture mats deeply into their heavy wool and hardens as it dries, creating a natural, stone-like armor plating.",
          "• **Defensive Phalanx:** They travel in massive, thundering herds numbering in the thousands. When threatened by apex predators, standard cattle will scatter; the Ash-Bison instead forms a tight, interlocking circle, presenting an impenetrable wall of heavy horns and hardened stone-wool."
        ]
      },
      {
        title: "2.0 The Hunt (The Spine-Leap)",
        content: [
          "• **The Tactic:** Hunting an Ash-Bison is an incredibly dangerous logistical challenge because standard arrows and small arms simply bounce off their armored flanks. To harvest them, the Eastern Hounds engage in a brutal maneuver known as the **'Spine-Leap'**.",
          "• **The Execution:** Riders mounted on **Thunder-Striders** pull up alongside the galloping herd. The hunter must stand in the saddle and leap onto the back of the moving bison, driving a heavy dagger precisely into the unarmored gap between the stone plates at the creature's spine.",
          "• **The Culture:** Due to the extreme mortality rate of missing the jump, this serves as the most dangerous and respected rite of passage for a young Hound."
        ]
      },
      {
        title: "3.0 Industrial Utility & Economy",
        content: [
          "• **The Biomass (Meat & Fat):** The meat is incredibly tough and lean, naturally salted from the beast's mineral-rich diet of steppe scrub. It preserves exceptionally well, acting as the primary jerky ration for nomadic armies. The rendered fat is highly prized as an industrial lubricant, notably used to dull the ambient light reflection on the chitin of domestic **Quake-Stalkers** before night raids.",
          "• **The 'Stone-Hide':** Processing the skin ruins standard butcher knives. The tanned skin is kept with the hardened ash-wool still attached, creating **'Stone-Hide'**. This material is effectively light plate armor, utilized to make the Hounds' heavy infantry shields and weather-proof yurt coverings.",
          "• **Structural Bone:** Because the steppes are largely treeless, lumber is scarce. The massive, dense ribs of the bison act as the primary structural substitute, serving as tent frames and heavy tool handles."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "cloud-cutter",
    name: "Cloud-Cutter Ray",
    scientificName: "Aether-Manta",
    category: "fauna",
    commonNames: ["Cutters", "Sky-Dolphins", "Storm-Stingers"],
    habitat: "The Skies & Cloud Banks",
    description: "Massive, high-altitude manta-like predators that ride the pressure wakes of airships and possess glands capable of generating volatile chaos toxins.",
    sections: [
      {
        title: "1.0 Biology & Camouflage",
        content: [
          "• **Size & Structure:** Spans 2 to 3 times the size of a human. They feature a reinforced, bony crest along the nose and leading edge of the wings, used for ramming rivals or stunning prey (and easily cracking light skiff hulls).",
          "• **The Chaos-Gland:** Located at the base of its tail, this gland transmutes ambient chaos-bleed into a highly volatile, necrotizing fluid used for self-defense.",
          "• **Camouflage:** They possess **Active Chromatophores** (Chameleon Skin) that perfectly match the sky's hue based on the time of day—azure at noon, bruised purple at twilight, starry black at night. The only tell is the light-refracting shimmer of their wake.",
          "• **Behavior:** Playful in fair weather, riding the pressure wakes of airships like dolphins. However, in low-pressure storms, the atmospheric static charge makes them hyper-aggressive and territorial, viewing airships as rival predators."
        ]
      },
      {
        title: "2.0 Underworld Alchemy & 'The Red Tear'",
        content: [
          "• **The Extraction:** While raw chaos-glands are highly toxic, underworld alchemists submerge them in vats of **Aether-Clear** medicine. The solvent slowly extracts a concentrated, clear, and odorless liquid toxin known as **'The Red Tear'** or **'Ray-Blight'**.",
          "• **The Dosage Calculus:** A highly unstable poison where the precise volume dictates the horrifying results:",
          "  - *The Under-Dose (The Survivor's Curse):* Localized chaos-induced melting that permanently warps and resettles the victim's flesh into a disfigured, scarred warning.",
          "  - *The Over-Dose (Catastrophic Rupture):* Violently overpressurizes the victim's body, causing them to explode in a shower of highly corrosive, chaos-saturated biological shrapnel.",
          "  - *The Perfect Dose (The Calcified Husk):* Swiftly and silently consumes internal organs, reducing the victim to a mummified, calcified, stone-like statue locked in a rictus of silent agony."
        ]
      },
      {
        title: "3.0 The Sailor's Taboo: 'Killing the Pilot'",
        content: [
          "• **The Superstition:** Sailors believe Cloud-Cutters are 'Pilots of the Wind' that guide ships safely around sudden turbulence. Killing one is called 'Blinding the Ship'.",
          "• **The Consequence:** Any crewman who kills a Ray is immediately marooned at the next port. No captain will sail with a Ray-Killer, fearing the winds will die or storms will target them specifically."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "cloud-ram",
    name: "Cloud-Ram",
    scientificName: "Capra ailurus",
    category: "fauna",
    commonNames: ["The Panda-Goat", "The Red Hopper"],
    role: "Primary Livestock / Textile Resource of the High Peaks",
    habitat: "The High Peaks (Engineer’s Mountain Range)",
    quote: "\"It looks like a child's toy—soft ears, red fur, cute face. Then you see it jump thirty feet up a vertical granite slab, and you realize it’s pure muscle wrapped in a blanket.\" — Summit-Walker Shepherd",
    description: "A chimera-like herbivore perfectly adapted to the thin air, freezing winds, and sheer verticality of the high mountains.",
    sections: [
      {
        title: "1.0 Biology & Physiology",
        content: [
          "• **Chimera Morphology:** Resembles a Red Panda with distinct white 'tear track' markings, intelligent eyes, and majestic curling horns. However, its rear legs are disproportionately long and powerful (like a mountain hare), allowing for explosive 30-foot vertical leaps.",
          "• **Hoof Grip:** Hardened, split hooves designed to find traction on millimeter-thin granite ledges.",
          "• **The Coat (Thermal Wool):** A dual-coat system where the underlayer is dense and the outer guard hairs are hollow (similar to polar bear fur). It retains body heat even when wet and is windproof, providing the only non-magical protection against the lethal freeze of mountain winters."
        ]
      },
      {
        title: "2.0 Economic Importance",
        content: [
          "• **The Wool Trade:** 'Summit-Red' wool is a premium, highly stable export. Unlike the magical Sky-Grazer fleece, it carries no static-shock hazard, making it safe and highly prized by commoners and nobles alike.",
          "• **Dietary Staples:** They provide a rich, high-fat milk used to ferment 'Peak-Cheese'—a hard, salty block that never spoils—and serve as a vital source of protein."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1544497076-5911594441b8?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "dune-dogs",
    name: "Dune Dogs",
    category: "fauna",
    commonNames: ["The Living Velcro"],
    habitat: "The Deserts & Canyon Ridges",
    description: "Lethargic, round, hedgehog-meerkat hybrids that hunt by trapping swarming insects in their sticky, velcro-like fur while they sleep.",
    sections: [
      {
        title: "1.0 Biology & The Velcro-Trap",
        content: [
          "• **Locomotion:** Extremely short legs and poor agility. To descend steep dunes or escape predators quickly, they tuck their heads and roll down like rubbery, bouncing balls.",
          "• **The Shimmer-Lure:** During the blistering heat of the day, they lie motionless on dune crests. Their specialized quills excrete a trace pheromone that refracts light, creating a local shimmer that mimics a pool of evaporating moisture.",
          "• **The Velcro:** Thirsty desert insects fly directly into the 'puddle', landing on the quills. Because the quills are microscopically hooked like Velcro, struggle only entangles them deeper.",
          "• **The Feast:** At sundown, the Dune Dog wakes, grooms the trapped insects out of its own fur, and eats them like a self-cleaning plate."
        ]
      },
      {
        title: "2.0 The 100 Coats (Regional Variations)",
        content: [
          "• **Mineral Absorption:** Dune Dogs absorb the local soil minerals and eaten insect nutrients into their fur, creating a vast array of beautiful variants:",
          "  - *Rust-Coats (Reds/Oranges):* Common near the Iron Caldera, stained with iron oxide.",
          "  - *Slag-Coats (Grays/Metallics):* Found in Vaneer Wastes, absorbing metallic smelting dust.",
          "  - *Aether-Coats (Blues/Purples):* Found near Chaos Zones, their quills glow softly at night.",
          "  - *Pollen-Coats (Greens/Yellows):* Found near Flower Valley borders."
        ]
      },
      {
        title: "3.0 Social Structure & Logistical Family Units",
        content: [
          "• **Mating Bonds:** They form polyandrous family units consisting of 1 Matriarch female and 3-4 males.",
          "• **The Division of Labor:** The female stays in the burrow to rear the 'Quinttens' (litters of 5). The males operate on a strict *Third-Day Rotation*.",
          "• **The Food Chain:** Every third day, a male returns covered in trapped insects. He does not regurgitate; he lies down and lets the mother and pups groom the live insects directly off his back.",
          "• **Pebble Igloos:** Incapable of digging deep into shifting sands, males collect flat stones to build domed pebble shelters that utilize thermal venting to keep the interior cool."
        ]
      },
      {
        title: "4.0 Economy & Pest Control",
        content: [
          "• **Urban Pets:** Due to their soft velcro quills and circular, rolling shape, they are highly popular pets in major cities. A Dune Dog in a tavern keeps flies completely at bay.",
          "• **Industrial Pest Control:** Sump-kin buy the toxin-resistant Slag-Coat variety in bulk, placing them on the roofs of chemical laboratories to serve as highly efficient, self-operating flypaper."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1548685913-fe6578583b66?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "dust-skipper",
    name: "Dust-Skipper",
    scientificName: "Avis sabulo",
    category: "fauna",
    habitat: "Desert borders near the Iron Caldera",
    description: "Small, streamlined kingfisher-like birds that literally dive and swim through loose desert sands to hunt subterranean larvae.",
    sections: [
      {
        title: "1.0 Physiology",
        content: [
          "• **Structure:** Small, brown-and-rust colored bodies with swept-back wings for high-speed sand entry.",
          "• **The Nictitating Shield:** A biologically reinforced, transparent inner eyelid that completely protects their eyeballs from high-velocity sand abrasion.",
          "• **Frictionless Coating:** Feathers secrete a dense, specialized oil that reduces sand friction to near-zero, allowing them to pierce the dunes without drag."
        ]
      },
      {
        title: "2.0 Sand-Fishing Behavior",
        content: [
          "• **The Dive:** Skims inches above the dunes. Using acute hearing to detect Sand-Eel larvae or Furnace-Ticks vibrating below, they fold their wings and dive headfirst *into* the sand with a dry splash.",
          "• **The Burst:** Swim through the sand, grab their prey, and burst back into the air, instantly shaking off any dust."
        ]
      },
      {
        title: "3.0 Habitat & Navigational Anchors",
        content: [
          "• **Anvil Roosts:** Nest on high, volcanic mesas where the shifting sands cannot bury them. The high accumulation of white guano on these flat rocks acts as crucial navigational markers for Ironborn desert convoys."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1552728089-57bdde30ebd3?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "fur-wyrm",
    name: "Fur-Wyrm",
    scientificName: "Serpens villosus",
    category: "fauna",
    commonNames: ["The Peak-Coyote", "The Tube-Rat", "The Slink"],
    role: "Scavenger / High-Altitude Nuisance",
    habitat: "The Mountains & Crevices (Widespread)",
    quote: "\"Check your boots. Check your packs. Check your pockets. If you wake up and your rations are gone, it's a Wyrm. If you wake up and your finger is gone... well, you must have smelled like rations.\" — Summit-Walker Trail Guide",
    description: "A furry, serpentine biological oddity that fills the ecological niche of a raccoon but possesses a snake's slinking form.",
    sections: [
      {
        title: "1.0 Biology: The Cold-Weather Scavenger",
        content: [
          "• **Appearance:** A 3-to-4 foot long serpent covered in thick, coarse, grey-brown thermal fur. It has a canine-like muzzle with sharp, nipping teeth and large ears.",
          "• **Locomotion:** Moves with a side-winding motion on deep snow, and a highly fluid slinking motion through mountain rock cracks.",
          "• **Thermal Instincts:** Lacking internal thermal regulation, they freeze to death if they stop moving. This drives them to aggressively seek heat sources, frequently invading campfires, steam vents, and occupied sleeping bags."
        ]
      },
      {
        title: "2.0 Opportunistic Behavior",
        content: [
          "• **Scavenging:** Cowardly pack-hunters. They raid pantry stores, steal eggs, and feed on giant-roach scraps.",
          "• **The Threat:** They rarely attack alert travelers. Instead, they stalk the solitary, injured, or sleeping. If a traveler breaks a leg, a pack of Fur-Wyrms will circle yipping, waiting for them to lose consciousness.",
          "• **The Yip:** They communicate via a high-pitched, echoing chatter that reverberates through canyons, keeping campers awake for miles."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1528156438608-7658b6151767?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "furnace-tick",
    name: "Furnace-Tick",
    scientificName: "Lithovore parasiticus",
    category: "fauna",
    commonNames: ["The Industrial Barnacle"],
    habitat: "The Iron Caldera & Vaneer Industrial Hubs",
    description: "Heavy-metal eating parasites that infest steam engines, smelting furnaces, and boiler pipelines.",
    sections: [
      {
        title: "1.0 Biology & Metal Shells",
        content: [
          "• **Appearance:** Plate-sized horseshoe-crab/pill-bug chimeras with heavy segmented carapaces.",
          "• **Diet:** True lithovores that feed on refined alloys and intense heat. They do not consume organic flesh; they eat *machines*.",
          "• **Carapace Adaptation:** Their shells are literally made of the metals they consume. A Tick feeding on copper has a green, conductive shell; one feeding on Ironborn smelters has a rusted, jagged steel casing."
        ]
      },
      {
        title: "2.0 The Threat: Boiler Blowouts",
        content: [
          "• **Boiler Attraction:** Biologically drawn to the immense heat of Aether-Boilers. They swarm engines, latching on magnetically.",
          "• **Insulation Catastrophe:** A massive colony insulates the boiler, trapping heat inside. This causes the volatile aetheric fuel to expand, triggering a catastrophic reality blowout."
        ]
      },
      {
        title: "3.0 Economic Impact & Countermeasures",
        content: [
          "• **Poor Man's Ingot:** Sump-kin and low-caste Ironborn hunt them. Because the Tick refines ores in its gut, tossing a live Tick into a smelter yields a pure nugget of high-grade alloy.",
          "• **Voltaic Shielding:** Engineers must wrap boiler pipes in static-charged **Voltaic Fleece**. The continuous electrical discharge repels the metal-seeking Ticks."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "draft-beetle",
    name: "Draft-Beetle",
    scientificName: "Coleoptera Gigas",
    category: "fauna",
    commonNames: ["Rhina-Beetle"],
    role: "Primary heavy transport beast of the Canopy Layers",
    habitat: "The Canopy & Forest Understory",
    description: "A pony-sized beetle encased in iridescent chitin, used globally as the heavy shipping trucks of the branch-highways.",
    sections: [
      {
        title: "1.0 Biology & Appearance",
        content: [
          "• **The Build:** Pony-sized with a massive, segmented shell of green-black chitin.",
          "• **The Vertical Grip:** Legs are lined with thousands of microscopic hooks, allowing them to walk vertically up sheer tree trunks while hauling multi-ton wooden sleds.",
          "• **The Horn:** Males grow a massive, bifurcated horn used to lift cargo pallets and clear branch debris."
        ]
      },
      {
        title: "2.0 Industrial Utility",
        content: [
          "• **Branch-Cargo:** They haul heavy crates up vertical pulley shafts and across the Canopy.",
          "• **Fueling:** Highly eco-friendly, running on a simple diet of Green-Coal and rotten fruit.",
          "• **The Shell Salvage:** When a Draft-Beetle dies of old age, its massive shell is harvested to carve heavy infantry shields, roofing tiles, and musical resonators."
        ]
      },
      {
        title: "3.0 Handling and Pheromone Clicking",
        content: [
          "• **Temperament:** Highly stubborn but gentle. They are guided by hand-held 'Clickers' or specialized pheromone-wands.",
          "• **The Locked Leg:** If frightened by noise or predators, they freeze and lock their hooks into the bark. A scared Draft-Beetle is completely immovable without a heavy crane."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "night-carapace",
    name: "Night-Carapace",
    scientificName: "Coleoptera nox",
    category: "fauna",
    commonNames: ["Bobcat-Beetle", "The Clicking Shadow", "Lobster-of-the-Land"],
    role: "Nocturnal Apex Ambush Predator & Luxury Culinary Source",
    habitat: "Alpine Forests and Rocky Ridges",
    quote: "\"Crack the shell, avoid the pincers, and sauté the meat in butter. It tastes like pork and lobster had a delicious baby. Just don't let it flank you, or you're the dinner.\" — Gourmet Chef in the High Roosts",
    description: "A nocturnal mountain beetle the size of a bobcat, sporting a pitch-black, light-absorbing shell that makes it invisible in the dark.",
    sections: [
      {
        title: "1.0 Biology & The Armored Ambush",
        content: [
          "• **The Void-Shell:** Carapace is a unique, completely matte-black material that actively absorbs ambient light, rendering the creature a moving silhouette in darkness.",
          "• **Tendon-Snippers:** Oversized, serrated mandibles designed to silently snip the leg tendons of large prey (like Cloud-Rams or travelers) to immobilize them instantly."
        ]
      },
      {
        title: "2.0 The Composting Burrow",
        content: [
          "• **The Cultivator:** Night-Carapaces do not immediately eat the prey they cripple. They drag the paralyzed, living victim back to their burrow to decompose. The warm, decomposing carcass serves as a highly fertile compost bed, accelerating the growth of deep alpine roots which the beetle actually consumes.",
          "• **Flavor Infusion:** Because they gorge on these aromatic, nutrient-dense mountain roots, their own white muscle tissue becomes heavily infused with incredibly complex, savory flavors."
        ]
      },
      {
        title: "3.0 The Economy: Culinary Risk",
        content: [
          "• **The White Meat:** Highly prized as the ultimate status-defining delicacy among the Avian nobility.",
          "• **The Hunt:** Hunting them at night is suicidal. Trappers must track them during the day to their burrows while they sleep.",
          "• **Confined Kill:** Extremely dangerous. If the beetle wakes before a heavy iron spike can pierce its thorax, it thrashes in the narrow hole with blinding speed."
        ]
      },
      {
        title: "4.0 Industrial Byproducts: Shadow-Chitin",
        content: [
          "• **Void-Scale Armor:** The light-absorbing matte-black shell is highly sought after by the Bats (Night Watch) and elite assassins. Cured by alchemists, it is forged into lightweight, completely silent, non-reflective scouting armor."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "grave-berry",
    name: "Grave-Berry",
    scientificName: "Solanum Manes",
    category: "flora",
    commonNames: ["The Memory-Fruit"],
    habitat: "The Bone-Fields (Burial Mounds & Battlefields)",
    description: "A creeping, thorny vine that only grows in soil rich in decaying calcium and organic matter, producing berries that contain ancestral memories.",
    sections: [
      {
        title: "1.0 Biology & Appearance",
        content: [
          "• **The Vine:** A pitch-black, thorny vine that withers in healthy soil. It thrives exclusively over battlefields, graves, and cairns.",
          "• **The Fruit:** Translucent, bone-white berries resembling porcelain beads. When crushed, they bleed a thick, blood-red juice.",
          "• **Night Cycle:** They bloom only under moonlight and instantly rot if touched by direct sunlight."
        ]
      },
      {
        title: "2.0 Medical & Mystical Utility",
        content: [
          "• **Mnemosyne-Wine:** The Eastern Hounds ferment the berries into a bitter, psychoactive vintage. In small doses, it helps amnesiac soldiers recall flashes of their past. In large doses, it allows the drinker to experience the memories of the *person buried beneath the roots*.",
          "• **Embalming:** The juice is a powerful preservative that arrests organic decay on contact.",
          "• **Pain-Numbing:** Seeds can be ground into a paste that acts as a potent local anesthetic for battlefield amputations."
        ]
      },
      {
        title: "3.0 The Echo Danger",
        content: [
          "• **The Rite of Asking:** Nomadic harvesters must perform a quiet ritual of asking permission of the dead before picking, or the fruit turns to dry ash in their hand.",
          "• **The Echo:** Consuming too many berries triggers 'Soul-Rot'. The user's mind gets permanently overwritten by ancestral memories, causing them to forget their own identity and descend into historical madness."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ghost-teak",
    name: "Ghost-Teak",
    scientificName: "Tectona Spiritus",
    category: "flora",
    commonNames: ["Float-Wood"],
    role: "Primary construction material for Airship Hulls and Glider Frames",
    habitat: "The Crown-Layer (Dead & Petrified Forests)",
    description: "The bleached, bone-white skeletons of ancient trees that died but remain standing, possessing vacuum pockets that make the wood weigh almost nothing.",
    sections: [
      {
        title: "1.0 Biology & Vacuum Density",
        content: [
          "• **The Plant:** Skeletal remains of massive canopy trees that died centuries ago, dried and cured by the high-altitude sun.",
          "• **Vacuum Grain:** Over centuries of sun-bleaching, the sap evaporates completely, leaving hermetically sealed vacuum pockets inside the dense grain.",
          "• **Weightless Strength:** Possesses the tensile strength of steel but weighs almost nothing; a child can easily hoist a log the size of a telephone pole."
        ]
      },
      {
        title: "2.0 Industrial Utility",
        content: [
          "• **Aviation:** The premier timber for shaping lightweight airship gondolas, hulls, and glider frames.",
          "• **Void-Lutes:** Highly sought after by the Ants of the Canopy to carve hollow string instruments that resonate with a haunting, echo-rich acoustic profile."
        ]
      },
      {
        title: "3.0 Sky-Jacking Harvest Hazards",
        content: [
          "• **The Method:** Gliders fly up to the dead crown branches, secure heavy ropes, cut them loose with double-handed saws, and surf the falling weightless log down to cargo nets.",
          "• **The Risk:** Extreme wind hazards. If a sudden draft catches the sail-like surface of the weightless wood, it can drag the logger miles into the high stratosphere or smash them instantly into the main trunk."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "grave-root",
    name: "Grave-Root",
    category: "flora",
    commonNames: ["The Predator of the Ambush"],
    habitat: "Ground-Level Wilderness & Undergrowth",
    description: "A highly aggressive carnivorous plant that mimics petrified, dead timber and uses kinetic root networks to trap land travelers.",
    sections: [
      {
        title: "1.0 Mimicry & Seismic Sensing",
        content: [
          "• **The Mimicry:** Perfectly mimics the gnarled appearance of withered oak or petrified forest wood, remaining completely indistinguishable from normal trees.",
          "• **Seismic Network:** Spreads a wide underground network of shallow, highly sensitive root fibers that act as a biological seismograph, detecting the rhythmic vibrations of walking prey."
        ]
      },
      {
        title: "2.0 The Snare",
        content: [
          "• **Action:** When vibrations trigger the core node, the tree lashes out with subterranean, thorny vines. These coil around the victim's ankles, dragging them backward into a hollow, acid-lined crushing cavity in the main trunk."
        ]
      },
      {
        title: "3.0 Logistical Influence",
        content: [
          "• **Canopy Verticality:** The proliferation of Grave-Root in the lower wilderness is the main ecological driver behind the Hive Commonwealth's absolute reliance on airborne shipping, refusing to build roads on the dangerous forest floor."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "stone-root",
    name: "Stone-Root",
    scientificName: "Radix Petra",
    category: "flora",
    commonNames: ["Petrified Lumber"],
    habitat: "Sub-Canopy Deep Mines & Caves",
    description: "Fossilized mineral-wood streaked with quartz, retaining the flexibility of timber but acting completely fireproof.",
    sections: [
      {
        title: "1.0 Geology & Workability",
        content: [
          "• **Origin:** The fossilized root structures of ancestral titan trees that died millennia ago.",
          "• **Composition:** Streaked with crystalline quartz, yet uniquely retains the grain, split-planes, and easy workability of soft timber."
        ]
      },
      {
        title: "2.0 Industrial Utility",
        content: [
          "• **Caldera Foundries:** Because it is completely fireproof due to its mineral content, it is the only legal building material inside the explosivefoundries of the Iron Caldera.",
          "• **Sniper Stocks:** Prized by Tarsier snipers to carve heavy rifle stocks, as the stone-wood absorbs heavy recoil vibration and never warps in jungle humidity."
        ]
      },
      {
        title: "3.0 Mining Cave-ins",
        content: [
          "• **The Hazard:** Manis miners must chisel the root veins out of unstable, deep cave systems, risking sudden structural cave-ins and hitting pressurized pockets of toxic, highly explosive swamp gas."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "crimson-clove",
    name: "Crimson-Clove",
    scientificName: "Syzygium Anestheticum",
    category: "flora",
    commonNames: ["Numb-Spice"],
    habitat: "Mid-Canopy Scent-Gardens",
    description: "An aromatic spice tree whose deep-red buds produce a powerful nerve-numbing oil and serve as a status indicator among the Vulpines.",
    sections: [
      {
        title: "1.0 Biology & Anesthetic Essence",
        content: [
          "• **Structure:** A tall, flowering evergreen that produces bright red, nail-shaped buds emitting a powerful, spicy, metallic aroma.",
          "• **Nerve-Bane:** Packed with high concentrations of eugenol, acting as a potent, instant local anesthetic when chewed."
        ]
      },
      {
        title: "2.0 Preservation and Luxury",
        content: [
          "• **Preservative Oil:** The extracted clove oil is a miraculous preservative. Meat rubbed with it remains fresh and rot-free for months, even in humid tropical zones.",
          "• **Social Rank:** The Vulpines utilize complex scent profiles dominated by Crimson-Clove to establish political rank and designate nobility."
        ]
      },
      {
        title: "3.0 Scent-House Hazards",
        content: [
          "• **The Threat:** Handled strictly in sealed Scent-Houses. Prolonged skin contact with raw, unrefined oil causes permanent deadening of nerve endings and loss of tactile sensation, requiring harvesters to wear thick, oil-treated gloves."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "lith-weave",
    name: "Lith-Weave",
    scientificName: "Lichen lithos",
    category: "flora",
    commonNames: ["The Stone-Silk", "Summit-Silk", "Living Chainmail"],
    habitat: "Granite faces of the High Peaks above the cloud line",
    description: "A specialized rock-eating lichen woven into a soft fabric that instantly hardens on kinetic impact, turning blade strikes.",
    sections: [
      {
        title: "1.0 Lithovore Biology",
        content: [
          "• **Growth:** Lichen that grows on sheer granite cliffs. Microscopic root-tendrils dissolve rock quartz and mica to build its cellular structure.",
          "• **Seasonal Color:** Changes color based on solar UV and chaos-bleed exposure—light green in summer, deep lavender in winter when mineral density spikes."
        ]
      },
      {
        title: "2.0 The Fabric of War",
        content: [
          "• **Properties:** Once retted in hot mineral springs, spun wet, and soaked in Cloud-Ram sheep lanolin, it creates a flexible, soft-to-the-touch textile.",
          "• **Non-Newtonian Armor:** Hardens instantly on kinetic impact, acting as light chainmail that can easily turn steel blades or heavy shrapnel."
        ]
      },
      {
        title: "3.0 Dry-Rot Crystallization",
        content: [
          "• **The Flaw:** Requires constant hydration and oiling. In intense dry heat, the fibers crystallize, turning brittle and shattering like thin glass when struck.",
          "• **Water Hazard:** Highly dense; trying to swim while wearing Lith-Weave is an instant death sentence as it sinks immediately like stone."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "whisper-berry",
    name: "Whisper-Berry",
    scientificName: "Vitis Aeris",
    category: "flora",
    commonNames: ["Sparkle-Fruit"],
    habitat: "High-wind tunnels of the Mid-Canopy",
    description: "Delicate vine-berries that trap pressurized atmospheric gas inside their skins, fizzing intensely on the tongue.",
    sections: [
      {
        title: "1.0 Pressurized Biology",
        content: [
          "• **Structure:** Delicate vines trailing through high-altitude branch tunnels.",
          "• **Gas Trapping:** The skins of the translucent purple berries naturally capture pressurized sky-gases, causing the raw fruit to pop, crackle, and fizz intensely when eaten."
        ]
      },
      {
        title: "2.0 Canopy-Champagne & Luxury Delicacy",
        content: [
          "• **The Wine:** Fermented into 'Canopy-Champagne', requiring no yeast carbonation due to the natural gas.",
          "• **Status Delicacy:** Plucked fresh and sold at exorbitant prices to Avian royals who value the high-society fashion of 'eating air'."
        ]
      },
      {
        title: "3.0 High-Wind Hazards",
        content: [
          "• **The Harvest:** Simian harvesters must scale high, wind-swept gaps, risking being blown off the tree limbs. The fruit must be picked with absolute care; any rough handling causes the berries to pop in the harvest baskets, ruining the yield."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1537084642907-629340c7e5a4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "lunar-ghost-blooms",
    name: "Lunar Ghost Blooms",
    category: "flora",
    habitat: "Deep canyons, lava tubes, and cliff caves (Warm, Dry, and Pitch Black)",
    description: "Biological chaos-sponges lacking chlorophyll that feed on ambient Moon-Haze and act as batteries for magic feedback.",
    sections: [
      {
        title: "1.0 Anti-Photosynthesis & The Battery",
        content: [
          "• **Anti-Photosynthesis:** These pale, translucent stalks feed entirely on ambient Moon-Haze (Chaos feedback) rather than sunlight.",
          "• **Translucent Glow:** Their fungal-orchid heads glow faintly with a purple aura during the high-energy phases of the moon.",
          "• **The Mutation Cloud:** Because they store raw chaos, they cannot be burned or cleared. Setting a field of Ghost Flowers on fire releases the stored feedback as a radioactive, highly mutagenic cloud, creating a biological disaster zone."
        ]
      },
      {
        title: "2.0 The Desert Harvest",
        content: [
          "• **Wilt Stasis:** The blooms instantly discharge and rot if exposed to direct sun or humidity.",
          "• **Cactus-Kin Stasis:** Smugglers of the Dust-Husk Riders hollow out the water-sacs of their giant Cactus-Kin mounts, utilizing the cool, dry, dark interior of the living cactus as a perfect stasis chamber to transport the fragile flowers."
        ]
      },
      {
        title: "3.0 Medicine & Vice Derivatives",
        content: [
          "• **Aether-Clear:** Fermented with Ozone-Milk by the Quill-Kin (Porcupines) to create the only known medicine that treats Corruption Sickness and halts chaos mutations.",
          "• **Void-Cream:** Processed into a cosmetic cream that absorbs skin age and wrinkles, but overuse triggers the 'Porcelain Curse'—turning the skin translucent and completely freezing facial expressions like a smooth doll.",
          "• **The 4-Year Seed:** The flower seeds only once every four years, producing a powerful hallucinogenic seed that lets users visualize the mathematical seals of the world."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ichor-honey",
    name: "Ichor-Honey & Hive Exiles",
    category: "alchemy",
    role: "Highly Controlled Narcotic & Illicit Commodity",
    habitat: "Treacherous river canyons, foggy cliffsides, and the margins of the Hive Commonwealth",
    description: "A dark, highly illegal black-market narcotic produced by aggressive giant bees feeding on specialized cliff wildflowers.",
    sections: [
      {
        title: "1.0 The Outcast Society of Hive Exiles",
        content: [
          "• **Strategic Monopoly:** The Hive Exiles maintain a vertically integrated monopoly on raw Ichor-Honey. They are outcasts who fled or were cast out from the Hive Commonwealth due to two congenital conditions:",
          "  - *Disconnected from Hive Mind:* Born without the collective psionic link, making them individualists.",
          "  - *Inherent Magic Powers:* Outcast magic-wielders who are the *only ones* capable of harvesting from the deadly, aggressive swarms."
        ]
      },
      {
        title: "2.0 The Narcotic & Symbiotic Loop",
        content: [
          "• **Symbiotic Trap:** Created when exceptionally aggressive giant bees feed on a rare wildflower growing only on high vertical cliffsides and drink mineral-rich river water.",
          "• **Bee Addiction:** The bees are highly addicted to their own narcotic-infused honey, keeping the swarm bound permanently to the cliffside hives.",
          "• **Potency:** A single drop, diluted in alcohol, is enough to completely paralyze a person. Raw honey can be absorbed directly through the skin, presenting massive handling risks."
        ]
      },
      {
        title: "3.0 Harvesting & Smuggling Logistics",
        content: [
          "• **Honey-Poachers:** Exiles utilize their natural wings and heavy, sting-proof bug armor to dangle over cliffs and harvest the hives.",
          "• **Smuggling Supply Chain:** A layered smuggling ring designed to isolate the Exiles. Smugglers barter food and supplies for the raw honey.",
          "• **Cut-Masters:** Elite underworld chemists who handle the dangerous dilution of the raw honey, keeping the highly profitable final processing concentrated in few hands."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "litho-horrors",
    name: "The Litho-Horrors & Slag-Worms",
    category: "alchemy",
    habitat: "Abyssal canyons and deep tectonic fractures",
    description: "Subterranean micro-lithovores that hyper-mutate into massive, stone-encrusted behemoths when exposed to the core's chaos-bleed.",
    sections: [
      {
        title: "1.0 Core-Spawns (Biology of the Abyss)",
        content: [
          "• **Biological Origin:** Not demons or spirits, but micro-lithovores (deep-crust microbes and nematodes) exposed to leaking tectonic chaos-bleed.",
          "• **Hyper-Mutation:** The chaos-bleed triggers explosive biological growth, turning a microscopic worm into a multi-ton behemoth in days.",
          "• **Slag Physiology:** Their bodies incorporate surrounding rocks. They excrete boiling molten slag and raw dragonstone to construct thick, jagged exoskeletons."
        ]
      },
      {
        title: "2.0 Slag-Worms (The Deep Borers)",
        content: [
          "• **The Borers:** Massive, segmented annelids lacking eyes or faces, featuring diamond-hard grinding maws. Their segments glow with raw volcanic magma.",
          "• **Behavior:** Swim through molten rock, drawn to the heavy steel vibrations of Drop-Corp mining winches, which they view as prey."
        ]
      },
      {
        title: "3.0 The Toothpaste Effect (Abyssal Blowout)",
        content: [
          "• **Tectonic Shifting:** The deep currents of Ostraka warp the geography, causing giant canyon cracks to suddenly snap shut.",
          "• **Hydraulic Press:** The closing canyon acts as a colossal hydraulic press, squeezing the superheated magma-worms upward through fissures and violently ejecting them onto the surface like toothpaste from a tube.",
          "• **The Volcanic Rain:** Rim-towns and mining camps are subjected to a sudden, apocalyptic rain of giant, thrashing, molten slag-worms falling from the heavens."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "night-nectar",
    name: "Night-Nectar & Omen-Dust",
    category: "alchemy",
    habitat: "Arid Shatterlands & Desert Caves",
    description: "Highly restricted alchemical substances synthesized by sentient plants and dried into foresight-granting powders.",
    sections: [
      {
        title: "1.0 Night-Nectar & Starlight Synthesis",
        content: [
          "• **The Source:** Sentient botanical entities known as the Moon-Flower Kin produce a glowing, dense, hallucinogenic nectar via starlight synthesis.",
          "• **Trinity of Silence:** The Moon-Flower Kin participate in a non-verbal telepathic communion with the local Yucca-Kin and Cactus-Kin.",
          "• **Sensing Foresight:** Ingesting Night-Nectar enhances sensory intuition (the Omen alignment), giving airship pilots brief, high-precision glimpses of incoming storm turbulence."
        ]
      },
      {
        title: "2.0 Omen-Dust",
        content: [
          "• **The Underworld Cut:** Smugglers dry the nectar into a powder and cut it with crushed, inactive Blackstone to extend supply.",
          "• **The Gamble:** Gives immediate split-second precognition, highly popular for gambling and dodging strikes.",
          "• **The Blackstone Rot:** Blackstone contamination can distort the visions, causing users to confidently act on completely false future timelines."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ozone-milk",
    name: "Ozone-Milk",
    category: "alchemy",
    role: "Static Stimulant & Bio-Galvanic Foodstuff",
    habitat: "High Altitude Static Currents",
    description: "A glowing, blue-tinged static-charged milk harvested from floating Sky-Grazers by the Cloud-Harrier fleets.",
    sections: [
      {
        title: "1.0 Raw Usage: The Baker's Lightning",
        content: [
          "• **Thunder Buns:** Used as a static-electric leavening agent, causing pastries to rise and expand explosively in the ovens.",
          "• **Labor Stimulant:** Drunk by miners and dockworkers to receive a massive, clean galvanic energy boost without a drug crash.",
          "• **Static Bloat:** Excessive consumption causes pressurized static gas build-up, resulting in loud, lightning-cracking 'Static Burps' to ground the body charge."
        ]
      },
      {
        title: "2.0 Aether-Clear Fermentation",
        content: [
          "• **The Recipe:** Fermented with Ghost Flowers by the Quill-Kin porcupines.",
          "• **The Cure:** Halts the physical progress of Corruption Sickness and clears the mind of magical exposure fog."
        ]
      },
      {
        title: "3.0 The Grazer-Gate & Flight Navigation",
        content: [
          "• **Laminar Navigation:** Sky-Grazers follow the pressure streams of the Chaos Zones. When they enter, it means the flow is laminar (stable); when they turn back, it means turbulence is incoming.",
          "• **Pilots' Rule:** 'If the Herd goes in, the door is open. If the Herd turns, you turn.'"
        ]
      },
      {
        title: "4.0 Shadow Week Super-Herds",
        content: [
          "• **Migration:** During the absolute magic silence of Shadow Week, millions of Grazers congregate in massive, slow-moving floating herds over the stable Heartlands, creating a massive, blockading shipping hazard."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "fungal-alloy",
    name: "Fungal Alloy & The Hushed",
    category: "alchemy",
    role: "Chaos-Shielding Structural Grafting",
    habitat: "Subterranean Mushroom-folk Chambers of the Reliance",
    description: "A living metal alloy grown from the communal decomposition of the Reliance mushroom-folk, used to cure Grey Wardens.",
    sections: [
      {
        title: "1.0 Growing the Fungal Alloy",
        content: [
          "• **Origin:** A completely chaos-immune structural material grown directly from the mycelium bodies of the subterranean Reliance.",
          "• **The Ritual of Sporing:** Volunteer breeders are buried alive inside decomposition tombs alongside a decay-affected metal rod. Their decomposing organic matter merges with the metallic grains over centuries, forging the living alloy.",
          "• **The Cost:** The sporing process permanently consumes and wipes all memories and knowledge of the volunteering individual."
        ]
      },
      {
        title: "2.0 The Hushed",
        content: [
          "• **Grey Warden Grafting:** Used to replace the corrupted, rotting copper Sigil-Threads inside the bodies of mad Grey Wardens.",
          "• **Identity Erasure:** While the alloy halts the mental rot, the procedure permanently wipes the Warden's entire identity and personality.",
          "• **The Gardeners:** These amnesiac, silent survivors are known as 'The Hushed', spending their remaining centuries peacefully tending the deep mycelium gardens."
        ]
      }
    ],
    imgUrl: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=600&auto=format&fit=crop"
  }
];
