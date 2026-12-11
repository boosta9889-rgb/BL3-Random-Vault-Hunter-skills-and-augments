const BL3_RUN_OPTIONS = {
  gunTypes: ["Pistol", "SMG", "Assault Rifle", "Shotgun", "Sniper Rifle", "Heavy Weapon"],
  manufacturers: ["Atlas", "COV", "Dahl", "Hyperion", "Jakobs", "Maliwan", "Tediore", "Torgue", "Vladof"]
};

const BL3_CAMPAIGN_CHECKLIST = [
  "Prologue: Children of the Vault (Pandora)",
  "Promethea: Hostile Takeover & Katagawa Ball",
  "Athenas: Beneath the Meridian",
  "Eden-6: The Family Jewel & Graveward",
  "Pandora Return: Pain and Terror / Troy",
  "Nekrotafeyo: Tyreen the Destroyer",
  "DLC 1: Moxxi's Heist of the Handsome Jackpot",
  "DLC 2: Guns, Love, and Tentacles",
  "DLC 3: Bounty of Blood",
  "DLC 4: Psycho Krieg and the Fantastic Fustercluck",
  "DLC 5: Arms Race / 4th Skill Tree Unlocked",
  "DLC 6: Ava's Murder Mystery & Hemovorous",
  "Takedown at the Maliwan Blacksite",
  "Takedown at the Guardian Breach"
];

const BL3_VAULT_HUNTERS = {
  amara: {
    id: "amara",
    name: "Amara",
    title: "The Siren",
    accent: "#d946ef",
    mechanic: "siren",
    trees: [
      {
        id: "brawl",
        name: "Brawl",
        color: "#22c55e",
        starter: { id: "phaseslam", name: "Phaseslam", type: "action_skill" },
        tiers: [
          [
            { id: "root_to_rise", name: "Root to Rise", max: 5 },
            { id: "personal_space", name: "Personal Space", max: 3 },
            { id: "clarity", name: "Clarity", max: 5 }
          ],
          [
            { id: "arms_deal", name: "Arms Deal", max: 5 },
            { id: "samsara", name: "Samsara", max: 3 },
            { id: "helping_hands", name: "Helping Hand(s)", max: 5 }
          ],
          [
            { id: "mindfulness", name: "Mindfulness", max: 3 },
            { id: "find_your_center", name: "Find Your Center", max: 1 },
            { id: "vigor", name: "Vigor", max: 3 }
          ],
          [
            { id: "do_unto_others", name: "Do unto Others", max: 1 },
            { id: "jab_cross", name: "Jab Cross", max: 5 }
          ],
          [
            { id: "guardian_angel", name: "Guardian Angel", max: 1 }
          ],
          [
            { id: "blitz", name: "Blitz", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "element", id: "blight_tiger", name: "Blight Tiger (Corrosive)" },
          { tier: 2, type: "action_skill", id: "fracture", name: "Fracture" },
          { tier: 2, type: "augment", id: "revelation", name: "Revelation" },
          { tier: 4, type: "action_skill", id: "downfall", name: "Downfall" },
          { tier: 4, type: "augment", id: "glamour", name: "Glamour" }
        ]
      },
      {
        id: "mystical_assault",
        name: "Mystical Assault",
        color: "#3b82f6",
        starter: { id: "phasecast", name: "Phasecast", type: "action_skill" },
        tiers: [
          [
            { id: "do_harm", name: "Do Harm", max: 5 },
            { id: "fast_hands", name: "Fast Hand(s)", max: 3 },
            { id: "violent_tapestry", name: "Violent Tapestry", max: 5 }
          ],
          [
            { id: "alacrity", name: "Alacrity", max: 5 },
            { id: "transcend", name: "Transcend", max: 3 },
            { id: "restless", name: "Restless", max: 5 }
          ],
          [
            { id: "ascendant", name: "Ascendant", max: 1 },
            { id: "from_rest", name: "From Rest", max: 3 },
            { id: "laid_bare", name: "Laid Bare", max: 3 }
          ],
          [
            { id: "wrath", name: "Wrath", max: 3 },
            { id: "remnant", name: "Remnant", max: 3 }
          ],
          [
            { id: "awakening", name: "Awakening", max: 3 }
          ],
          [
            { id: "avatar", name: "Avatar", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", id: "soul_sap", name: "Soul Sap" },
          { tier: 2, type: "action_skill", id: "deliverance", name: "Deliverance" },
          { tier: 2, type: "augment", id: "stillness_of_mind", name: "Stillness of Mind" },
          { tier: 3, type: "action_skill", id: "reverberation", name: "Reverberation" },
          { tier: 4, type: "action_skill", id: "tandava", name: "Tandava" }
        ]
      },
      {
        id: "fist_of_elements",
        name: "Fist of the Elements",
        color: "#ef4444",
        starter: { id: "phasegrasp", name: "Phasegrasp", type: "action_skill" },
        tiers: [
          [
            { id: "anima", name: "Anima", max: 5 },
            { id: "steady_hands", name: "Steady Hand(s)", max: 3 },
            { id: "infusion", name: "Infusion", max: 5 }
          ],
          [
            { id: "tempest", name: "Tempest", max: 5 },
            { id: "illuminated_fist", name: "Illuminated Fist", max: 1 },
            { id: "wildfire", name: "Wildfire", max: 5 }
          ],
          [
            { id: "dread", name: "Dread", max: 1 },
            { id: "indiscriminate", name: "Indiscriminate", max: 3 },
            { id: "deep_well", name: "Deep Well", max: 1 }
          ],
          [
            { id: "catharsis", name: "Catharsis", max: 3 },
            { id: "sustainment", name: "Sustainment", max: 5 }
          ],
          [
            { id: "conflux", name: "Conflux", max: 5 }
          ],
          [
            { id: "forceful_expression", name: "Forceful Expression", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "element", id: "soulfire", name: "Soulfire (Incendiary)" },
          { tier: 2, type: "action_skill", id: "the_eternal_fist", name: "The Eternal Fist" },
          { tier: 2, type: "augment", id: "allure", name: "Allure" },
          { tier: 3, type: "action_skill", id: "ties_that_bind", name: "Ties That Bind" },
          { tier: 4, type: "action_skill", id: "fist_over_matter", name: "Fist Over Matter" }
        ]
      },
      {
        id: "enlightened_force",
        name: "Enlightened Force (Purple)",
        color: "#a855f7",
        starter: { id: "phaseflare", name: "Phaseflare", type: "action_skill" },
        tiers: [
          [
            { id: "trust_in_yourself", name: "Trust in Yourself", max: 5 },
            { id: "no_mistakes_in_nature", name: "No Mistakes in Nature", max: 5 },
            { id: "heavy_rain", name: "Heavy Rain", max: 5 }
          ],
          [
            { id: "go_with_the_flow", name: "Go with the Flow", max: 3 },
            { id: "unweave_the_rainbow", name: "Unweave the Rainbow", max: 3 },
            { id: "ebb_and_flow", name: "Ebb and Flow", max: 3 }
          ],
          [
            { id: "combo_breaker", name: "Combo Breaker", max: 1 }
          ],
          [
            { id: "joyful_freedom", name: "Joyful Freedom", max: 5 },
            { id: "burn_both_ends", name: "Burn Both Ends", max: 5 }
          ],
          [
            { id: "body_and_mind", name: "Body and Mind", max: 3 },
            { id: "free_the_soul", name: "Free the Soul", max: 1 },
            { id: "atman", name: "Atman", max: 3 }
          ],
          [
            { id: "clear_the_mind", name: "Clear the Mind", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "action_skill", id: "glow_up", name: "Glow Up" },
          { tier: 1, type: "element", id: "cold_hearted", name: "Cold Hearted (Cryo)" },
          { tier: 2, type: "action_skill", id: "shooting_star", name: "Shooting Star" },
          { tier: 2, type: "augment", id: "expedite", name: "Expedite" },
          { tier: 4, type: "action_skill", id: "light_fantastic", name: "Light Fantastic" }
        ]
      }
    ]
  },

  zane: {
    id: "zane",
    name: "Zane",
    title: "The Operative",
    accent: "#38bdf8",
    mechanic: "operative",
    trees: [
      {
        id: "under_cover",
        name: "Under Cover",
        color: "#22c55e",
        starter: { id: "barrier", name: "Barrier", type: "action_skill" },
        tiers: [
          [
            { id: "adrenaline", name: "Adrenaline", max: 5 },
            { id: "hearty_stock", name: "Hearty Stock", max: 3 },
            { id: "ready_for_action", name: "Ready for Action", max: 5 }
          ],
          [
            { id: "brainfreeze", name: "Brainfreeze", max: 5 },
            { id: "stiff_upper_lip", name: "Stiff Upper Lip", max: 3 },
            { id: "rise_to_the_occasion", name: "Rise to the Occasion", max: 5 }
          ],
          [
            { id: "confident_competence", name: "Confident Competence", max: 1 },
            { id: "really_expensive_jacket", name: "Really Expensive Jacket", max: 1 },
            { id: "best_served_cold", name: "Best Served Cold", max: 5 }
          ],
          [
            { id: "futility_belt", name: "Futility Belt", max: 1 }
          ],
          [
            { id: "refreshment", name: "Refreshment", max: 3 },
            { id: "calm_cool_collected", name: "Calm, Cool, Collected", max: 1 },
            { id: "nerves_of_steel", name: "Nerves of Steel", max: 3 }
          ],
          [
            { id: "distributed_denial", name: "Distributed Denial", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "barrier", id: "charged_relay", name: "Charged Relay" },
          { tier: 1, type: "augment", skill: "barrier", id: "nanites_or_some_shite", name: "Nanites or Some Shite" },
          { tier: 2, type: "augment", skill: "barrier", id: "all_rounder", name: "All-Rounder" },
          { tier: 3, type: "augment", skill: "barrier", id: "retaliation", name: "Retaliation" },
          { tier: 3, type: "augment", skill: "barrier", id: "deterrence_field", name: "Deterrence Field" }
        ]
      },
      {
        id: "hitman",
        name: "Hitman",
        color: "#3b82f6",
        starter: { id: "sntnl", name: "SNTNL", type: "action_skill" },
        tiers: [
          [
            { id: "violent_speed", name: "Violent Speed", max: 5 },
            { id: "cold_bore", name: "Cold Bore", max: 5 },
            { id: "violent_momentum", name: "Violent Momentum", max: 5 }
          ],
          [
            { id: "cool_hand", name: "Cool Hand", max: 5 },
            { id: "drone_delivery", name: "Drone Delivery", max: 1 },
            { id: "salvation", name: "Salvation", max: 5 }
          ],
          [
            { id: "death_follows_close", name: "Death Follows Close", max: 1 },
            { id: "violent_violence", name: "Violent Violence", max: 5 }
          ],
          [
            { id: "playing_dirty", name: "Playing Dirty", max: 5 }
          ],
          [
            { id: "good_misfortune", name: "Good Misfortune", max: 3 }
          ],
          [
            { id: "seein_red", name: "Seein' Red", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "sntnl", id: "winters_drone", name: "Winter's Drone" },
          { tier: 2, type: "augment", skill: "sntnl", id: "bad_dose", name: "Bad Dose" },
          { tier: 2, type: "augment", skill: "sntnl", id: "static_field", name: "Static Field" },
          { tier: 3, type: "augment", skill: "sntnl", id: "boomsday", name: "Boomsday" },
          { tier: 3, type: "augment", skill: "sntnl", id: "almighty_ordnance", name: "Almighty Ordnance" }
        ]
      },
      {
        id: "doubled_agent",
        name: "Doubled Agent",
        color: "#ef4444",
        starter: { id: "digi_clone", name: "Digi-Clone", type: "action_skill" },
        tiers: [
          [
            { id: "synchronicity", name: "Synchronicity", max: 5 },
            { id: "praemunitus", name: "Praemunitus", max: 3 },
            { id: "borrowed_time", name: "Borrowed Time", max: 5 }
          ],
          [
            { id: "donnybrook", name: "Donnybrook", max: 5 },
            { id: "fractal_frags", name: "Fractal Frags", max: 1 },
            { id: "duct_tape_mod", name: "Duct Tape Mod", max: 5 }
          ],
          [
            { id: "quick_breather", name: "Quick Breather", max: 1 },
            { id: "pocket_full_of_grenades", name: "Pocket Full of Grenades", max: 3 },
            { id: "old_u", name: "Old-U", max: 1 }
          ],
          [
            { id: "supersonic_man", name: "Supersonic Man", max: 3 },
            { id: "like_a_ghost", name: "Like a Ghost", max: 3 }
          ],
          [
            { id: "boom_enhance", name: "Boom. Enhance.", max: 1 },
            { id: "trick_of_the_light", name: "Trick of the Light", max: 3 }
          ],
          [
            { id: "double_barrel", name: "Double Barrel", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "digi_clone", id: "binary_system", name: "Binary System" },
          { tier: 1, type: "augment", skill: "digi_clone", id: "schadenfreude", name: "Schadenfreude" },
          { tier: 2, type: "augment", skill: "digi_clone", id: "which_ones_real", name: "Which One's Real?" },
          { tier: 3, type: "augment", skill: "digi_clone", id: "doppelbanger", name: "Doppelbanger" },
          { tier: 3, type: "augment", skill: "digi_clone", id: "digital_distribution", name: "Digital Distribution" }
        ]
      },
      {
        id: "the_professional",
        name: "The Professional (Purple)",
        color: "#a855f7",
        starter: { id: "mntis_cannon", name: "MNTIS Shoulder Cannon", type: "action_skill" },
        tiers: [
          [
            { id: "man_of_focus", name: "Man of Focus", max: 5 },
            { id: "renegade", name: "Renegade", max: 3 },
            { id: "deja_vu", name: "Déjà Vu", max: 5 }
          ],
          [
            { id: "headsmans_hand", name: "Headsman's Hand", max: 5 },
            { id: "tunnel_vision", name: "Tunnel Vision", max: 3 },
            { id: "commitment", name: "Commitment", max: 5 }
          ],
          [
            { id: "fugitive", name: "Fugitive", max: 1 }
          ],
          [
            { id: "domino_effect", name: "Domino Effect", max: 5 },
            { id: "the_art_of_war", name: "The Art of War", max: 5 }
          ],
          [
            { id: "sheer_will", name: "Sheer Will", max: 3 },
            { id: "eraser", name: "Eraser", max: 3 }
          ],
          [
            { id: "our_man_flint", name: "Our Man Flint", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "mntis_cannon", id: "colder_shoulder", name: "Colder Shoulder" },
          { tier: 2, type: "augment", skill: "mntis_cannon", id: "wetwork", name: "Wetwork" },
          { tier: 2, type: "augment", skill: "mntis_cannon", id: "brain_drain", name: "Brain Drain" },
          { tier: 3, type: "augment", skill: "mntis_cannon", id: "no_way_out", name: "No Way Out" },
          { tier: 4, type: "augment", skill: "mntis_cannon", id: "proliferation", name: "Proliferation" }
        ]
      }
    ]
  },

  moze: {
    id: "moze",
    name: "Moze",
    title: "The Gunner",
    accent: "#f97316",
    mechanic: "gunner",
    trees: [
      {
        id: "bottomless_mags",
        name: "Bottomless Mags",
        color: "#22c55e",
        starter: { id: "minigun", name: "Minigun", type: "hardpoint" },
        tiers: [
          [
            { id: "cloud_of_lead", name: "Cloud of Lead", max: 5 },
            { id: "dakka_bear", name: "Dakka Bear", max: 1 },
            { id: "matched_set", name: "Matched Set", max: 5 }
          ],
          [
            { id: "stoke_the_embers", name: "Stoke the Embers", max: 3 },
            { id: "redistribution", name: "Redistribution", max: 1 },
            { id: "scrappy", name: "Scrappy", max: 5 }
          ],
          [
            { id: "rushin_offensive", name: "Rushin' Offensive", max: 1 },
            { id: "scorching_rpms", name: "Scorching RPM's", max: 5 }
          ],
          [
            { id: "the_iron_bank", name: "The Iron Bank", max: 5 },
            { id: "specialist_bear", name: "Specialist Bear", max: 1 }
          ],
          [
            { id: "some_for_the_road", name: "Some for the Road", max: 1 },
            { id: "click_click", name: "\"Click, Click...\"", max: 3 }
          ],
          [
            { id: "forge", name: "Forge", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", weapon: "minigun", id: "let_off_some_steam", name: "Let Off Some Steam" },
          { tier: 1, type: "hardpoint", id: "salamander", name: "Salamander" },
          { tier: 2, type: "augment", weapon: "minigun", id: "general_winter", name: "General Winter" },
          { tier: 2, type: "augment", weapon: "salamander", id: "fuel_economy", name: "Fuel Economy" },
          { tier: 3, type: "augment", weapon: "minigun", id: "exploding_bullets", name: "Exploding. Bullets." },
          { tier: 3, type: "augment", weapon: "salamander", id: "chemical_warfare", name: "Chemical Warfare" },
          { tier: 4, type: "augment", weapon: "salamander", id: "molten_roar", name: "Molten Roar" }
        ]
      },
      {
        id: "demolition_woman",
        name: "Demolition Woman",
        color: "#3b82f6",
        starter: { id: "v35", name: "V-35 Grenade Launcher", type: "hardpoint" },
        tiers: [
          [
            { id: "fire_in_the_skag_den", name: "Fire in the Skag Den", max: 5 },
            { id: "deadlines", name: "Deadlines", max: 3 },
            { id: "grizzled", name: "Grizzled", max: 5 }
          ],
          [
            { id: "means_of_destruction", name: "Means of Destruction", max: 3 },
            { id: "torgue_cross_promotion", name: "Torgue Cross-Promotion", max: 5 },
            { id: "stainless_steel_bear", name: "Stainless Steel Bear", max: 5 }
          ],
          [
            { id: "pull_the_holy_pin", name: "Pull the Holy Pin", max: 3 },
            { id: "auto_bear", name: "Auto Bear", max: 1 }
          ],
          [
            { id: "vampyr", name: "Vampyr", max: 5 },
            { id: "why_cant_i_carry", name: "Why Can't I Carry All These Grenades", max: 3 }
          ],
          [
            { id: "to_the_last", name: "To the Last", max: 1 },
            { id: "explosive_punctuation", name: "Explosive Punctuation", max: 5 }
          ],
          [
            { id: "short_fuse", name: "Short Fuse", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", weapon: "v35", id: "shaped_charge", name: "Shaped Charge" },
          { tier: 1, type: "hardpoint", id: "vanquisher", name: "Vanquisher Rocket Pod" },
          { tier: 2, type: "augment", weapon: "v35", id: "musical_chairs", name: "Musical Chairs" },
          { tier: 2, type: "augment", weapon: "vanquisher", id: "active_tracking", name: "Active Tracking" },
          { tier: 3, type: "augment", weapon: "v35", id: "lock_and_speedload", name: "Lock and Speedload" },
          { tier: 3, type: "augment", weapon: "vanquisher", id: "softening_agent", name: "Softening Agent" },
          { tier: 4, type: "augment", weapon: "vanquisher", id: "hammerdown_protocol", name: "Hammerdown Protocol" }
        ]
      },
      {
        id: "shield_of_retribution",
        name: "Shield of Retribution",
        color: "#ef4444",
        starter: { id: "railgun", name: "Railgun", type: "hardpoint" },
        tiers: [
          [
            { id: "selfless_vengeance", name: "Selfless Vengeance", max: 5 },
            { id: "security_bear", name: "Security Bear", max: 1 },
            { id: "armored_infantry", name: "Armored Infantry", max: 5 }
          ],
          [
            { id: "drowning_in_brass", name: "Drowning in Brass", max: 5 },
            { id: "thin_red_line", name: "Thin Red Line", max: 3 },
            { id: "vladof_ingenuity", name: "Vladof Ingenuity", max: 5 }
          ],
          [
            { id: "full_can_of_whoop_ass", name: "Full Can of Whoop-Ass", max: 1 },
            { id: "experimental_munitions", name: "Experimental Munitions", max: 1 }
          ],
          [
            { id: "behind_the_iron_curtain", name: "Behind the Iron Curtain", max: 3 },
            { id: "desperate_measures", name: "Desperate Measures", max: 3 }
          ],
          [
            { id: "phalanx_doctrine", name: "Phalanx Doctrine", max: 5 },
            { id: "force_feedback", name: "Force Feedback", max: 1 }
          ],
          [
            { id: "tenacious_defense", name: "Tenacious Defense", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", weapon: "railgun", id: "hell_on_rails", name: "Hell on Rails" },
          { tier: 1, type: "hardpoint", id: "bear_fist", name: "Bear Fist" },
          { tier: 2, type: "augment", weapon: "railgun", id: "capacitive_armature", name: "Capacitive Armature" },
          { tier: 2, type: "augment", weapon: "bear_fist", id: "wild_swing", name: "Wild Swing" },
          { tier: 3, type: "augment", weapon: "railgun", id: "corrosive_sabot_round", name: "Corrosive Sabot Round" },
          { tier: 3, type: "augment", weapon: "bear_fist", id: "close_the_distance", name: "Close the Distance" },
          { tier: 4, type: "augment", weapon: "bear_fist", id: "shockhammer", name: "Shockhammer" }
        ]
      },
      {
        id: "bear_mother",
        name: "Bear Mother (Purple)",
        color: "#a855f7",
        starter: { id: "iron_cub", name: "Iron Cub", type: "iron_cub" },
        tiers: [
          [
            { id: "biofuel", name: "Biofuel", max: 5 },
            { id: "big_surplus", name: "Big Surplus", max: 3 },
            { id: "really_big_guns", name: "Really Big Guns", max: 5 }
          ],
          [
            { id: "double_time", name: "Double Time", max: 3 },
            { id: "harmonious_havoc", name: "Harmonious Havoc", max: 5 },
            { id: "explosive_fury", name: "Explosive Fury", max: 3 }
          ],
          [
            { id: "fired_up", name: "Fired Up", max: 1 }
          ],
          [
            { id: "nitrotrinadium_engines", name: "Nitrotrinadium Engines", max: 5 },
            { id: "never_going_to_give_you_up", name: "Never Going to Give You Up", max: 5 }
          ],
          [
            { id: "feature_creep", name: "Feature Creep", max: 1 },
            { id: "limit_break", name: "Limit Break", max: 3 },
            { id: "superior_firepower", name: "Superior Firepower", max: 1 }
          ],
          [
            { id: "running_on_fumes", name: "Running on Fumes", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "cub_augment", id: "fuel_for_the_fire", name: "Fuel for the Fire" },
          { tier: 2, type: "cub_augment", id: "baby_nukes", name: "Baby Nukes" },
          { tier: 3, type: "cub_augment", id: "my_little_friend", name: "My Little Friend" },
          { tier: 4, type: "cub_augment", id: "efficiency_engine", name: "Efficiency Engine" }
        ]
      }
    ]
  },

  fl4k: {
    id: "fl4k",
    name: "FL4K",
    title: "The Beastmaster",
    accent: "#22c55e",
    mechanic: "beastmaster",
    trees: [
      {
        id: "stalker",
        name: "Stalker",
        color: "#22c55e",
        starter: { id: "fade_away", name: "Fade Away", type: "action_skill" },
        starterPet: { id: "jabber_sidekick", name: "Jabber Sidekick" },
        tiers: [
          [
            { id: "self_repairing_system", name: "Self-Repairing System", max: 5 },
            { id: "sic_em", name: "Sic' Em", max: 3 },
            { id: "furious_attack", name: "Furious Attack", max: 5 }
          ],
          [
            { id: "eager_to_impress", name: "Eager to Impress", max: 5 },
            { id: "all_my_bffs", name: "All My BFF's", max: 3 },
            { id: "overclocked", name: "Overclocked", max: 5 }
          ],
          [
            { id: "lick_the_wounds", name: "Lick the Wounds", max: 1 },
            { id: "turn_tail_and_run", name: "Turn Tail and Run", max: 3 }
          ],
          [
            { id: "the_fast_and_the_furryous", name: "The Fast and the Furryous", max: 3 },
            { id: "hidden_machine", name: "Hidden Machine", max: 5 }
          ],
          [
            { id: "rage_and_recover", name: "Rage and Recover", max: 5 }
          ],
          [
            { id: "the_power_inside", name: "The Power Inside", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "fade_away", id: "guerrillas_in_the_mist", name: "Guerrillas in the Mist" },
          { tier: 2, type: "augment", skill: "fade_away", id: "not_my_circus", name: "Not My Circus" },
          { tier: 2, type: "pet", id: "beefcake_jabber", name: "Beefcake Jabber" },
          { tier: 3, type: "augment", skill: "fade_away", id: "until_you_are_dead", name: "Until You Are Dead" },
          { tier: 3, type: "pet", id: "gunslinger_jabber", name: "Gunslinger Jabber" },
          { tier: 4, type: "augment", skill: "fade_away", id: "unblinking_eye", name: "Unblinking Eye" }
        ]
      },
      {
        id: "hunter",
        name: "Hunter",
        color: "#ef4444",
        starter: { id: "rakk_attack", name: "Rakk Attack!", type: "action_skill" },
        starterPet: { id: "spiderant_centurion", name: "Spiderant Centurion" },
        tiers: [
          [
            { id: "interplanetary_stalker", name: "Interplanetary Stalker", max: 5 },
            { id: "leave_no_trace", name: "Leave No Trace", max: 3 },
            { id: "second_intention", name: "Second Intention", max: 5 }
          ],
          [
            { id: "hunters_eye", name: "Hunter's Eye", max: 5 },
            { id: "head_count", name: "Head Count", max: 3 },
            { id: "ambush_predator", name: "Ambush Predator", max: 5 }
          ],
          [
            { id: "two_f4ng", name: "Two F4ng", max: 5 }
          ],
          [
            { id: "big_game", name: "Big Game", max: 3 },
            { id: "the_most_dangerous_game", name: "The Most Dangerous Game", max: 3 }
          ],
          [
            { id: "galactic_shadow", name: "Galactic Shadow", max: 1 },
            { id: "grim_harvest", name: "Grim Harvest", max: 5 }
          ],
          [
            { id: "megavore", name: "Megavore", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "rakk_attack", id: "rakk_open_a_cold_one", name: "Rakk Open a Cold One" },
          { tier: 2, type: "augment", skill: "rakk_attack", id: "falconers_feast", name: "Falconer's Feast" },
          { tier: 2, type: "pet", id: "spiderant_scorcher", name: "Spiderant Scorcher" },
          { tier: 3, type: "augment", skill: "rakk_attack", id: "flock_n_load", name: "Flock'n Load" },
          { tier: 3, type: "pet", id: "spiderant_countess", name: "Spiderant Countess" },
          { tier: 4, type: "augment", skill: "rakk_attack", id: "rakkcelerate", name: "Rakkcelerate" }
        ]
      },
      {
        id: "master",
        name: "Master",
        color: "#3b82f6",
        starter: { id: "gamma_burst", name: "Gamma Burst", type: "action_skill" },
        starterPet: { id: "guard_skag", name: "Guard Skag" },
        tiers: [
          [
            { id: "ferocity", name: "Ferocity", max: 5 },
            { id: "persistence_hunter", name: "Persistence Hunter", max: 3 },
            { id: "go_for_the_eyes", name: "Go for the Eyes!", max: 5 }
          ],
          [
            { id: "who_rescued_who", name: "Who Rescued Who?", max: 5 },
            { id: "he_bites", name: "He Bites!", max: 3 },
            { id: "frenzy", name: "Frenzy", max: 5 }
          ],
          [
            { id: "psycho_head_on_a_stick", name: "Psycho Head on a Stick", max: 1 },
            { id: "hive_mind", name: "Hive Mind", max: 3 }
          ],
          [
            { id: "barbaric_yawp", name: "Barbaric Yawp", max: 5 },
            { id: "mutated_defenses", name: "Mutated Defenses", max: 1 }
          ],
          [
            { id: "pack_tactics", name: "Pack Tactics", max: 3 },
            { id: "shared_spirit", name: "Shared Spirit", max: 1 }
          ],
          [
            { id: "dominance", name: "Dominance", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "gamma_burst", id: "atomic_aroma", name: "Atomic Aroma" },
          { tier: 2, type: "augment", skill: "gamma_burst", id: "empathic_rage", name: "Empathic Rage" },
          { tier: 2, type: "pet", id: "great_horned_skag", name: "Great Horned Skag" },
          { tier: 3, type: "augment", skill: "gamma_burst", id: "endurance", name: "Endurance" },
          { tier: 3, type: "pet", id: "eridian_skag", name: "Eridian Skag" },
          { tier: 4, type: "augment", skill: "gamma_burst", id: "burst_aid", name: "Burst Aid" }
        ]
      },
      {
        id: "trapper",
        name: "Trapper (Purple)",
        color: "#a855f7",
        starter: { id: "gravity_snare", name: "Gravity Snare", type: "action_skill" },
        starterPet: { id: "ion_loader", name: "ION Loader" },
        tiers: [
          [
            { id: "gotta_go_fast", name: "Gotta Go Fast", max: 5 },
            { id: "success_imminent", name: "Success Imminent", max: 5 },
            { id: "agility_training", name: "Agility Training", max: 5 }
          ],
          [
            { id: "better_toys", name: "Better Toys", max: 3 },
            { id: "combat_veterinarian", name: "Combat Veterinarian", max: 1 },
            { id: "throatripper", name: "Throatripper", max: 3 }
          ],
          [
            { id: "lethal_force_authorized", name: "Lethal Force Authorized", max: 1 },
            { id: "take_this", name: "Take This!", max: 1 }
          ],
          [
            { id: "monkey_do", name: "Monkey Do!", max: 5 },
            { id: "wooly_armor", name: "Wooly Armor", max: 1 },
            { id: "not_even_a_challenge", name: "Not Even a Challenge", max: 5 }
          ],
          [
            { id: "fuzzy_math", name: "Fuzzy Math", max: 5 },
            { id: "keep_them_safe", name: "Keep Them Safe", max: 5 }
          ],
          [
            { id: "capacitance", name: "Capacitance", max: 1 }
          ]
        ],
        unlocks: [
          { tier: 1, type: "augment", skill: "gravity_snare", id: "forage", name: "Forage" },
          { tier: 2, type: "augment", skill: "gravity_snare", id: "wide_net", name: "Wide Net" },
          { tier: 2, type: "pet", id: "bul_loader", name: "BUL Loader" },
          { tier: 3, type: "augment", skill: "gravity_snare", id: "trap_card", name: "Trap Card" },
          { tier: 3, type: "pet", id: "war_loader", name: "WAR Loader" },
          { tier: 4, type: "augment", skill: "gravity_snare", id: "blind_with_anger", name: "Blind with Anger" }
        ]
      }
    ]
  }
};