import { Chapter, Faction, MapEvent } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "The Primordial Covenant: The Ancient Era and the Dominion",
    era: "Volume II: Ancient Era & The Dominion",
    location: "The Orchards of Sacred Geometry",
    content: [
      `                       [ GENESIS & PRIMORDIAL ARCHITECTURE ]
                                         │
                                         ▼
                            [ THE CELestial CLOCKWORK ]
                    (Intricate engine stabilizing the mortal plane)
                                         │
        ┌────────────────────────────────┴────────────────────────────────┐
        ▼ (Physical Domains)                                              ▼ (Metaphysical Domains)
[ NEXUS, MASS, MOTUS, FLUX, VITA, ORDO ]                       [ RATIO, LUX, OMEN, AURA, LEX, ANUMIS ]
        │                                                                 │
        └────────────────────────────────┬────────────────────────────────┘
                                         ▼
                             [ THE 12 primordial biomes ]
                     (Perfect ecosystems stewarded by the Fae)`,
      `### 1.0 The Primordial Covenant: The Celestial Clockwork`,
      `Before the sky was fractured, and long before the violent grinding of steam-driven boilers filled the canyons, reality existed as a flawless, stable masterpiece of balanced architecture [206]. This era of absolute universal stability was governed by **The Celestial Clockwork**—a physical, non-metaphorical framework of gears and constants that anchored the mortal plane, keeping the raw, unshaped forces of the primordial expanse at bay [207].`,
      `#### 1.1 The Prime Divinity and the Sacrificial Spark`,
      `In the silent void before time, the **Prime Divinity** awoke within the boundless, unformed expanse [207]. Seeking to manifest a focused, filtered expression of its own infinite consciousness, this great entity labored across untold eons, shaping and molding the chaotic primordial matter into a series of massive, interconnected cosmic engines [207].`,
      `As the grand design neared its completion, the Divinity, weakened and exhausted by the magnitude of its creation, chose to discharge its remaining essence in a singular, supreme sacrifice [207]. This divine discharge acted as the catalyst spark that initiated the motion of the universe [207]. The first great cosmic gear began to turn, pushing its neighbors in a predictable, synchronized progression [207]. As the mechanical network reached full operational speed, the **Twelve Powers of Creation** burst forth simultaneously across the cosmos—projected like a perfect rainbow splitting from white light through a crystalline prism [207].`,
      `#### 1.2 The Symmetrical Domains`,
      `The Celestial Clockwork established a perfect, symmetrical distribution of cosmic forces [1]. The architecture of reality was anchored by twelve foundational forces, evenly divided into six physical and six metaphysical domains [84]:`,
      `*   **The Physical Domains:**`,
      `    *   **Mass:** The foundational anchor of reality, governing physical weight, density, and the crushing pull of gravity that holds the world fast [330].`,
      `    *   **Ordo:** The unyielding lattice of existence, enforcing eternal stasis, structural integrity, and absolute resistance against entropy [330].`,
      `    *   **Motus:** The dominion of kinetic grace, dictating velocity, swift motion, and the rapid heartbeat of the physical realm [330].`,
      `    *   **Flux:** The fluid breath between forms, guiding the shifting states of matter and the seamless dissolution of boundaries [330].`,
      `    *   **Vita:** The raw, chaotic spark of biology, acting as the teeming, relentless directive that coaxes life from the barren earth [330].`,
      `    *   **Nexus:** The unbreakable bond of matter, granting absolute fortitude, atomic stability, and unyielding density to the physical world [330].`,
      `*   **The Metaphysical Domains:**`,
      `    *   **Ratio:** The cold, perfect geometry and celestial constants that calculate and maintain the grand equations of the heavens [330].`,
      `    *   **Lux:** The illuminating truth of perception, bending light to reveal the hidden depths of reality and banish the shadows [330].`,
      `    *   **Omen:** The subtle weave of destiny, pulling upon the threads of fate, predicting weaknesses, and guiding the inevitable flow of the future [330].`,
      `    *   **Aura:** The emotional resonance of the soul, dictating harmony, peace, and the spiritual frequency of all living things [330].`,
      `    *   **Lex:** The absolute voice of cosmic law, enforcing divine command and hierarchical will upon the fabric of existence [330].`,
      `    *   **Anumis:** The primordial blueprint of creation, holding the ancient lore, deep knowledge, and fundamental truths of the universe [330].`,
      `---`,
      `### 2.0 The Fae Ascendancy and the Twelve Primordial Biomes`,
      `From the flawless harmony of this cosmic calibration, the world's first and most powerful mortal race was born: **The Fae** [328]. Their connection to the Twelve Powers was not a product of rigorous study, magical ritual, or artificial extraction; it was an innate, effortless state of being [329]. Luminous and immortal, the Fae did not wield power to subjugate—they existed in concert with it, acting as living conduits for the perfect output of the Celestial Clockwork [329, 523].`,
      `#### 2.1 The Solar Covenant`,
      `During this golden era, the gods walked the earth as friends and kindred spirits to the Fae [329]. To ensure his chosen people would always have a sun, a local deity bound his very essence to his star, becoming the Sun itself, eternal and undying [363]. In doing so, he left two landmarks behind: his discarded eye became **Erranith** (which hung inertly in the deep sky), and his discarded physical remains became the inert dwarf planet **Cruorbus** [363].`,
      `                          [ THE SUN-GOD'S COVENANT ]
                                      │
                     ┌────────────────┴────────────────┐
                     ▼                                 ▼
         [ THE UNDYING SUN ]                    [ SACRIFICED REMAINS ]
    (God bound to his own star)                 • Eye becomes ERRANITH
                                                • Corpse becomes CRUORBUS`,
      `#### 2.2 The Twelve Primordial Biomes`,
      `Through the Fae's innate resonance with the powers of creation, Ostraka blossomed into twelve stable, idealized, and geologically static ecosystems, each stewarded by Fae elders [90]:`,
      `1.  **The Gravity Spires (Nexus Biome):** A high-tension landscape of smooth, towering obsidian pillars leaning toward one another in perfect magnetic and gravitational balance [90]. The Fae of Nexus managed these structural bonds, ensuring mountains, continental crusts, and seas remained in their assigned coordinates [115].`,
      `2.  **The Unyielding Foundation (Mass Biome):** A geologically dense region of "Stone-Oaks" with lead-dense bark where soil erosion was physically impossible [90]. The Fae here reinforced the density of matter, ensuring the continental crust remained thick, stable, and immune to tectonic collapse.`,
      `3.  **The Kinetic Plains (Motus Biome):** A high-velocity grassland where the trees vibrated with kinetic energy, creating a melodic, rhythmic shimmy that regulated the velocity of global wind currents and the change of seasonal phases [90].`,
      `4.  **The Shifting Mistlands (Flux Biome):** A delta of transformation featuring semi-liquid "Mirror Groves" where trees and waters constantly shifted states, seamlessly guiding the physical metamorphosis of developing species [90].`,
      `5.  **The Healing Cradle (Vita Biome):** A hyper-vibrant jungle thick with glowing mosses, warm geothermal waters, and medicinal pollens that instantly repaired cellular damage, serving as the primary nursery of Ostraka [90].`,
      `6.  **The Eternal Sanctuary (Lex Biome):** A silent, crystalline cathedral of geometric, translucent, completely immovable trees that guarded the fundamental, unbending laws of reality and universal hierarchy [90].`,
      `7.  **The Silver-Leaf Archives (Ratio Biome):** A living library where trees possessed silver bark and leaves that functioned like vellum pages, pulsing with arcane blue light to psychically record and store Ostraka's history [90].`,
      `8.  **The Orchards of Sacred Geometry (Ordo Biome):** A landscape of absolute, flawless symmetry where every branch, leaf-vein, and river fork followed perfect geometric angles to apply logical order and prevent natural disasters [90].`,
      `9.  **The Prism Heights (Lux Biome):** High-altitude, sheer cliffs of crystal-veined stone where "Prism-Pines" refracted sunlight and starlight into thousands of distinct colors, guiding the Sun and moon on their correct paths [90].`,
      `10.  **The Premonition Willows (Omen Biome):** A sensitive, dark-wood forest whose leaves turned inward or changed color long before a storm, volcanic eruption, or environmental shift occurred, acting as a natural early warning system [90].`,
      `11.  **The Gilded Vales (Aura Biome):** A tranquil, shimmering glade that projected a continuous field of profound emotional harmony, rendering violent conflict physically impossible and serving as the primary assembly ground for global diplomacy [90].`,
      `12.  **The Echoing Steppes (Anumis Biome):** A spectral, white-grass steppe where shadowless white trees carried the vocal frequencies of the past, anchoring the spirits of the departed and preserving ancient wisdom [90].`,
      `---`,
      `### 3.0 The Awakening and Mentorship of Man`,
      `From this perfectly balanced wilderness arose the twelve fledgling species of humanity [332]. They awakened as pure, untainted human children of the Celestial Clockwork, with each of the twelve tribes appearing within their respective primordial biome [332]:`,
      `*   **The Tribe of Mass:** Awakened in the Unyielding Foundation [332].`,
      `*   **The Tribe of Ordo:** Awakened in the Orchards of Sacred Geometry [332].`,
      `*   **The Tribe of Motus:** Awakened in the Kinetic Plains [332].`,
      `*   **The Tribe of Flux:** Nurtured in the Shifting Mistlands [332].`,
      `*   **The Tribe of Vita:** Born in the Healing Cradle as the world's first gardeners [332].`,
      `*   **The Tribe of Nexus:** Formed in the Gravity Spires [332].`,
      `*   **The Tribe of Ratio:** Awakened as the early stewards of the Silver-Leaf Archives [332].`,
      `*   **The Tribe of Lux:** Awakened in the Prism Heights [332].`,
      `*   **The Tribe of Omen:** Nurtured in the Premonition Willows [332].`,
      `*   **The Tribe of Aura:** Raised in the Gilded Vales [332].`,
      `*   **The Tribe of Lex:** Awakened in the Eternal Sanctuary [332].`,
      `*   **The Tribe of Anumis:** Born in the Echoing Steppes [332].`,
      `#### 3.1 The Selfless Shepherds`,
      `Recognizing their duty to the universal equilibrium, the Fae stepped into the role of selfless mentors and guardians [333]. They offered their wisdom as a key to harmony, not a leash of subjugation [333]. For centuries, the Fae patiently taught the human tribes the secrets of the earth: how to coax nourishment from the soil, how to harness the gentle flow of the rivers, and how to read the language of the stars to maintain a stable, self-sustaining existence [333].`,
      `---`,
      `### 4.0 The Seeds of Hubris and the First Wars`,
      `As humanity grew in number and strength, the harmonious relationship between the mentors and their students began to fracture [333]. Because humans possessed a short, fast-paced life cycle, they viewed time and the universe through a lens of urgency [391]. They were in a perpetual hurry, operating under the belief that *more* was always better and that rapid consumption was a virtue [392].`,
      `                     [ THE CYCLE OF HUBRIS ]
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
[ FROM APPRECIATION ]    [ BRUTE-FORCE SORCERY ]  [ THE GREAT BARRIER ]
  To aggressive,           • Crude, rapid-use       • Fae weave Great Ward
  resource-driven            spells.                  to protect Groves.
  individualism.           • Disregarded cycles     • Man views Ward as
  Hoarded metal secrets.     of causality.            unforgivable suppression.`,
      `#### 4.1 From Appreciation to Acquisition`,
      `The communal sharing of resources championed by the Fae waned, replaced by an increasingly aggressive individualism [333]:`,
      `*   **The Theft of Streams:** Where the Fae taught them to use a single stream to irrigate a field, ambitious men diverted multiple, depleting neighboring ecosystems to hoard resources [334].`,
      `*   **The Schism of Metals:** The tribe that was taught the Fae’s secrets of metal refinement hoarded the knowledge, keeping it secret from the other eleven tribes to establish a burgeoning sense of military and economic superiority [334].`,
      `*   **The Dismissal of Ebb and Flow:** The ancient, cyclical magic of the Fae was dismissed as slow and inefficient [335]. Humans developed crude, violent forms of sorcery rooted in brute force and rapid consumption, designed for immediate gratification rather than long-term sustainment [335].`,
      `#### 4.2 The Ultimate Offense`,
      `Mankind began constructing colossal cities that mocked and destroyed the natural biomes in which they sat [335]. Finally, they demanded that the Fae hand over the secret of true immortality, claiming it was their inherent right as the self-declared culmination of the grand design [335].`,
      `#### 4.3 The Great Ward and the First Wars of Resource and Pride`,
      `In response to this rapid descent, the Fae began to withhold the deepest secrets of reality, sadly sealing away the gates to the most powerful magics [336]. Humanity interpreted this act of protection as fear [336]. To protect the twelve Sacred Groves from human expansion, the Fae took one final, desperate action: they wove a shimmering, sky-high magical boundary—**The Great Ward**—around their sanctuaries [337].`,
      `The Great Ward immediately catalyzed disaster [337]. Humanity viewed the barrier as an act of war, a suppression denying them their divine birthright [337]. Trapped by the barrier’s limitations, the fragile alliances between the twelve human tribes snapped [337]. Refusing to cooperate, they horded their unique secrets and sought to steal those of their neighbors, igniting **The First Wars of Resource and Pride** [337]:`,
      `*   **The War of the Irrigated Coast:** The species of the great river systems, seeing their expansion curtailed, clashed violently over the finite water flow [337]. The metalworking tribe forged the first true armies, using their hoarded metallurgy secrets to manufacture weapons of war instead of tools for growth [337].`,
      `*   **The Great Schism of Knowledge:** Stronger tribes launched brutal campaigns of conquest to physically seize the unique Fae secrets held by weaker tribes [337].`,
      `*   **The Descent into Blood-Magic:** To sustain their massive armies and rapidly expanding cities, humans resorted to crude, force-based sorceries fueled by the rapid consumption of mineral resources, raw life-force, and eventually, the very souls of their conquered rivals [337].`,
      `---`,
      `### 5.0 The Rise of the Unified Dominion`,
      `Out of the blood-soaked mayhem of perpetual war, twelve ruthless warlords and sorcerer-kings emerged as the undisputed masters of their respective peoples [338]. Mutual annihilation loomed, and the war-torn land was bled dry [338, 345]. Realizing that their infighting was exhausting their power and fulfilling the Fae’s expectation of their self-destruction, the twelve warlords met upon a large crag before the central and grandest of the Sacred Groves: **The Crag of Final Judgement** [338].`,
      `The meeting was orchestrated by **Kyros, the Whisperer** (later known as the Architect), a master of absolute logic who had survived by ruthlessly consuming the magical and material wealth of his neighbors [338]. Kyros presented the other eleven warlords with a cold, absolute ultimatum: *"We die tomorrow in service of the Fae's fear, or we unite to enslave the world together. There is no other path to mastery."* [338]`,
      `                     [ THE CRAG OF FINAL JUDGEMENT ]
                                    │
                                    ▼
                [ THE TWELVE OATHS OF IRON AND BLOOD ]
         • Cessation of all Magistar-on-Magistar hostilities.
         • Pooling of all twelve hoarded Fae secrets.
         • Rebranding the Fae as oppressors and ward as prison.`,
      `#### 5.1 The Twelve Oaths of Iron and Blood`,
      `Coerced by the logic of combined, focused power, the twelve warlords swore the **Twelve Oaths of Iron and Blood** [338]. They ceased all Magistar-on-Magistar hostilities, pooled all twelve stolen Fae secrets into a single, impenetrable vault, and declared themselves **The Twelve Magistars**—the supreme, divine rulers of the newly formed **Unified Dominion** [338].`,
      `With their combined, tyrannical power, the Magistars systematically crushed the last vestiges of human resistance, consolidating all twelve species under a single, highly efficient, and ruthless authority [338, 365]. The Fae's guardianship was branded as a prison, and the Great Ward was targeted for destruction [338].`,
      `---`,
      `### 6.0 The Spires of Stasis and the Flesh-Lathes`,
      `The twelve Magistars realized that amassing the astronomical energy required to shatter the Fae's Great Ward would take centuries—far longer than their natural, mortal lifespans [340]. To prevent their death and the inevitable succession wars that would follow, the Magistars twisted the Fae’s lessons on Life, Death, and Time into a horrific, self-serving sorcery: **The Ritual of the Timeless Core** [340].`,
      `                         [ SPIRES OF STASIS CYCLE ]
                                      │
                     ┌────────────────┴────────────────┐
                     ▼                                 ▼
           [ SLEEPING MAGISTARS ]              [ THE WAKING TYRANT ]
          • Eleven souls held in              • One rules for an entire age.
            stasis inside the                 • Manages the blood sacrifice.
            Preweis-Metal Spires.             • Oversees the war machine.
                     │                                 │
                     └────────────────┬────────────────┘
                                      ▼
                        [ SPECially bred HOSTS ]
               (Soul transferred to new host when flesh fails)`,
      `#### 6.1 The Spires of Stasis`,
      `The Magistars constructed twelve colossal spires of precious metals across the Dominion to act as anchors for their souls and magical power [340]. They established a rigid, generational cycle of rule: while eleven Magistars were placed into deep stasis within the spires, one "waking tyrant" stayed awake to rule the Dominion for an entire age [340].`,
      `The waking tyrant was charged with managing the massive blood sacrifice requirements, overseeing the war machine, and growing the armies [340]. When the waking tyrant’s physical body grew weak and unfixable, they performed the ritual to transfer their soul into a specially bred host, placing themselves into stasis while a successor awoke from their spire to take the reins of the empire [340]. This cycle was repeated for several generations, maintaining a single, unbroken tyrannical consciousness at the head of the world [340].`,
      `#### 6.2 The Flesh-Lathes: Re-Engineering Humanity`,
      `To cultivate a highly specialized, magic-sensitive workforce and army, the Magistars turned captive cities into massive breeding farms [340]. Inside the terrifying biomantic chambers known as **The Flesh-Lathes**, the twelve pure human lineages were systematically broken, warped, and genetically re-engineered [100].`,
      `Each lineage had a specific primordial power burned into their biology [100]. This cruel, systematic modification resulted in the **complete extinction of the pure human form**, leaving behind twelve highly warped, specialized lineages to serve as living weapons for the Dominion [100]:`,
      `| Lineage / Species | Warlord Patron | Primordial School | Biological Modification & Societal Purpose |
| :--- | :--- | :--- | :--- |
| **Mass-Touched** | Grom (Tiraton) | **Mass** (Might) | Twisted into "immovable men of stone" with lead-dense bones, bred to endure the crushing gravity of deep-core mining [100]. |
| **Ordo-Touched** | Isolde (Stagus) | **Ordo** (Endurance) | Engineered with hyper-dense cellular structures to survive absolute zero and perpetual siege without requiring rest [100]. |
| **Motus-Touched** | Anya (Vecelo) | **Motus** (Reflex) | Bred for impossible, light-speed velocity and extreme twitch-responses to serve as vanguard shock troops [100]. |
| **Flux-Touched** | Leoric (Aurgenas) | **Flux** (Finesse) | Warped into hyper-flexible, shifting forms capable of liquid grace and the ability to slip through solid boundaries [100]. |
| **Vita-Touched** | Sorel (Gavusrix) | **Vita** (Biomancy) | Subjected to cancerous biomancy, bred to survive extreme plague, toxins, and the environment of biological labs [100]. |
| **Nexus-Touched** | Vahn (Carulkem) | **Nexus** (Fortitude) | Forged in thermal rage with high-tension muscle fibers to withstand the absolute heat of the weapon foundries [100]. |
| **Ratio-Touched** | Kyros (Metrion) | **Ratio** (Logic) | Stripped of all emotion; their bodies were fractured into slender, multi-jointed, four-armed parodies of men to execute complex calculations [100]. |
| **Lux-Touched** | Rictus (Opecten) | **Lux** (Awareness) | Warped with luminous, reflective skin and all-seeing, compound vision to act as the eyes of the ultimate surveillance state [100]. |
| **Omen-Touched** | Lyra (Termhill) | **Omen** (Intuition) | Twisted with hyper-sensitive nervous systems to navigate pitch darkness and sense the unseen future to hunt down rebels [100]. |
| **Aura-Touched** | Malaki (Virantor) | **Aura** (Influence) | Bred to radiate intoxicating emotional frequencies, serving as beautiful, dominating wardens of the enslaved masses [100]. |
| **Lex-Touched** | Zeila (Tyrustis) | **Lex** (Willpower) | Bred with absolute pack-dominance, unyielding will, and rigid hierarchy to serve as unbreaking commanders of the slave armies [100]. |
| **Anumis-Touched** | Eldra (Lophex) | **Anumis** (Spirit) | Mutated into tiny, skittering, secret-hoarding specialists who could scurry unnoticed through hidden cracks to steal lore [100]. |`,
      `This was the height of the Unified Dominion: a world bled dry, its soil scorched by the residue of conflicting cosmic energies, and its entire population transformed into a living, bio-engineered engine designed for a single, apocalyptic purpose—the unmaking of creation [345, 365].`,
      `---`,
      `### 7.0 The Shattering of the Wards and the Fae Exodus`,
      `To amass the chaotic energy required to tear down the Fae's Great Ward, the Magistars executed their most heinous masterstroke: the corrupting of the Fae's own trusted advisor, **Sh'lar** [323]. Sh'lar, obsessed with the immediate efficiency and raw power of human sorcery, was lured into the Magistars' inner circle, where she betrayed her kin [323]. She taught the twelve sorcerer-kings how to bypass Fae wards and circumvent the universal laws of conservation using the Thirteenth Power of Primordial Chaos [323].`,
      `                      [ THE CRASH OF THE GREAT WARD ]
                      • Sh'lar betrays her kin and teaches Chaos.
                      • Magistars bypass defensive seals.
                                     │
                                     ▼
                      [ THE SUNG-MATE SACRIFICIAL MILLS ]
                      • Wards crash; Dominion legions breach groves.
                      • Fae captured and siphoned in soul-lathes.
                                     │
                                     ▼
                      [ THE REALITY-PORTAL CONVERGENT RIFT ]
                      • Remaining Fae open a massive cosmic gate.
                      • Exodus of millions to the moon Erranith.`,
      `#### 7.1 The Great Fae Sacrifice & Chaos Power Harvest`,
      `With the wards shattered, the Dominion's engineered legions poured into the twelve primordial biomes, capturing millions of the defenseless, immortal Fae [323]. The Magistars constructed specialized soul-siphoning altars across Ostraka, where they systematically slaughtered and sacrificed the Fae [323]. By harvesting and compressing the pure, immortal essences of Fae souls, the Magistars successfully generated high-capacity chaos power, which they stored inside their spires to fuel their ultimate ascension to godhood [323].`,
      `#### 7.2 The Exodus Portal to Erranith`,
      `Faced with systematic extermination and the extraction of their very souls, the surviving Fae elders gathered at the world's edge to coordinate a final, desperate flight [324]. Pooling their remaining pure essence, they tore open a massive, reality-bending portal—a shimmering celestial rift linking Ostraka to the frozen, cavernous phantom moon, **Erranith** [324].`,
      `Millions of Fae walked through this portal, escaping the physical plane of Ostraka entirely to seek asylum in the sterile subterranean tunnels of the Ghost Moon [324]. Once the last survivor was ushered through, the elders severed the rift, leaving Ostraka's surface completely stripped of Fae and leaving the Magistars with a burning, depleted world powered solely by stolen soul-energy [324].`
    ],
    audioMood: "sky_cities",
    soundscapeDescription: "A rhythmic mechanical ticking layered with airy, wind-like flute frequencies.",
    visualType: "spires",
    imgUrl: "/colossal_gears_spinning_over_world.jpeg"
  },
  {
    id: 2,
    title: "The War of the Gods and the Icosahedral Network",
    era: "Volume II: The Divine War & First Wardens",
    location: "The Crag of Final Judgement",
    content: [
      `                       [ THE ICOSAHEDRAL SYSTEM SCHEMA ]
                                       ▲
                                      / \\
                                     /   \\
                                    /     \\
                                   /       \\
                                  /         \\
                                 /___________\\
                                 \\           /
                                  \\         /
                                   \\       /
                                    \\     /
                                     \\   /
                                      \\ /
                                       ▼
             [ 12 VERTICES (GROVES) ── 30 EDGES (LEYLINES) ── 20 FACES (PLATES) ]`,
      `### 1.0 The Quiet Ash of Ostraka`,
      `Following the Fae Exodus to Erranith, an oppressive, suffocating silence settled over Ostraka [180]. The surface of the world, once vibrating with the twelve primordial biomes, was left completely stripped of Fae guardianship [180]. The majestic, living Silver-Leaf Archives curled and withered into gray ash, and the Kinetic Plains ground to a terrifying, static halt, causing local weather patterns to collapse into dead air and toxic smog.`,
      `#### 1.1 The Siphon Spire Overload`,
      `With no living Fae remaining to cushion the magical feedback, the twelve massive precious-metal spires constructed by the Magistars began to overheat [340]. Siphoned soul-energy run wild, vibrating at frequencies that warped physical laws [340]. In the Unyielding Foundation, lead-heavy forests fused into black void-glass; in the Prism Heights, light itself decayed into blinding radioactive haze, threatening to vitrify the remaining enslaved, warped human lineages [340].`,
      `#### 1.2 The Silent Call and Celestial Decelerator`,
      `The high-tension cosmic frequency emitted by this chaotic feedback crossed the starry void, echoing through the high celestial domains [180]. Breaking their sacred oaths of absolute non-interference in mortal affairs, the **Elder Gods**—the weavers of the original Celestial Clockwork—mobilized their divine hosts [180]. Seeing their perfect planetary engine being burned as fuel by twelve arrogant, mutated mortals, they descended to dismantle the Dominion.`,
      `---`,
      `### 2.0 The Intervention of the Gods and the Divine War`,
      `The final age of the Unified Dominion culminated in the generation-long cataclysm known as the **War of the Gods** [180]. The sky burned crimson as the divine hosts clashed with the Dominion's engineered armies. The Magistars, refusing to surrender their stolen godhood, performed a final, forbidden blood-ascension ritual [180]. Tapping directly into the raw, unrefined chaos of the planet's core, they mutated themselves into terrifying, mountain-sized multi-headed dragons [180]. In their final acts of spite, they violently tore a massive fracture through the central gears of the Celestial Clockwork, breaking the mechanical constants of Ostraka's orbit and causing the planet to drift toward the freezing void [180].`,
      `#### 2.1 The Captains' Betrayal`,
      `The absolute annihilation of all mortal life loomed. Sickened by the endless slaughter and the suicidal madness of their dragon-masters, twelve high-ranking military captains, representing each of the warped human lineages, chose to break their blood-oaths [180]. These **Twelve Traitor Captains** organized a massive, clandestine underground rebellion, defecting directly to the Elder Gods [180]. They exposed the secret weaknesses of the capital spires, provided the gods with the sigil-coordinates of the dragons' core chambers, and led the final, desperate charge against their former masters [180].`,
      `#### 2.2 The Eternal Sacrifice of the Gods`,
      `Even with the Captains' betrayal, the damage to Ostraka's mechanical core was too severe [180]. As the planet began to tear apart, its oceans boiling into space, the Elder Gods realized that only an infinite, self-sustaining loop could stabilize Ostraka [180]. In a supreme act of compassion, the gods voluntarily dissolved their physical and immortal forms, merging their divine essences directly into Ostraka's broken bedrock [180]. The youngest deity, **The Engineer**, drag-shackled the twelve mutated Magistar dragons into deep subterranean cells beneath the twelve Sacred Groves [180]. As his final breath left him, the Engineer petrified his own massive form into the central mountain range, anchoring the seals forever [180].`,
      `---`,
      `### 3.0 The Icosahedral Containment Network`,
      `To manage the leaking energy from the flawed seals, the Engineer and the Captains designed a hydraulic containment matrix in an icosahedral (d20) pattern [180]. The 12 Sacred Groves act as reality spikes, siphoning excess energy along deep subterranean channels—the leyline lattice—to converge at the central Convergence, where the Celestial Clockwork processes raw chaos back into clean, structured energy [180].`,
      `#### 3.1 Geometric Constants of the Containment Shell`,
      `The network distributes pressure mathematically across three structural components [184]:`,
      `*   **12 Vertices (The Sacred Groves):** The physical points of siphon where the dragons are sealed, acting as the primary energy drains of Ostraka.`,
      `*   **20 Triangular Faces (The Tectonic Plates):** The twenty floating landmasses stabilized by the pressurized leyline feedback, preventing plate collision.`,
      `*   **30 Edges (The High-Capacity Leylines):** The thirty main subterranean aetheric channels connecting the Groves together in a balanced circuit.`,
      `#### 3.2 Siphon Node Grid`,
      `| Siphon Node (Vertex) | Aligned Core Power | Anchor Location | Connected Channels (Edges) |
| :--- | :--- | :--- | :--- |
| **Node 1: Bramblekeep** | Vita (Life) | The Sylvan Valley | 5 Subterranean Leylines |
| **Node 2: Caldera Gate** | Nexus (Fortitude) | Volcanic Badlands | 5 Deep Molten Channels |
| **Node 3: Snowshield** | Ordo (Stasis) | Granite Arm Peaks | 5 Frost-veined Channels |
| **Node 4: Snail-Deep** | Flux (Finesse) | High-Canopy Trench | 5 Silt-Flow Leylines |
| **Node 5: Zenith Spire** | Lux (Awareness) | Sky-Spires Core | 5 Luminous Leylines |
| **Node 6: Ash-Crag** | Omen (Intuition) | Howling Steppes | 5 Shadow-Vein Channels |
| **Node 7: Lead-Anchor** | Mass (Gravity) | Unyielding Foundation | 5 Heavy Gravitational Channels |
| **Node 8: Gale-Pass** | Motus (Reflex) | Kinetic Plains | 5 High-Velocity Wind Leylines |
| **Node 9: Silver-Library** | Ratio (Logic) | Silver-Leaf Archives | 5 Geometric Silver Channels |
| **Node 10: Gilded-Vale** | Aura (Influence) | The Gilded Vales | 5 Harmonious Resonance Lines |
| **Node 11: Excelsis Keep** | Lex (Willpower) | The Eternal Sanctuary | 5 Golden Command Channels |
| **Node 12: Divination Pit** | Anumis (Spirit) | The Echoing Steppes | 5 Spectral-Iron Channels |`
    ],
    audioMood: "sundering",
    soundscapeDescription: "A dark, heavy gravity drone with chaotic minor-chord sweeps and static thunder.",
    visualType: "sundering",
    imgUrl: "/storm_surrounds_cracked_stone_tower.jpeg"
  },
  {
    id: 3,
    title: "The Spark and the Twelve Powers",
    era: "Volume I: Metaphysical Laws & Biological Limits",
    location: "The Celestial Clockwork Core",
    content: [
      `                       [ THE ELEMENTS OUROBOROS LOOP ]
                                       ┌───┐
                                    ┌─►│ V │─┐
                                    │  └───┘ │
                                    ▼        ▼
                                  ┌───┐    ┌───┐
                                  │ N │    │ O │
                                  └───┘    └───┘
                                    ▲        ▲
                                    │  ┌───┐ │
                                    └──│ A │─┘
                                       └───┘
                     [ ATTUNEMENT ──► WEAKNESS ──► GROUNDING ]`,
      `### 1.0 The Metaphysical Constants`,
      `What is modernly identified as "magic" is not a mystical gift; it is the volatile "blood" of Ostraka's universe attempting to stabilize itself across twelve remaining operational gears [197]. When a mortal channels magic, they are physically reaching into the grand, grinding machinery of creation and pulling upon one of the twelve raw structural threads [197]. Symmetrical in design, the universe is split evenly into six Physical Domains and six Metaphysical Domains [197].`,
      `#### 1.1 The Thermodynamic Costs`,
      `Drawing upon these forces is highly volatile and punishing to the mortal form [198]. Channeling magic generates severe internal Aetheric pressure [198]. If a wielder overuses their power, they succumb to Aetheric Fever, overheating like an overworked forge-engine [198].`,
      `#### 1.2 Spark-Bias and Blowout Safety`,
      `Under the laws of Spark-Bias, a magic-born user interacting incorrectly with high-capacity Aether-tech will trigger a Catastrophic Blowout, rewriting their biological neural networks into senseless math and petrifying living tissue into solid void-glass [198].`,
      `---`,
      `### 2.0 The Twelve Elemental Conductors`,
      `Harnessing these forces safely requires strict adherence to the Ouroboros Loop—the unbreakable thermodynamic cycle of twelve elemental conductors [199]. Every element interacts through three absolute functions: the Aether-core (Attunement) which stores energy, the Breaker (Weakness) which shatters a spell's cohesion, and the Shield (Immunity) which channels and grounds the force harmlessly [199].`,
      `#### 2.1 Domain Alloys & Grounding Affinities`,
      `| Domain Category | Core Element | Aligned Metal Alloy | Siphon Threshold | Critical Fail Temp |
| :--- | :--- | :--- | :--- | :--- |
| **Physical** | Mass | Gravity-Lead | 450 Aeth/sec | 1,200 °C |
| **Physical** | Ordo | Stasis-Tungsten | 600 Aeth/sec | 3,400 °C |
| **Physical** | Motus | Kinetic-Bronze | 300 Aeth/sec | 950 °C |
| **Physical** | Flux | Liquid-Quicksilver | 500 Aeth/sec | -38 °C |
| **Physical** | Vita | Bio-Galvanic Copper | 750 Aeth/sec | 1,085 °C |
| **Physical** | Nexus | Thermal-Titanium | 900 Aeth/sec | 1,668 °C |
| **Metaphysical** | Ratio | Geometric-Silver | 350 Aeth/sec | 961 °C |
| **Metaphysical** | Lux | Luminous-Platinum | 400 Aeth/sec | 1,768 °C |
| **Metaphysical** | Omen | Echo-Electrum | 250 Aeth/sec | 1,050 °C |
| **Metaphysical** | Aura | Harmonious-Brass | 550 Aeth/sec | 900 °C |
| **Metaphysical** | Lex | Command-Gold | 800 Aeth/sec | 1,064 °C |
| **Metaphysical** | Anumis | Spectral-Iron | 650 Aeth/sec | 1,538 °C |`
    ],
    audioMood: "primordial",
    soundscapeDescription: "A pure harmonic sine-wave chorus representing the cosmic clockwork's pure, unbroken status.",
    visualType: "nebula",
    imgUrl: "/glowing_crystal_inside_engine_room.jpeg"
  },
  {
    id: 4,
    title: "Celestial Mechanics, Cruorbus's Orbits, and Erranith's Tearing",
    era: "Volume VI: Major Historical Eras and Tectonic Snaps",
    location: "The Solid Globe of Ostraka",
    content: [
      `                       [ MOON ORBITAL SYMMETRY ]
                                       ▲
                                       │
                         [ OSTRAKA ] ◄─┼─► [ CRUORBUS ]
                        (Seismic Core) │   (Purple-Violet / Crimson)
                                       ▼
                                 [ ERRANITH ]
                             (Highly Elliptical)
                     [ CYCLE A: UPPER WOBBLE ──► CYCLE B: LOWER WOBBLE ]`,
      `### 1.0 The Broken Eggshell Model`,
      `For generations, academic circles in the high-altitude academies debated the physical nature of our world, often using a "Broken Eggshell" model of reality [212]. To clarify legacy logs: Ostraka's twelve shattered, jagged plates are geologically anchored and suspended under immense hydraulic tension, completely fixed and static [212]. What actually shifts is the subterranean Ley-line Flow Network [212].`,
      `#### 1.1 The Planetary Groan`,
      `Driven by the changing orbital position of the moon Cruorbus, these pressurized, invisible rivers of chaos energy shift their courses and redirect by one to two degrees every 49 days [212]. During this flow-shift, the network locks into a new coordinate grid and emits a low-frequency planetary acoustic resonance known as **The Groan**—a vital warning that previous navigation current charts are obsolete [212].`,
      `#### 1.2 Leyline Corrosiveness`,
      `Deep gorges like the Grind Canyons were not formed by grinding plates, but were slowly carved over centuries by unusually corrosive, high-density leyline branches, leaving massive deposits of meteoric Dragonstone in their wake [213]. As these canyons torque under pressure, there is a permanent risk of the world's oceans draining directly into the super-heated volcanic mantle, prevented solely by an automated Celestial Clockwork pump system [213].`,
      `---`,
      `### 2.0 The Dual Moons and the Eight Seasons`,
      `The primary driver of Ostraka's environmental cycle is the moon Cruorbus (The Blood Orphan), which possesses a horizontal wobble taking exactly six months and a vertical precession [214]. This produces Eight Seasons split into two 6-month cycles, rather than standard solar phases [214]:`,
      `#### 2.1 The Two Orbital Cycles`,
      `*   **Cycle A (Upper Wobble Phases):**`,
      `    1.  **Shadowburn (Summer 1):** Open Eye faces the world, causing extreme heat and severe, volatile chaos-bleed.`,
      `    2.  **Dryspell (Autumn 1):** Magic recedes as aetheric pressure drops, making crop harvesting highly stable.`,
      `    3.  **Frostin (Winter 1):** Clean, stable freezing skies that completely ground ambient static energy.`,
      `    4.  **Greenspan (Spring 1):** Leering edge alignment; biological growth accelerates with high mutation rates.`,
      `*   **Cycle B (Lower Wobble Phases):**`,
      `    5.  **Dimburn (Summer 2):** Southern storms bring thick, electrically active clouds that disrupt flight.`,
      `    6.  **Cropfade (Autumn 2):** Rapid agricultural cooling; soils dry out as water tables descend.`,
      `    7.  **Dimfreeze (Winter 2):** Absolute northern stasis; no magic can be channeled outdoors.`,
      `    8.  **Thawrise (Spring 2):** Rapid current expansion causing massive southern delta floods.`,
      `#### 2.2 Cruorbus's Visual Alignments`,
      `| Phase Name | Color State | Global Effect | Severity Level |
| :--- | :--- | :--- | :--- |
| **The Bruise** | Purple-Violet | Standard Leyline Flow | Low |
| **The Hemorrhage** | Crimson Red | High-Capacity Flow Surge | Medium |
| **Nightmare Alignment** | Opaque Crimson | High-Altitude Vessel Blowouts | Critical |
| **Mercy Alignment** | Soft Lavender | Complete Spell Cohesion | Safe |`,
      `---`,
      `### 3.0 Shadow Week Protocol`,
      `To align with this clockwork, the years are codified into a precise 589-day year of twelve months and a 13-day solar eclipse known as **Shadow Week** [215]. During Shadow Week, all aetheric currents go slack, forcing divergent survival protocols across Ostraka's nations [215]:`,
      `*   **The Iron Caldera:** Hosts the noisy "Festival of Life" with massive steam drums.`,
      `*   **The Ursine Hegemony:** Executes the cold "Hearthguard's Vigil" in silent peak temples.`,
      `*   **The River Folk:** Float glowing lantern chains to navigate the silent, unpressurized currents.`,
      `*   **The Avian Empire:** Runs their Aetherium Coin minting presses 24/7 under perfect unperturbed calm.`
    ],
    audioMood: "primordial",
    soundscapeDescription: "A low-frequency deep seismic hum with shifting resonance pings, celestial wobbles, and aetheric static.",
    visualType: "forest",
    imgUrl: "/red_moon_with_meteorites.jpeg"
  },
  {
    id: 5,
    title: "The Feral Epoch, Grey Wardens, and the Widening Eye",
    era: "Volume VI: The Feral Epoch & Era of the Widening Eye (0 - 800 A.W.)",
    location: "The Sacred Spire Peak",
    content: [
      `                       [ THE RECRUITMENT FILTER SCHEMATIC ]
                                 [ SILENT BELL ]
                                       │
                      ┌────────────────┼────────────────┐
                      ▼                ▼                ▼
                [ THE BROKEN ]   [ THE CLAIMED ]  [ THE PILGRIMS ]
                 (Psychological   (Recruited by    (Sanity Intact,
                    Collapse)        Sh'lar)       Become Wardens)
                                                        │
                                                        ▼
                                              [ GREY WARDENS HEADQUARTERS ]`,
      `### 1.0 The Extinction of Pure Humanity`,
      `Following the Divine Sacrifice and the subsequent sealing of the twelve Magistars, Ostraka's atmosphere was plunged into an era of terrifying energetic instability [229]. Within this post-divine vacuum, the general human population, highly magic-sensitive from generations of biomantic optimization, acted as biological lightning rods for raw chaos, suffering catastrophic neural "vessel blowouts" that drove them to rapid extinction within three generations [229].`,
      `#### 1.1 The Quickening of the Wild`,
      `The last twelve pure humans to walk the mortal plane were the Twelve Traitor Captains, whose lifespans were suspended by divine oaths to the calcified Engineer God [229]. Saturated by the "Divine Echo" radiating from his body-mountain, the natural wildlife of Ostraka underwent an accelerated climb to full sentience, an evolutionary sprint known as **The Quickening of the Wild** [229].`,
      `#### 1.2 The Silent Bell Network`,
      `Fearing the global containment system would collapse as their own numbers dwindled, the remaining human Captains engineered an automated system to draft the newly awakened animal-folk: the Silent Bell network, programmed to remain inert to ordinary travelers but discharge a violent perspective shift upon the latent magic-born [230].`,
      `---`,
      `### 2.0 The Tragedy of the Widening Eye`,
      `This perspective shift, known as the Tragedy of the Widening Eye, flooded the victim's consciousness with Ostraka's terrifying reality, exposing the crushing mathematics of the leyline lattice and the agonizing screaming of the imprisoned dragons [231]. The result of the bell's chime split the population into three distinct fates [231]:`,
      `*   **The Broken (80%):** Suffered complete psychological collapse, unable to process the multi-dimensional math.`,
      `*   **The Claimed (15%):** Intercepted by Sh'lar, who preyed upon their terror to recruit them into the Worm Cults.`,
      `*   **The Pilgrims (5%):** Exceptional individuals who survived with sanity intact, pursuing the path of the Warden.`,
      `---`,
      `### 3.0 The Order of the Grey Wardens`,
      `Headquartered within the hollowed-out skull of the petrified Engineer God, the Grey Wardens maintain the planetary prison grid [231]. To monitor the failing seals, they undergo the Ordeal of the Lathes, surgically tattooing metallic Sigil-Threads directly through their muscular tissue to act as lightning rods for ambient chaos [232].`,
      `#### 3.1 Sigil-Thread Capacities & Corruption Rates`,
      `| Warden Rank | Sigil-Thread Alloy | Chaos Absorption | Corruption Limit | Average Active Lifespan |
| :--- | :--- | :--- | :--- | :--- |
| **Novice Pilgrim** | Copper-Bronze | 150 Chaos/sec | 5,000 Total units | 5 Years |
| **Sigil Sentinel** | Silver-Electrum | 400 Chaos/sec | 15,000 Total units | 3 Years |
| **Warden Captain** | Refined Gold-Iron | 800 Chaos/sec | 40,000 Total units | 1 Year |
| **Stasis Councilor** | Pure Void-Glass | 1,500 Chaos/sec | 100,000 Total units | Indefinite (Sleeping) |`
    ],
    audioMood: "sky_cities",
    soundscapeDescription: "A soaring, melancholic monastic vocal hum carrying the heavy historical trauma of the survivors, layered with silent bells.",
    visualType: "spires",
    imgUrl: "/nomad_covering_ears_from_bell.jpeg"
  },
  {
    id: 6,
    title: "The Whisperers: Sh'lar and the 13th Shadow",
    era: "Volume IV: Article 4.5: The Whisperers (The 13th Shadow)",
    location: "The Abyssal Trench",
    content: [
      `                       [ CORRUPTION siphon SCHEMATIC ]
                        [ LEYLINE UPSTREAM PATH ]
                                    │
                                    ▼
                          [ BIOLOGICAL DAMMING ]
                        (Cultists absorb chaos)
                                    │
                        ┌───────────┴───────────┐
                        ▼                       ▼
              [ SEAL DEPRESSURE ]      [ DRAGON ASCENSION ]
              (Grove energy drops)    (Seals shatter, escape)`,
      `### 1.0 The Mechanics of Depressurization`,
      `The global Ley-line lattice acts as a massive hydraulic stabilization system, siphoning excess raw entropy into the Twelve Dragonstone Prisons (The Sacred Groves) holding the mutated dragon forms of the ancient human Magistars [245].`,
      `#### 1.1 Biological Damming`,
      `To break these seals, the Worm Cults employ the Ouroboros law of the Aether-core [245]. By heavily attuning themselves to their patron dragon's specific power and gathering upstream of the ley-lines, the cultists act as biological dams [245]. These living sponges draw raw chaos directly into their own bodies, willingly suffering horrific mutations and violent madness [245]. By siphoning this energy away before it reaches the groves, they starve the prison seals of their recharge cycle, dropping the anchoring pressure until the Chaos Dragon breaks containment [245].`,
      `---`,
      `### 2.0 The Traitorous Legacy of Sh'lar`,
      `The central mastermind behind this grand campaign is Sh'lar, the Prime Corruptor, also known as the Thirteenth Shadow [246]. Eons before the animal-kin ascended, Sh'lar was a brilliant Fae advisor who became obsessed with the immediate efficiency of human sorcery, betraying her kin to teach the twelve sorcerer-kings the Thirteenth Power of Primordial Chaos and the horrific **Ritual of the Timeless Core** [246].`,
      `#### 2.1 The Subtle Entrenchment`,
      `During the final hours of the War of the Celestial Scourge, her silver-tongued diplomatic deceptions distracted the Elder Gods, purchasing the critical hours the Magistars needed to shatter Cruorbus and tear the clockwork out of alignment [246]. When struck down, she drove a ritual knife through her own heart on the mountaintop altar, throwing her dying consciousness into the containment system to create a permanent, systemic leak: **The Subtle Entrenchment** [246].`,
      `---`,
      `### 3.0 Whisperer Cult Classifications`,
      `Because she surrendered completely to void energy, she was atomized, and currently exists as a diffused ambient cognitive static [247]. Her disciples operate in decentralized cells across Ostraka [248]:`,
      `#### 3.1 Cell Operations & Subversion Targets`,
      `| Cell Designation | Operating Medium | Subversion Method | Target Region | Vulnerability |
| :--- | :--- | :--- | :--- | :--- |
| **Psychic Echoes** | Mental Static | Suggestion of self-ruin | Academic Circles | Lex (Willpower) |
| **The Rot-Gremlins** | Mechanical Decay | Micro-entropy engine blowout | Airship Harbors | Iron Grounding |
| **Mirror-Voices** | Auditory Hallucinations | Coordinating cult cell splits | Sacred Groves | Truth Geas |
| **Null Infiltrators** | Dogmatic Deception | Diverting grounding chains | Desert Valleys | Warden Audits |`
    ],
    audioMood: "sundering",
    soundscapeDescription: "Unsettling, multi-layered whispers and echoing static frequencies slipping between channels.",
    visualType: "sundering",
    imgUrl: "/spider_kin_matriarch_sitting_on.jpeg"
  },
  {
    id: 7,
    title: "The Mandate of the Chain",
    era: "Volume III: Covenant of the Untethered",
    location: "The Iron Caldera",
    content: [
      `                       [ GROUNDING CIRCUIT PROCESS ]
                           [ AMBIENT CHAOS SKY ]
                                     │
                                     ▼
                           [ NULL INTERCEPTOR ]
                        (Absorbs charge into chains)
                                     │
                                     ▼
                           [ THE HOLY DISCHARGE ]
                        (Dumps chains in Groves)
                                     │
                                     ▼
                           [ RECHARGED PRISONS ]
                     (Keep the Dragon Seals locked tight!)`,
      `### 1.0 The Holy Misunderstanding`,
      `The militant anti-magic theocracy known as the Mandate of the Chain represents one of Ostraka's most tragic cultural ironies [261]. The faction was born from a profound historical misunderstanding when wandering Null nomads unearthed a fragmented, stashed Warden engineering manual [261]. Lacking context, they translated the clinical grounding schematics into the holy scripture of "The Way of the Uncursed" [261]. To the Mandate, the absence of the magical Spark is a state of divine purity, and magic is an invasive atmospheric poison [261].`,
      `---`,
      `### 2.0 The Biology of the Null`,
      `Approximately 50% of Ostraka's population are born as Nulls, possessing a total biological void where the school of Vita should anchor them [262]. Lacking this metaphysical hardware, they are completely immune to the telepathic compulsions and the siren song of the Chaos Dragons [262].`,
      `#### 2.1 The Grounding Pilgrimage`,
      `To "bleed magic" from the sky, Null zealots forge heavy, geometric grounding chains made of the twelve elemental metals, using their magic-void biology to safely absorb and ground out the ambient chaos energy [262]. Once their chains are fully saturated, the pilgrims make their holy pilgrimages to the Sacred Groves [263].`,
      `---`,
      `### 3.0 Grounding Efficiency Metrics`,
      `The supreme irony is that these Groves are giant, frequency-sensitive batteries; the saturated chains dumped by the Mandate act as high-capacity external recharges that keep the dragon prison seals locked, making the anti-magic zealots the unwitting, unpaid maintenance crew of the world [263].`,
      `#### 3.1 Conductor Chain Capacity`,
      `| Chain Alloy Type | Weight (per meter) | Grounding Rate | Saturation Limit | Core Use-Case |
| :--- | :--- | :--- | :--- | :--- |
| **Caldera Iron** | 12 kg | 200 Aeth/min | 5,000 Units | Standard Boundary Patrol |
| **Sylvan Copper** | 8 kg | 450 Aeth/min | 12,000 Units | High-Cap Leyline Tap |
| **Temple Brass** | 15 kg | 600 Aeth/min | 22,000 Units | Cathedral Gate Defense |
| **Sacred Gold-Lead** | 22 kg | 1,200 Aeth/min | 60,000 Units | Elder Pilgrim Sacrifices |`
    ],
    audioMood: "wildwood",
    soundscapeDescription: "Heavy metallic clanking and chains dragging over raw stone, synchronized to a slow heartbeat.",
    visualType: "forest",
    imgUrl: "/pilgrims_hauling_glowing_chain.jpeg"
  },
  {
    id: 8,
    title: "The Alchemy of Dragonstone, Blackstone, and Skyroost Academy",
    era: "Volume V: Blackstone, Counterfeit Technologies, and Aerial Education",
    location: "The Roots of the Spire",
    content: [
      `                       [ JITTER-RIG GIMBAL DESIGN ]
                                   ┌───┐
                                   │ I │ (Iron Fork - Gravity)
                                   └───┘
                                     ▲
                           ┌───┐    ┌┴──┐    ┌───┐
                           │ Q │◄───┤ D ├───►│ C │ (Copper Fork - Temp)
                           └───┘    └───┘    └───┘
                         (Quartz Fork  │
                          - Psionic)   ▼
                                   [ OUTPUT ]
                        (Danger "Flavors" Detection)`,
      `### 1.0 Alchemical Compounds and Currencies`,
      `Dragonstone is a finite, meteoric resource composition of the shattered Ghost Moon, Erranith, rained down across Ostraka during rare 169-year orbital proximity passes [276]. In its powdered form (D-Dust), it serves as a currency of common folk and the alchemical medium for conductive Dusted Ink [276].`,
      `#### 1.1 The Blackstone Fraud`,
      `The extreme value of D-Dust triggered widespread financial fraud via Blackstone—a common, magically inert rock powder physically identical to D-Dust [276]. Counterfeiters coat Blackstone in a temporary alchemical aura that vibrates and glows to trick standard scales [276]. Proliferation of Blackstone caused a systemic collapse of trust, prompting the Avian Empire's Fulcrum Bank to introduce the unforgeable Aetherium Coin—minted during the absolute magical silence of Shadow Week [276].`,
      `---`,
      `### 2.0 Skyroost Academy's Mandate`,
      `Strategically built at a crucial crossroads junction where multiple major borders intersect, Skyroost Academy remains strictly neutral; any unilateral attempt to seize it would trigger a continent-shattering trade war [277]. Its core mandate is to act as a silent global regulator of strategic parity, quietly and deliberately releasing blueprints to competing factions whenever their labs achieve a technological breakthrough, maintaining the world's fragile peace [277].`,
      `#### 2.1 The Three Core Disciplines`,
      `*   **The Navigator's Art:** Teaches real-time danger reading using the **Jitter-Rig**—a volatile chunk of Dragonstone suspended within a three-axis gimbal, surrounded by iron, copper, and quartz tuning forks [278].`,
      `*   **The Aether-Wrights' Forge:** Drills engineers in the Closed-Loop Aetheric-Drive, routing raw entropy through a cosmic circuit of twelve elemental metal coils [278].`,
      `*   **The Whisperer Wing:** Addresses "Spark-Bias"—the volatile emotional feedback surges from magic-born crews—by training Whisperers to ground mental energy into the ship's hull [278].`,
      `---`,
      `### 3.0 The Counterfeit Signature Profiles`,
      `| Powder Type | Magnetic Weight | Glow Signature | Dissipation Cycle | Structural Integrity |
| :--- | :--- | :--- | :--- | :--- |
| **Genuine D-Dust** | 0.08 mg/grain | Permanent Blue-Violet | Infinite | High Conductivity |
| **Blackstone Grade A** | 0.08 mg/grain | Flashing Cyan (Coated) | 48 Hours | Zero (Engines Blowout) |
| **Aetherium Coin** | 12.00 g/coin | Deep gold (micro-dust) | Permanent | Unforgeable Alloy |`
    ],
    audioMood: "primordial",
    soundscapeDescription: "Fissuring electric arcing, static moonshine fizz, high-volume mechanical furnace hums, and the distant drone of Skyroost engines.",
    visualType: "nebula",
    imgUrl: "/owl_student_adjusting_dragonston.jpeg"
  },
  {
    id: 9,
    title: "The Combustion of the Skies and the Siege of Snowpeak",
    era: "Volume VI: The Combustion of the Skies (1500 - 1850 A.W.)",
    location: "The Gilded Cage",
    content: [
      `                       [ PENTAD UNIT STRUCTURE SCHEMA ]
                                   ┌───┐
                                   │ F │ (The Forge)
                                   └───┘
                                     ▲
                           ┌───┐    ┌┴──┐    ┌───┐
                           │ A │◄───┤ V ├───►│ H │ (The Hearth)
                           └───┘    └───┘    └───┘
                        (The Archive) │
                                      ▼
                                    [ R ] (The Rudder)
                     [ EACH PENTAD ELEMENT HOLDS ABSOLUTE VETO POWER ]`,
      `### 1.0 The Proliferation of Flight`,
      `During the long Era of First Contact, Ostraka's twelve continental fragments existed in near-total isolation [293]. The high-velocity currents of the Chaos Zones made overland travel suicidal, leaving the Avian Empire as the sole aerial superpower [293]. This aerial monopoly was shattered in exactly 1500 A.W. when ground-dwelling Spark-born engineers successfully refined the twelve elemental conductors, fabricating the first wood-and-iron Aether-Skiffs powered by Dragonstone [293].`,
      `#### 1.1 The Combustion Era`,
      `This ushered in the chaotic, highly militarized era known as the **Combustion of the Skies**, as the Wasp Queens of the Hive Chancellery built fiberglass mud-paste hulls, independent haulers organized into the Free Sky-Baronies, and the cliff-jumping Caprines and Rhinos constructed Bone-Toll Towers [293].`,
      `#### 1.2 The Scramble for Timber`,
      `The rapid proliferation of airships triggered a global scramble for industrial fuel [294]. Within the volcanic badlands of the Iron Caldera, heavy foundries required fireproof Stone-Root timber, which was heavily monopolized by the isolated northern tribes [294]. To secure it, the Caldera mobilized a massive, armored land invasion straight through the steam walls of the Anvil-Run [294].`,
      `---`,
      `### 2.0 The Siege of Snowpeak`,
      `This unprecedented threat forced the independent northern tribes into a desperate alliance, signing the Treaty of the Hearth and forging the **Ursine Hegemony** as a unified northern superpower [295]. Their defensive maneuvers decimated the Caldera's vanguard [295]:`,
      `*   **Lynx Outriders:** Used optical Hearth Ciphers within the blind steam fog to systematically bleed Caldera supply lines.`,
      `*   **Wolverine Brotherhood:** Threw themselves directly into the gears of massive siege engines to mire the invasion.`,
      `*   **Ursine Hearthguard:** Formed an unyielding shield-wall along the cliff passes.`,
      `*   **Owl Astronomers:** Deployed high-precision burning lenses, focusing starlight into photonic spears to incinerate bridges.`,
      `---`,
      `### 3.0 Clandestine Global Parity`,
      `To prevent further catastrophic warfare, the Order of the Clockwork engineered the "Triple-Hustle"—intentionally leaking slightly flawed Phase-Charts to keep the major nations in a constant, deadlocked shipping competition [296]. They map universal equations to one day rebuild the planet's original clockwork [296].`,
      `#### 3.1 Clandestine Cells of the Order`,
      `| Cell Unit | Mandate | Operational Area | Veto Signature |
| :--- | :--- | :--- | :--- |
| **The Forge** | Engineering Leakage | Foundry Hubs | High-heat molten seal |
| **The Archive** | Phase-Chart Forge | Skyroost Campus | Silver-leaf script |
| **The Veil** | Sabotage Logistics | Border Ports | Invisible-ink signet |
| **The Hearth** | Treaty Parity | Snowspire Citadel | Carbon-ash seal |
| **The Rudder** | Escape Navigation | Canyon Highways | Dragonstone drift signature |`
    ],
    audioMood: "sky_cities",
    soundscapeDescription: "Intricate clockwork escapements, nested gear clicks, steam whistles, and the cracking energy of Aether-Skiffs taking flight.",
    visualType: "spires",
    imgUrl: "/guards_defending_icy_mountain_fo.jpeg"
  }
];

export const FACTIONS: Faction[] = [
  {
    id: "guirillan",
    name: "Guirillan Tribes",
    title: "The Unseen Hand of the Northern Nomads",
    alignment: "Stealthy Organic Meritocracy",
    description: "A loose but highly structured nomadic confederation of mammalian and insectoid species rejecting stationary fortifications. They operate under a system of Organic Meritocracy where authority is recognized purely through proven capability in the present moment.",
    history: "Born during the ancient Divine War when ancestors fled the Magistars' biomantic enslavement into the subterranean labyrinth of the northern wilderness, finding refuge in the geothermal sanctuary of the Chief's Burrow. They return to the Burrow during the dark winter total solar eclipses of Shadow Week.",
    leader: "Line-Cutters (Temporary Watch-Finders)",
    baseOfPower: "The Chief's Burrow",
    imgUrl: "/wolf_kin_riding_giant_wood_hens.jpeg",
    activeEvent: {
      title: "Fall Raiding Campaign",
      description: "Fast-moving squads of Knot-Cloak Dragoons are tracking a wealthy trade caravan, preparing to enforce the 50% Seizure Rule to replenish the Burrow's winter grain reserves.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-purple-600 to-indigo-950",
      secondary: "border-purple-600/30",
      accent: "text-purple-400",
      glow: "shadow-purple-500/20"
    },
    coords: { x: 180, y: 140 }
  },
  {
    id: "reliancean",
    name: "The Reliance",
    title: "The Mycelial Mushroom-Folk & Sanitariums of the Deep",
    alignment: "Stoic, Self-Sufficient Monastic Archivists",
    description: "A spartan, monastic civilization of large, slow-moving mushroom-kin residing underground. They fundamentally reject complex technology and external tools as crutches, practicing contentment by wanting nothing and cultivating deep mind-body alignment.",
    history: "The oldest species in Ostraka, they witnessed the primeval civil wars. They grow Fungal Alloy—a slate-grey metal immune to chaos energy—grown through the biological sacrifice of live-buried Breeders. They operate Sanitariums of the Deep, performing the 'Severing' surgery to stitch mad Grey Wardens' flesh with Fungal Alloy to silence internal entropy.",
    leader: "Elder Spore-Weaving Archivists",
    baseOfPower: "The Gilded Cages / University of Reliance",
    imgUrl: "/tortoise_kin_miners_standing_bef.jpeg",
    activeEvent: {
      title: "The Rot-Key Execution",
      description: "A rogue Clockwork Cell leader has gone mad, holding research hostage. The Reliance are introducing hyper-accelerated spores into their chambers to trigger the Dead Man's Switch override.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-emerald-600 to-teal-950",
      secondary: "border-emerald-600/30",
      accent: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    },
    coords: { x: 380, y: 190 }
  },
  {
    id: "hounds",
    name: "Union of Eastern Hounds",
    title: "The Ash-Walkers of the Howling Steppes",
    alignment: "Memory-Erased Present-Driven Nomads",
    description: "Wolf-kin of the Howling Steppes who practice 'Voluntary Amnesia' by consuming Grave-Berries to suppress temporal trauma leaked by the imprisoned Magistar Termhill. They navigate using a blind, seismic sense alongside their domesticated giant bipedal Thunder-Striders.",
    history: "Formed following the catastrophic temporal failures that fractured their home grasslands. Realizing memory was a lethal liability in Termhill's temporal distortion field, they embraced 'The Economy of the Now'—refusing to recognize borders, treaties, or the past.",
    leader: "Grave-Touched High Shaman",
    baseOfPower: "The Howling Steppes",
    imgUrl: "/razor_strider_birds_running_acro.jpeg",
    activeEvent: {
      title: "The Great Cull / Fog-Walk",
      description: "Riders are blindfolding themselves and utilizing seismic thumping to execute a blind, silent ambush on a trespasser fleet hidden inside dense volcanic ash clouds.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-slate-600 to-neutral-900",
      secondary: "border-slate-600/30",
      accent: "text-slate-400",
      glow: "shadow-slate-500/20"
    },
    coords: { x: 680, y: 120 }
  },
  {
    id: "sylvanian",
    name: "Sylvanian Commune",
    title: "The Sylvan Empire & The Glacial Metropolis",
    alignment: "Slow-Moving, Multi-School Botanical Mages",
    description: "A massive, nomadic empire of tree-folk and botanical mages who reside aboard Arbor-Prime, a colossal living city-forest that shuffles northward at exactly ten feet per year using root-growth to continuously align with the shifting Aetheric Ley-line lattice.",
    history: "Born from the Schism of the Scar in 250 A.W. when they uprooted to flee Magistar Vecelo's supersonic storms, fracturing ties with the Flower Valley Folk. They procreate once every 169 years during the Great Calculated Bloom of ghost moon Erranith, using pollen urns and grand blueprints to seed Generation 12.",
    leader: "The Elderwood Council (Ancient Root-Hum)",
    baseOfPower: "Arbor-Prime (The Shuffling Forest)",
    imgUrl: "/giant_tree_city_walking.jpeg",
    activeEvent: {
      title: "Strangler Fig Incursion",
      description: "Vecelo-worshipping cultists are planting parasitic lead-attuned Strangler Vines to petrify the roots of the Ancients, aiming to freeze the walking city in place.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-green-600 to-emerald-950",
      secondary: "border-green-600/30",
      accent: "text-green-400",
      glow: "shadow-green-500/20"
    },
    coords: { x: 180, y: 300 }
  },
  {
    id: "ursinean",
    name: "Ursinean Oligarchy",
    title: "The Ursine Hegemony & Sovereigns of the Northern Shield",
    alignment: "Protective Multi-Species Hearth-Guard",
    description: "A powerful, rigid military oligarchy of armored bear-kin, agile big cats, and analytical owl scholars stationed along the sheer northern granite peaks of Snowspire Plateau, carved directly into the petrified right arm of the Engineer God.",
    history: "Evolved within the divine imprint commanding them to protect the status quo. Famous for their heavy titanium-plated armor, the Wolverine Brotherhood (bound by heart-seizing tattoos), and the Hearthless Banishment where molten Titanium is poured into criminals' chests to act as a parasitic thermal cold-void.",
    leader: "High-Matriarch Yrsa the Unyielding",
    baseOfPower: "Snow Peak Citadel (The Great 360-Hearth)",
    imgUrl: "/bear_warrior_shielding_refugees.jpeg",
    activeEvent: {
      title: "The Shadow Week Vigil",
      description: "During the 13-day solar eclipse, White-Coal master mages are entering deep subterranean chambers to burn their own biological lifespans to keep the citadel's thermal-conduits hot.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-cyan-600 to-slate-950",
      secondary: "border-cyan-600/30",
      accent: "text-cyan-400",
      glow: "shadow-cyan-500/20"
    },
    coords: { x: 370, y: 450 }
  },
  {
    id: "avian",
    name: "Empire of Avian",
    title: "Democratic Monarchy of Semantic Evasion",
    alignment: "Hyper-logical, Truth-bound Bankers",
    description: "A vertical empire carved into the granite peaks of the Engineer's Range, ruled by fliers bound by the genetic 'Truth Geas'. They operate the Gilded Compass Cartel and Fulcrum Bank, utilizing a unique Hippo-Avian Proxy System to bypass their inability to lie.",
    history: "Evolved from the brutal, oppressive Feral Epoch. During the legendary Week of Absolute Truth, an ancient Magistar engine detonated, permanently burning the Truth Geas into their DNA—any direct lie frys their synapses, forcing them to master the art of semantic omission.",
    leader: "Grand Auditor Keth / Emperor Kaelos",
    baseOfPower: "Excelsis Citadel / Peculiurus Spire",
    imgUrl: "/avian_hawk_kin_firing_harpoons.jpeg",
    activeEvent: {
      title: "Shadow Week Aetherium Minting",
      description: "During the 13-day total solar eclipse of Shadowfall, the windowless vaults beneath Peculiurus Spire have gone on maximum alert as master smiths smelt raw Aetherium coins in absolute silence.",
      dangerLevel: "Critical"
    },
    colorTheme: {
      primary: "from-amber-500 to-orange-950",
      secondary: "border-amber-500/30",
      accent: "text-amber-400",
      glow: "shadow-amber-500/20"
    },
    coords: { x: 600, y: 430 }
  },
  {
    id: "canopy",
    name: "Confederacy of Canopy",
    title: "The Twelve Crowns Trust",
    alignment: "Shrewd, High-Canopy Tree Cartel",
    description: "A hyper-shrewd vertical merchant cartel in the Verdant Tangle, holding a global monopoly on Silk-Steel, Crimson-Clove, and Silver-Needle Tea. They utilize the natural, shifting locomotion of their living forest as an un-invadable shield.",
    history: "Consolidated in ~250 A.W. out of war-torn forest tribes to defensively price-gouge the Avian Empire and the Iron Caldera. They operate under a high-velocity economic creed: 'Value exists only in the moment it is used. Keep it moving.'",
    leader: "The Vulpine Red Brokers",
    baseOfPower: "Vulpus-Prime",
    imgUrl: "/sloth_kin_winding_spider_silk.jpeg",
    activeEvent: {
      title: "Sky-Jacking Harvest",
      description: "Sciurini Sky-Jacks are launching from high cliffs to sky-jack a massive floating Ghost-Teak log mid-wind, dodging high-altitude airship patrols.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-lime-600 to-emerald-950",
      secondary: "border-lime-500/30",
      accent: "text-lime-400",
      glow: "shadow-lime-500/20"
    },
    coords: { x: 900, y: 260 }
  },
  {
    id: "duskhusk",
    name: "DuskHusk Commonwealth",
    title: "The Symbiotic Desert Fleet",
    alignment: "Silent, Symbiotic Desert Nomads",
    description: "A highly coordinated, nomadic flora-fleet of Cactus-Kin (living ballast), Yucca pilots, and Tumbleweed scouts navigating the gravity rifts of the Dust Bowl. They communicate entirely using silent thump-codes to bypass 'The Wind's Tax'.",
    history: "Evolved in response to the severe atmospheric turbulence of the Dust Bowl, where standard vessels flip. By binding together across plant-species, they achieved a perfect symbiosis, mining the deep desert for precious Lunar Ghost-Blooms to distill Aether-Clear.",
    leader: "The Saguaro Cactus Elders",
    baseOfPower: "The Insect-Shell Fleet",
    imgUrl: "/nomads_walking_up_mountain_path.jpeg",
    activeEvent: {
      title: "Ghost-Bloom Harvest",
      description: "Cactus-Kin are storing newly harvested, volatile Lunar Ghost-Blooms inside their hollow, water-rich internal reservoirs to preserve them during transport across high-heat sands.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-yellow-600 to-amber-950",
      secondary: "border-yellow-500/30",
      accent: "text-yellow-400",
      glow: "shadow-yellow-500/20"
    },
    coords: { x: 800, y: 480 }
  },
  {
    id: "caladran",
    name: "The Iron Caldera",
    title: "The Heavy Forge & Forgespire",
    alignment: "Gritty, Industrial Steampunk Reptilian Ironborn",
    description: "An industrial superpower residing directly atop the subterranean Dragonstone Anchor of the Prison of Magistar Carulkem. They tap the geothermal friction heat of the god's prison to fuel massive, steam-pneumatic foundries and iron gears.",
    history: "Forged in volcanic and kinetic adversity. They constructed Forgespire, a metropolis of independently spinning granite rings, and developed specialized castes—Stone-Scales, agile Lizard-Folk, heat-dissipating Frilled steam-wrights, and digging Shovel-Snouts. Young spark-bearers are trained as Forge Dancers to ground local reality-warping chaos.",
    leader: "Hatchery-Forge Continuum (The Legacy Guild)",
    baseOfPower: "Forgespire (Volcanic Fortress)",
    imgUrl: "/armored_soldier_guarding_magma_b.jpeg",
    activeEvent: {
      title: "The Great Clang",
      description: "At exact noon, every citizen strikes a piece of metal simultaneously. This colossal synchronized acoustic shockwave ripples through the volcanic bedrock to disrupt chaotic harmonics and charge the prison seals.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-red-600 to-rose-950",
      secondary: "border-red-500/30",
      accent: "text-red-400",
      glow: "shadow-red-500/20"
    },
    coords: { x: 120, y: 470 }
  },
  {
    id: "sumpkin",
    name: "The Sump-Kin & Toad Barons",
    title: "Industrial Swamp-Gothic & Heavy Turtle Trains",
    alignment: "Opulent, Toxic Bio-Industrial Chem-Barons",
    description: "A highly organized corporate-cult of Toad Barons, Newt-Kin foremen, and Frog-Kin laborers inhabiting the Mire. They control overland heavy logistics, using colossal house-sized Sump-Galleon Turtles to pull heavy freight wagons through toxic bogs.",
    history: "Established after the Delta Wars in 400 A.W., when their ancestors chose to embrace the stagnating runoffs of Magistar Gavusrix. They engineered the 'Canary Protocol' to map anomalies and built 'Shell-Roads'—insulated Faraday-cage tunnels constructed from deceased turtle carapaces.",
    leader: "The Toad Baron Syndicate",
    baseOfPower: "Sumpkin Harbor (Floating Mud-Palaces)",
    imgUrl: "/divers_guide_submerged_turtle_train.jpeg",
    activeEvent: {
      title: "Sludge-Waste Influx",
      description: "Massive Turtle Trains are arriving from the Vaneer Concord carrying toxic Flux-Rot runoff, which acts as mutagenic fuel for Gavusrix's basin to brew black-market Viper-Haze and Fever-Bane.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-orange-600 to-amber-950",
      secondary: "border-orange-500/30",
      accent: "text-orange-400",
      glow: "shadow-orange-500/20"
    },
    coords: { x: 150, y: 620 }
  },
  {
    id: "vaneer",
    name: "The Vaneer Concord",
    title: "The Shield of Redundancy & Verge Cities",
    alignment: "Hyper-Logical Redundant Insectoid Bureaucrats",
    description: "A sophisticated republic of Spiders, Ants, Mantises, and Beetles in the cratered wastes. They operate under a strict Triple Redundancy Shield, ensuring every state, trade, and logistical ledger is backed by three independent, isolated bureaus.",
    history: "Forced into existence during the Webweaver Wars by the shadow Widow Spiders to establish a balanced state. They maintain Verge Cities on the edge of active Chaos Zones, where the suicidal Chaos Corps ('The Deconstructors') execute Asymmetric Denial using Sump-Ignis explosives.",
    leader: "Elected Triumvirate (Shadow Widow Spiders)",
    baseOfPower: "Vaneer Naval Yards / Verge-City Seven",
    imgUrl: "/rat_kin_bankers_counting_coins.jpeg",
    activeEvent: {
      title: "Geometric Rot Outbreak",
      description: "A logic-rot blowout initiated by the Cult of the Null-Equation is attempting to corrupt the financial ledgers. Redundant bureaus are scrambling to quarantine the sector.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-teal-600 to-slate-950",
      secondary: "border-teal-500/30",
      accent: "text-teal-400",
      glow: "shadow-teal-500/20"
    },
    coords: { x: 280, y: 730 }
  },
  {
    id: "heartlands",
    name: "Heartlands Federation",
    title: "The Keystone Confederation / Agrarian Breadbasket",
    alignment: "Competitive, Symbiotic Agrarians",
    description: "A powerful, tripartite confederation of Equine nobles, Wolf protectors (Moon-Guard), and Beaver engineers (Iron-Tail). They utilize time-dilation chaos-cropping to feed Ostraka, guarded by Bell-Lines and the Wolverine Brotherhood.",
    history: "Forged in Year 620 A.W. during the Crucible of the Rot. When chaos rifts threatened the central plains, a wolf pack experienced a spiritual awakening, stopping their hunting of prey-folk to turn their blades outward, establishing an alliance of absolute symbiosis.",
    leader: "The Elected Council Leader",
    baseOfPower: "Oakhaven (The Stump Tower)",
    imgUrl: "/beaver_kin_engineers_operating_w.jpeg",
    activeEvent: {
      title: "Time-Dilation Chaos Harvest",
      description: "Frontier pioneers are racing to harvest massive fields of wheat ripening inside a localized temporal dilation bubble, before the shifting boundary collapses.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-purple-600 to-fuchsia-950",
      secondary: "border-purple-500/30",
      accent: "text-purple-300",
      glow: "shadow-purple-500/20"
    },
    coords: { x: 450, y: 660 }
  },
  {
    id: "riverfolk",
    name: "RiverFolk Trade Company",
    title: "The Current Syndicate, Snail-Lords & The Order of Purifiers",
    alignment: "Profit-Driven Corporate Maritime Syndicate",
    description: "The absolute rulers of the Great River System, comprised of Catfish, Dolphins, and Eels. They run Ostraka's largest mercantile trade network, using giant Snail-Draughts on sub-surface Silk-Steel railroads (The Blue-Route).",
    history: "Split from the Sump-Kin during the Delta Wars to escape Gavusrix's biological rot. They developed gendered monopolies (women run banks/fleets, men manage docks/barge crews) and corporate marriages. They also host the feared Order of Purifiers, albino-born inquisitors who wear Razor-Cloth robes.",
    leader: "Grand-Link Nero / 'Mama' Koda",
    baseOfPower: "Lake City / Undine's Undying Dance",
    imgUrl: "/lighthouses_guiding_ships_over_t.jpeg",
    activeEvent: {
      title: "The Solitary Casino Deal",
      description: "At Undine's Undying Dance casino boat, a high-stakes Game of Tiles is being played with River-Dragon Bone tiles, while gravity suppression wards maintain absolute diplomatic neutrality.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-amber-600 to-yellow-950",
      secondary: "border-amber-500/30",
      accent: "text-amber-400",
      glow: "shadow-amber-500/20"
    },
    coords: { x: 570, y: 770 }
  },
  {
    id: "flowervalley",
    name: "Flower Valley Marches",
    title: "Sentinels of the Engineer's Legs",
    alignment: "Secret-Keeping, Suspicious Gardeners",
    description: "Sovereign, suspicious caretakers of the fertile valley between the fossilized legs of the slumbering Engineer God. Adhering to 'Never trust your eyes', they enforce a rigid three-caste security system to anchor the dragon prisons.",
    history: "Formed during the Schism of the Scar, when their ancestors rejected migration and permanently rooted themselves into the bedrock to fulfill their divine mandate, mutating over generations into three highly specialized, stationary castes.",
    leader: "The Blossom Matriarchies",
    baseOfPower: "The Cradle of the Legs",
    imgUrl: "/flower_kin_tending_glowing_herbs.jpeg",
    activeEvent: {
      title: "The Coming-of-Age Intelligence Test",
      description: "An initiate is conducting a high-society observation sweep at a grand gala, seeking to expose hidden personal scandals to achieve high-tier standing.",
      dangerLevel: "Medium"
    },
    colorTheme: {
      primary: "from-emerald-500 to-green-950",
      secondary: "border-emerald-500/30",
      accent: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    },
    coords: { x: 750, y: 660 }
  },
  {
    id: "hivean",
    name: "Hivean Chancellery",
    title: "The Unbroken Hive & The Relic Trade",
    alignment: "Linked-Mind Deep-Canyon Salvagers",
    description: "An absolute, collectivist insectoid society linked via telepathic Swarm Minds to survive the psychic ego-destruction of Magistar Tyrustis. They command fiberglass bio-composite sky fleets and mine deep-canyon ruins for True-Alloys.",
    history: "Consolidated in the vertical rifts of the Grind Canyons. To escape the blockhouses of the Avian Empire, they turned their focus downward, diving into the mantle-cracks to establish a global monopoly on pre-Shattering Aether-Tech.",
    leader: "The Empress / Council of Queens",
    baseOfPower: "The Spire Cities",
    imgUrl: "/spider_matriarch_sitting_on_throne.jpeg",
    activeEvent: {
      title: "Deep-Canyon Ruin Delve",
      description: "Wasp squads are descending miles below the surface into the Swallowed Ruins, using telepathic precision to retrieve volatile pre-Shattering thermal coils.",
      dangerLevel: "Critical"
    },
    colorTheme: {
      primary: "from-violet-600 to-purple-950",
      secondary: "border-violet-500/30",
      accent: "text-violet-400",
      glow: "shadow-violet-500/20"
    },
    coords: { x: 910, y: 580 }
  },
  {
    id: "devilsisland",
    name: "Devil's Island Insurgency",
    title: "The Fusion Forge Outcasts",
    alignment: "Rebellious, Volcanic Shipwrights",
    description: "A highly sophisticated clandestine alliance of aquatic refugees (Shark-folk, Crab-shipwrights) and native volcanic Ember-Ghouls. Operating within a hidden volcanic caldera, they manufacture Titanium coral-chitin warships.",
    history: "Born from the refugees of the Coastal Theocracy's brutal purges. Reunited inside the caldera, they merged native volcanic pyrotechny with high-altitude hull designs to initiate the Preemptive Shift—a campaign to liberate their home vassals.",
    leader: "The Refugee Ambassadors",
    baseOfPower: "The Hidden Lagoon",
    imgUrl: "/blacksmith_branding_void_steel_b.jpeg",
    activeEvent: {
      title: "Dreadnought Crucible Assembly",
      description: "Refugee Crab shipwrights are running 24/7 dry-dock assembly inside volcanic caverns, welding Titanium plates onto a new armored coral-chitin warship.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-red-600 to-orange-950",
      secondary: "border-red-500/30",
      accent: "text-red-400",
      glow: "shadow-red-500/20"
    },
    coords: { x: 320, y: 910 }
  },
  {
    id: "coastaltheocracy",
    name: "The Coastal Theocracy",
    title: "The Sunken Coral Empire & The Net-Keepers",
    alignment: "Isolationist, Deep-Sea Chitin-Wrights",
    description: "A fanatical, isolated deep-sea power of aquatic animal-kin residing in the crushing depths of the oceanic trenches. They grow chitin-reinforced organic war-vessels and project immense, high-voltage electromagnetic fields to protect their territory.",
    history: "Evolved in complete separation from land society, developing a profound spiritual fear of terrestrial exposure. They enforce the 'Net Line'—a massive electromagnetic bio-barrier that incinerates surface vessels and keeps their deep-water boundaries absolute.",
    leader: "The Abyssal Coral Hierophants",
    baseOfPower: "The Net Line (Abyssal Trench)",
    imgUrl: "/pilgrims_hauling_glowing_chain.jpeg",
    activeEvent: {
      title: "Chitin Warship Incubation",
      description: "Hierophants are feeding high-potency bio-nutrients into deep-sea thermal vents, accelerating the growth of three organic chitin warships to repel foreign coastal raiders.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-blue-600 to-indigo-950",
      secondary: "border-blue-500/30",
      accent: "text-blue-400",
      glow: "shadow-blue-500/20"
    },
    coords: { x: 480, y: 300 }
  },
  {
    id: "prismscale",
    name: "Prism-Scale Collective",
    title: "The Crystal Court & The Geode City",
    alignment: "Performative, Color-Flashing Optical Refractors",
    description: "A performative reptilian society of Anoles, Chameleons, Geckos, and Komodos on the translucent Quartz Coast. They survive Magistar Opecten's reality-dissolving gaze by utilizing massive polished mirrors to bathe their cities in blinding light.",
    history: "Built Geode City as a giant optical instrument. They operate under a high-stakes 'Spotlight Economy' where social credit and rank are earned purely through mesmerizing public displays, while those who are 'Dull' are bleached or erased.",
    leader: "The Anole Elite (The Artistic Senate)",
    baseOfPower: "The Geode City (Quartz Coast)",
    imgUrl: "/gecko_kin_dueling_with_rapiers.jpeg",
    activeEvent: {
      title: "Cult of the Blind Spot",
      description: "Surgically bleached outcasts are using black-market glass-cutting tools to alter the city's glare reflectors, aiming to redirect Opecten's chromium gaze onto the noble spires.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-pink-500 to-fuchsia-950",
      secondary: "border-pink-500/30",
      accent: "text-pink-400",
      glow: "shadow-pink-500/20"
    },
    coords: { x: 830, y: 380 }
  },
  {
    id: "scute",
    name: "The Scute Confederacy",
    title: "The Stone Masons of the Knife's Edge",
    alignment: "Disciplined, Severe Monolithic Builders",
    description: "A unified, deeply religious, and fiercely disciplined reptilian society of master stone masons in the eastern tropical archipelago, living on the 'knife's edge' in constant struggle against Magistar Carulkem's firestorms.",
    history: "Born from the Black Scale Revolution, when escaped slaves detonated chemical charges to collapse their masters' fortress, creating the Divination Pit. They operate under severe moral laws (Actions Not Words, Consensual Servitude) and command the Storm-Lancer Corps.",
    leader: "The Black Scale Seven / Platinum Talon",
    baseOfPower: "The Divination Pit (Obsidian Crater)",
    imgUrl: "/tortoise_kin_smiths_hammering_gl.jpeg",
    activeEvent: {
      title: "True Smelt Conspirators",
      description: "Worm Cultists are plotting to puncture deep volcanic channels beneath the islands, aiming to trigger a colossal eruption to 're-smelt' all Scute into magma-dwelling Tungsten-kin.",
      dangerLevel: "Critical"
    },
    colorTheme: {
      primary: "from-rose-600 to-zinc-950",
      secondary: "border-rose-500/30",
      accent: "text-rose-400",
      glow: "shadow-rose-500/20"
    },
    coords: { x: 950, y: 140 }
  },
  {
    id: "springghosts",
    name: "The Spring Ghosts",
    title: "Subterranean Aquifers & The Dead-Drop Highway",
    alignment: "Geothermal Extremophile Smuggling Syndicate",
    description: "An anomalous semi-aquatic colony of steam-bleeding white outcasts living in the super-heated subterranean aquifers beneath the southern delta. They process toxic Flux-Rot runoff and control Ostraka's only secret cross-continental highway.",
    history: "Exiled from River Folk society as 'unclean' magic vectors, they adapted to the boiling dark. They utilize the 'Haunting Doctrine'—generating artificial boiling water on cue and wailing echoes—to scare superstitious surface scouts away.",
    leader: "The Council of the Silent Current",
    baseOfPower: "The Subterranean Boiling Lake",
    imgUrl: "/glowing_green_magical_well.jpeg",
    activeEvent: {
      title: "The Data-Mining Threat",
      description: "The Order of the Clockwork has compiled ghost sighting reports, mapping a perfect shipping corridor. They are preparing deep-water sonar submarine hulls to breach and seal the highway.",
      dangerLevel: "High"
    },
    colorTheme: {
      primary: "from-cyan-500 to-sky-950",
      secondary: "border-cyan-500/30",
      accent: "text-cyan-300",
      glow: "shadow-cyan-500/20"
    },
    coords: { x: 200, y: 820 }
  }
];

export const MAP_EVENTS: MapEvent[] = [
  {
    id: "evt-1",
    title: "The Sound of the Groan",
    factionId: "duskhusk",
    location: "The Silt Passages",
    description: "A low-frequency seismic hum is vibrating through the bedrock as the planetary leyline network re-tensions itself during a 49-day meander shift.",
    type: "anomaly",
    severity: "moderate",
    coords: { x: 810, y: 510 }
  },
  {
    id: "evt-2",
    title: "Shadowfall Solar Eclipse",
    factionId: "avian",
    location: "Peculiurus Vaults",
    description: "Cruorbus blocks the Sun in a 13-day solar eclipse. While the aetheric currents slow down, the dragon prisons weaken, triggering high-security lockdowns.",
    type: "conflict",
    severity: "major",
    coords: { x: 620, y: 410 }
  },
  {
    id: "evt-3",
    title: "Dreadnought Launch Preps",
    factionId: "devilsisland",
    location: "The Hidden Lagoon",
    description: "Islanders are conducting thermal heat testing on the new dreadnought hull, preparing for the upcoming liberation preemptive shift.",
    type: "quest",
    severity: "major",
    coords: { x: 300, y: 880 }
  }
];
