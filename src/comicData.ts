import { ComicChapter } from "./types";

export const COMIC_CHAPTERS: ComicChapter[] = [
  {
    id: "ch-1",
    issueNumber: "MILES MORALES: SPIDER-MAN #1",
    title: "Chapter 1: Ultimate Genesis",
    subtitle: "A New Hero Bitten in Brooklyn",
    arc: "Origin Arc",
    releaseDate: "EARTH-1610 // ISSUE 01",
    writer: "Brian Michael Bendis",
    artist: "Sara Pichelli",
    coverAccent: "from-red-600 to-black",
    coverTheme: "red-black",
    summary: "13-year-old Miles Morales adjusts to his new life at Visions Academy in Brooklyn. During a secret graffiti session in an abandoned Alchemax tunnel with his Uncle Aaron, a mutated spider labelled 42 sneaks onto his hand...",
    keyEvents: [
      "Selected in the Visions Academy scholarship lottery",
      "Late night secret graffiti spray painting in Subway Tunnel 42",
      "Bitten by Alchemax Specimen #42 with glowing bio-electric veins",
      "First manifestation of active sensory camouflage & venom sparks"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Brooklyn Lottery",
        narration: "NEW YORK CITY. EARTH-1610. A CITY OF EIGHT MILLION STORIES, BUT THIS ONE STARTS WITH A NUMBER WRITTEN ON A PLASTIC BALL...",
        layout: "dual-split",
        panels: [
          {
            id: "p1-1",
            title: "Visions Academy Gym",
            caption: "BROOKLYN, 08:42 AM. THE TENSION IN THE AUDITORIUM IS PALPABLE.",
            dialogues: [
              { speaker: "RIO MORALES", text: "Miles, sweetie, stop fidgeting. Your father and I believe in you.", type: "whisper" },
              { speaker: "MILES MORALES", text: "Mom, if my name gets drawn, I have to live in a dorm! I like my room!", type: "speech" },
              { speaker: "JEFFERSON DAVIS", text: "It's an opportunity for your future, son. You're destined for great things.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#120a1c",
              accentColor: "#FF003C",
              pattern: "halftone"
            },
            description: "Miles sitting nervously between his parents as the lottery number 42 is drawn from the spinning glass tumbler."
          },
          {
            id: "p1-2",
            soundEffect: "CLINK! NUMBER 42!",
            caption: "OUT OF FOUR HUNDRED APPLICANTS... NUMBER 42. FATE HAS ALREADY PLANTED ITS FIRST SEED.",
            dialogues: [
              { speaker: "PRINCIPAL", text: "Number 42! Miles Morales, welcome to Visions Academy!", type: "shout" },
              { speaker: "MILES MORALES", text: "(Oh man... my life is about to get complicated.)", type: "thought" }
            ],
            illustrationTheme: {
              bgColor: "#091a29",
              accentColor: "#00D9FF",
              pattern: "speed-lines"
            },
            description: "Close-up on Miles' wide eyes in shock as the school crowd applauds."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "Subway Tunnel 42",
        narration: "NOT EVERYONE APPRECIATES RULES. UNCLE AARON KNOWS THE HIDDEN PLACES OF BROOKLYN...",
        layout: "tri-grid",
        panels: [
          {
            id: "p2-1",
            title: "Uncle Aaron's Apartment",
            caption: "LATE NIGHT IN BROOKLYN. UNCLE AARON'S SECRET BASEMENT.",
            dialogues: [
              { speaker: "UNCLE AARON", text: "Your pops wants you to be a boy scout, Miles. But art needs a canvas without boundaries.", type: "speech" },
              { speaker: "MILES MORALES", text: "If Dad finds out I came here, he'll lock me up till college!", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#1a0826",
              accentColor: "#7A00FF",
              pattern: "neon-city"
            },
            description: "Uncle Aaron pulling open a hidden steel door leading down into abandoned Alchemax maintenance tunnels."
          },
          {
            id: "p2-2",
            soundEffect: "PSSSHT! SHHHH-SNAP!",
            caption: "BRICK AND SPRAY PAINT. MILES CREATES HIS MASTERPIECE UNDER THE DIM TUNNEL LAMPS.",
            dialogues: [
              { speaker: "MILES MORALES", text: "Check it out, Uncle Aaron! Red and black shadow spray!", type: "shout" },
              { speaker: "UNCLE AARON", text: "Now that's what I'm talkin' about. You got real talent, kid.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#29000a",
              accentColor: "#FF003C",
              pattern: "halftone"
            },
            description: "Miles finishing a wall mural of vibrant street art with spray cans."
          },
          {
            id: "p2-3",
            soundEffect: "BZZZT! CRUNCH!",
            caption: "UNNOTICED... SLIDING DOWN FROM AN OVERHEAD CABLE... A GLOWING BIO-ENGINEERED SPIDER.",
            dialogues: [
              { speaker: "MILES MORALES", text: "OW! WHAT WAS THAT?!", type: "shout" },
              { speaker: "UNCLE AARON", text: "Miles? You okay?", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#141414",
              accentColor: "#E2FE00",
              pattern: "glitch-matrix"
            },
            description: "Close-up of a spider marked with number 42 sinking fangs into Miles' hand as bio-electric yellow lightning pulses through his veins."
          }
        ]
      },
      {
        pageNumber: 3,
        title: "Vanishing Act",
        narration: "THE NEXT MORNING. THE CHANGES BEGIN. PHYSICAL LAWS NO LONGER APPLY TO MILES MORALES...",
        layout: "single-splash",
        panels: [
          {
            id: "p3-1",
            soundEffect: "GZ-ZIP! BZZZZT!",
            title: "Visions Academy Hallway",
            caption: "PANIC AT DORM ROOM 312. MILES STICKS TO THE WALL AND SLOWLY FADES INTO ENTIRE INVISIBILITY!",
            dialogues: [
              { speaker: "GANKKE LEE", text: "MILES?! WHERE DID YOU GO?! YOUR CLOTHES ARE FLOATING!", type: "shout" },
              { speaker: "MILES MORALES", text: "I DON'T KNOW! I CAN'T UNSTUCK MY HAND FROM THE CEILING!", type: "shout" },
              { speaker: "GANKKE LEE", text: "You're... you're like Spider-Man! But invisible!", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#050f1a",
              accentColor: "#00D9FF",
              pattern: "spidey-sense"
            },
            description: "Full splash page showing Miles clinging upside down to the hallway ceiling, his body half-transparent translucent camouflage with red venom electricity crackling around his fingertips."
          }
        ]
      }
    ]
  },
  {
    id: "ch-2",
    issueNumber: "MILES MORALES: SPIDER-MAN #2",
    title: "Chapter 2: The Mantle of the Spider",
    subtitle: "A Fallen Icon & A Sacred Promise",
    arc: "Origin Arc",
    releaseDate: "EARTH-1610 // ISSUE 02",
    writer: "Brian Michael Bendis",
    artist: "Sara Pichelli",
    coverAccent: "from-purple-900 to-red-600",
    coverTheme: "purple-gold",
    summary: "Tragedy strikes New York as the original Peter Parker dies protecting the city from Kingpin's collider test. Plagued by guilt for not helping, Miles visits Peter's grave, receives words of wisdom from Aunt May, and crafts his iconic black-and-red suit.",
    keyEvents: [
      "Witnessing the death of Earth-1610 Peter Parker at Alchemax",
      "Attending the tragic candlelight memorial in Queens",
      "Inheriting Peter's original web-shooters from Aunt May",
      "Painting the classic Halloween store suit into the iconic Black & Red suit"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "Night at Alchemax",
        narration: "A THUNDERCLAP SHAKES BROOKLYN. THE SKY TURNS A BLINDING GLITCHING PURPLE ABOVE THE HUDSON RIVER...",
        layout: "dual-split",
        panels: [
          {
            id: "p21-1",
            title: "The Super-Collider Sub-Level",
            soundEffect: "KRA-BOOMMM!",
            caption: "ALCHEMAX SUB-LEVEL 5. PETER PARKER IS BATTLED TO THE BRINK BY GREEN GOBLIN AND PROWLER.",
            dialogues: [
              { speaker: "PETER PARKER (EARTH-1610)", text: "Hey kid! You're like me... how are you like me?!", type: "shout" },
              { speaker: "MILES MORALES", text: "I just got bitten! I don't know what I'm doing!", type: "shout" },
              { speaker: "PETER PARKER (EARTH-1610)", text: "Take this key drive. Stop the collider. Promise me, kid!", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#260515",
              accentColor: "#FF003C",
              pattern: "speed-lines"
            },
            description: "Peter Parker handing Miles the encrypted USB Override Key while holding back Green Goblin."
          },
          {
            id: "p21-2",
            soundEffect: "THUD...",
            caption: "MINUTES LATER... KINGPIN STRIKES THE FATAL BLOW. A CITY LOSES ITS PROTECTOR.",
            dialogues: [
              { speaker: "KINGPIN", text: "This city belongs to Alchemax now.", type: "speech" },
              { speaker: "MILES MORALES", text: "(I was too scared to save him... I could have stopped this...)", type: "thought" }
            ],
            illustrationTheme: {
              bgColor: "#0f051a",
              accentColor: "#7A00FF",
              pattern: "dark-alley"
            },
            description: "Miles watching from the shadows in tearful grief as sirens wail across New York."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "Aunt May's Workshop",
        narration: "QUEENS, NEW YORK. FEET ON THE PORCH OF 20 Ingram Street.",
        layout: "dual-split",
        panels: [
          {
            id: "p22-1",
            title: "Peter's Shed",
            caption: "AUNT MAY LOOKS AT MILES. SHE SEES THE SAME FIERY DETERMINATION IN HIS EYES.",
            dialogues: [
              { speaker: "AUNT MAY", text: "He would have wanted you to have these. They fit you.", type: "speech" },
              { speaker: "MILES MORALES", text: "Mrs. Parker... I don't know if I'm ready to be Spider-Man.", type: "whisper" },
              { speaker: "AUNT MAY", text: "Nobody ever is, Miles. That's why it's a leap of faith.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#1a1505",
              accentColor: "#E2FE00",
              pattern: "halftone"
            },
            description: "Aunt May handing Miles Peter's silver web-shooters and web fluid cartridges."
          },
          {
            id: "p22-2",
            soundEffect: "PSSSHT! SPRAY PAINT RUSH!",
            title: "Dorm Room Crafting",
            caption: "A HALLOWEEN SUIT IS REBORN. RED SPRAY PAINT ACCENTS ON PITCH BLACK.",
            dialogues: [
              { speaker: "GANKKE LEE", text: "Dude... that red spider logo looks incredible!", type: "shout" },
              { speaker: "MILES MORALES", text: "It's not Peter's suit anymore. It's mine.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#210007",
              accentColor: "#FF003C",
              pattern: "speed-lines"
            },
            description: "Miles spraying a sleek graffiti spider logo onto his customized suit."
          }
        ]
      }
    ]
  },
  {
    id: "ch-3",
    issueNumber: "MILES MORALES: SPIDER-MAN #3",
    title: "Chapter 3: Into the Collider",
    subtitle: "Multiversal Convergences",
    arc: "Spider-Verse Genesis",
    releaseDate: "EARTH-1610 // ISSUE 03",
    writer: "Phil Lord & Christopher Miller",
    artist: "Justin K. Thompson",
    coverAccent: "from-cyan-500 to-purple-700",
    coverTheme: "cyan-magenta",
    summary: "The Alchemax super-collider ruptures dimensional walls, pulling Spider-heroes from alternate earths into Brooklyn. Miles meets his reluctant mentor Peter B. Parker, Gwen Stacy, Spider-Noir, Peni Parker, and Spider-Ham!",
    keyEvents: [
      "Graveyard encounter with out-of-shape Peter B. Parker (Earth-616)",
      "Infiltration of Alchemax research labs in Hudson Valley",
      "Meeting Gwen Stacy, Spider-Man Noir, Peni Parker, and Peter Porker",
      "Discovering cellular glitching & multiversal decay syndrome"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Graveyard Encounter",
        narration: "A SNOWY GRAVEYARD IN BROOKLYN. MILES STANDS BEFORE PETER'S TOMBSTONE WHEN A STRANGER STUMBLE FROM THE TREES...",
        layout: "dual-split",
        panels: [
          {
            id: "p31-1",
            title: "Graveyard Snow",
            soundEffect: "BZZZZT-GLITCH!",
            caption: "CELLULAR DISRUPTIONS. THE STRANGER SPASMS IN MULTICOLORED QUANTUM GLITCHES.",
            dialogues: [
              { speaker: "MILES MORALES", text: "You... you look like Peter! But you have a sweatpants gut?!", type: "shout" },
              { speaker: "PETER B. PARKER", text: "Look kid, I was eating a pizza in Earth-616, next thing I know I'm sucked into a portal!", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#091724",
              accentColor: "#00D9FF",
              pattern: "glitch-matrix"
            },
            description: "Miles staring in disbelief at an older, stubbled Peter B. Parker wearing sweatpants over a Spider-suit."
          },
          {
            id: "p31-2",
            soundEffect: "THWIP! THWIP!",
            caption: "SWINGING THROUGH BROOKLYN. A LESSON IN SPIDER-MAN DYNAMICS.",
            dialogues: [
              { speaker: "PETER B. PARKER", text: "First rule of swinging: don't look down. Second rule: trust your webs!", type: "shout" },
              { speaker: "MILES MORALES", text: "I'M LOOKING DOWN! I'M DEFINITELY LOOKING DOWN!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#1a082b",
              accentColor: "#7A00FF",
              pattern: "speed-lines"
            },
            description: "Miles clinging to Peter B. Parker as they swing past Brooklyn high-rises."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "The Spider-Gang Assembles",
        narration: "AUNT MAY'S BASEMENT. AN UNDERGROUND SPIDER-CAVE FILLED WITH ALTERNATE SUITS AND LEGENDS...",
        layout: "tri-grid",
        panels: [
          {
            id: "p32-1",
            title: "The Spider-Cave",
            caption: "HEROES FROM FIVE DIFFERENT DIMENSIONS GATHER IN ONE ROOM.",
            dialogues: [
              { speaker: "SPIDER-WOMAN (GWEN)", text: "Name's Gwen Stacy. I come from Earth-65.", type: "speech" },
              { speaker: "SPIDER-NOIR", text: "Wherever I go, the wind follows... and it smells like rain.", type: "speech" },
              { speaker: "SPIDER-HAM", text: "It can get a whole lot weirder! I'm Peter Porker!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#290014",
              accentColor: "#FF3CAC",
              pattern: "halftone"
            },
            description: "Gwen, Noir, Peni Parker in her SP//dr mech, and Spider-Ham making their dramatic entrance."
          },
          {
            id: "p32-2",
            soundEffect: "GZZZZT-SPARK!",
            caption: "CELLULAR DECAY WARNING. TIME IS RUNNING OUT BEFORE REALITY TEARS THEM APART.",
            dialogues: [
              { speaker: "PENI PARKER", text: "Our molecules are disintegrating! If we don't shut down the collider, we'll die here!", type: "shout" },
              { speaker: "MILES MORALES", text: "Then let's take down Kingpin together.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#190029",
              accentColor: "#7A00FF",
              pattern: "glitch-matrix"
            },
            description: "The Spider-Gang flickering with glowing quantum glitch lines as they review the collider blueprints."
          }
        ]
      }
    ]
  },
  {
    id: "ch-4",
    issueNumber: "MILES MORALES: SPIDER-MAN #4",
    title: "Chapter 4: What's Up Danger",
    subtitle: "The Leap of Faith & Victory",
    arc: "Spider-Verse Genesis",
    releaseDate: "EARTH-1610 // ISSUE 04",
    writer: "Phil Lord & Christopher Miller",
    artist: "Sara Pichelli",
    coverAccent: "from-yellow-400 via-red-600 to-black",
    coverTheme: "yellow-black",
    summary: "Miles takes his legendary leap of faith off the Williamsburgh bank building, mastering his powers in an iconic black-and-red suit. He crashes the collider gala, defeats Kingpin, and sends his multiversal allies safely home.",
    keyEvents: [
      "The iconic leap of faith off the glass skyscraper",
      "Infiltration of Kingpin's black-tie collider gala",
      "Unleashing the full-power Bio-Electric Venom Blast on Kingpin",
      "Sending Peter B., Gwen, and the gang back through the portal before destruction"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Leap of Faith",
        narration: "THE TOP OF THE BROOKLYN BANK BUILDING. GLASS REFLECTS THE CITY BELOW. NO MORE DOUBT.",
        layout: "single-splash",
        panels: [
          {
            id: "p41-1",
            soundEffect: "GLASS SHATTER! WHWOOOOOOSH!",
            title: "Vertigo Jump",
            caption: "WHEN WILL I KNOW I'M READY? YOU WON'T. IT'S A LEAP OF FAITH.",
            dialogues: [
              { speaker: "MILES MORALES", text: "(Like what's up, danger? I'm coming for you!)", type: "thought" },
              { speaker: "BROOKLYN WIND", text: "FWSSSSHHH!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#041424",
              accentColor: "#00D9FF",
              pattern: "speed-lines"
            },
            description: "Breathtaking full splash page of Miles falling upside down past glass skyscrapers, his unlaced sneakers and hoodie flying backward as red and black web patterns stream behind him."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "The Final Showdown",
        narration: "ALCHEMAX COLLIDER CHAMBER. KINGPIN STANDS BEFORE THE SWIRLING QUANTUM PORTAL...",
        layout: "dual-split",
        panels: [
          {
            id: "p42-1",
            soundEffect: "BZZZZZT-BOOM!",
            title: "Venom Strike On Kingpin",
            caption: "BIO-ELECTRIC MAXIMUM DISCHARGE!",
            dialogues: [
              { speaker: "MILES MORALES", text: "HEEY! My dad told me to tell you... I keep going!", type: "shout" },
              { speaker: "KINGPIN", text: "ARGGGHHH!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#29000a",
              accentColor: "#FF003C",
              pattern: "halftone"
            },
            description: "Miles slamming two venom-charged fists directly into Kingpin's chest plate as blinding red lightning erupts across the screen."
          },
          {
            id: "p42-2",
            soundEffect: "PORTAL SHUTDOWN! THWIP!",
            caption: "THE COLLIDER IS DESTROYED. BROOKLYN IS SAVED. A NEW SPIDER-MAN STANDS WATCH.",
            dialogues: [
              { speaker: "MILES MORALES", text: "My name is Miles Morales. I was bitten by a radioactive spider. And I'm Brooklyn's one and only Spider-Man.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#091424",
              accentColor: "#00D9FF",
              pattern: "spidey-sense"
            },
            description: "Miles standing atop the Brooklyn Bridge as the sun rises, wearing his mask proudly."
          }
        ]
      }
    ]
  },
  {
    id: "ch-5",
    issueNumber: "MILES MORALES: SPIDER-MAN #5",
    title: "Chapter 5: The Anomaly Awakens",
    subtitle: "The Spot & Multiverse Fractures",
    arc: "Across & Beyond Canon Arc",
    releaseDate: "EARTH-1610 // ISSUE 05",
    writer: "Christopher Miller & Phil Lord",
    artist: "Kareem Taylor",
    coverAccent: "from-purple-600 via-pink-500 to-cyan-400",
    coverTheme: "cyan-magenta",
    summary: "Dr. Jonathan Ohnn, ruined by the collider explosion, manifests as The Spot. As his portal powers grow out of control, Gwen Stacy returns with a multiversal travel watch, leading Miles into the vibrant world of Mumbattan Earth-50101.",
    keyEvents: [
      "The Spot's first chaotic convenience store robbery in Brooklyn",
      "Gwen Stacy's surprise emotional reunion in Miles' bedroom",
      "Dimensional portal jump into Earth-50101 (Mumbattan)",
      "Teaming up with Pavitr Prabhakar (Spider-Man India)"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Spot's Vengeance",
        narration: "A YEAR LATER. BROOKLYN IS PEACEFUL UNTIL AN ANOMALY COVERED IN BLACK HOLES APPEARS...",
        layout: "dual-split",
        panels: [
          {
            id: "p51-1",
            title: "ATM Robbery Glitch",
            soundEffect: "PORTAL POP! WHOOSH!",
            caption: "DR. JONATHAN OHNN IS NO LONGER HUMAN. HE IS A LIVING GATEWAY TO THE VOID.",
            dialogues: [
              { speaker: "THE SPOT", text: "You threw a bagel at me, Spider-Man! You created me!", type: "shout" },
              { speaker: "MILES MORALES", text: "I threw a bagel at a villain of the week! How did you get portals?!", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#141414",
              accentColor: "#7A00FF",
              pattern: "glitch-matrix"
            },
            description: "The Spot kicking his foot through a black portal on the ceiling and having it emerge out of a wall behind Miles."
          },
          {
            id: "p51-2",
            soundEffect: "WINDOW TAP TAP TAP!",
            title: "Gwen's Return",
            caption: "BROOKLYN BEDROOM. A FAMILIAR WHITE AND PINK HOODIE OUTSIDE THE FIRE ESCAPE.",
            dialogues: [
              { speaker: "GWEN STACY", text: "Got a minute, Spider-Man?", type: "speech" },
              { speaker: "MILES MORALES", text: "GWEN?! How are you here?! Is that a multiversal watch?!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#24001a",
              accentColor: "#FF3CAC",
              pattern: "halftone"
            },
            description: "Gwen upside down outside Miles' bedroom window in her sleek Spider-Gwen suit."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "Welcome to Mumbattan",
        narration: "DIMENSIONAL JUMP // EARTH-50101. A HIGH-OCTANE HYBRID OF MUMBAI AND MANHATTAN...",
        layout: "single-splash",
        panels: [
          {
            id: "p52-1",
            soundEffect: "KRA-KOW! DYNAMIC YO-YO THWIP!",
            title: "Mumbattan Nexus",
            caption: "PAVITR PRABHAKAR SWINGS IN WITH MATCHLESS CHARM AND MANDALA PATTERNS.",
            dialogues: [
              { speaker: "PAVITR PRABHAKAR", text: "Welcome to Mumbattan! Traffic is terrible, but the tea is tea-rific!", type: "shout" },
              { speaker: "MILES MORALES", text: "Whoa! This world is so bright!", type: "speech" },
              { speaker: "HOBIE BROWN", text: "Don't get too comfortable, mate. Systems here are rigged.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#290c00",
              accentColor: "#FF4D00",
              pattern: "neon-city"
            },
            description: "Full splash panel of Miles, Gwen, Spider-Punk, and Pavitr swinging between towering colorful Mumbattan architecture under glowing mandala web arcs."
          }
        ]
      }
    ]
  },
  {
    id: "ch-6",
    issueNumber: "MILES MORALES: SPIDER-MAN #6",
    title: "Chapter 6: Spider-Society & The Canon",
    subtitle: "The Citadel of Miguel O'Hara",
    arc: "Across & Beyond Canon Arc",
    releaseDate: "EARTH-928 // ISSUE 06",
    writer: "Phil Lord & Christopher Miller",
    artist: "Patrick O'Keefe",
    coverAccent: "from-indigo-900 via-purple-700 to-red-600",
    coverTheme: "purple-gold",
    summary: "Miles travels to Earth-928 Nueva York, the headquarters of the Spider-Society led by Miguel O'Hara (Spider-Man 2099). Miguel reveals the dark math of Canon Events—and why Miles saving his father could destroy his home dimension.",
    keyEvents: [
      "Arrival at Earth-928 Nueva York Spider-Society citadel",
      "Meeting Miguel O'Hara (Spider-Man 2099) and LYLA AI",
      "The Canon Event simulation room reveal (Inspector Singh / Police Captain destiny)",
      "The bombshell revelation: Miles is the original anomaly of the Spider-Verse"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Citadel of Nueva York",
        narration: "EARTH-928. NUEVA YORK. A DYSTOPIAN FUTURISTIC CITADEL WHERE HUNDRED OF SPIDER-VARIANTS RESIDE...",
        layout: "dual-split",
        panels: [
          {
            id: "p61-1",
            title: "The Multiverse Lobby",
            caption: "HARD-LIGHT BRIDGES AND HOLOGRAPHIC TRAJECTORY MAPS COVER THE SKYLINE.",
            dialogues: [
              { speaker: "LYLA AI", text: "Welcome anomaly #1610. Miguel is waiting for you in the Core Terminal.", type: "speech" },
              { speaker: "MILES MORALES", text: "There are... thousands of Spider-Men here?!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#041224",
              accentColor: "#00D9FF",
              pattern: "neon-city"
            },
            description: "Miles standing in awe on a floating hard-light platform surrounded by hundreds of distinct Spider-Man variants from every reality."
          },
          {
            id: "p61-2",
            soundEffect: "GZ-ZIP! HARD LIGHT LATTICE!",
            title: "Miguel's Confrontation",
            caption: "MIGUEL O'HARA STANDS TALL. HIS EYES GLOW CRIMSON WITH UNFORGIVING PURPOSED RIGIDITY.",
            dialogues: [
              { speaker: "MIGUEL O'HARA", text: "Being Spider-Man is a sacrifice, Miles. Every universe has Canon Events that MUST happen.", type: "shout" },
              { speaker: "MILES MORALES", text: "What happens if I save my dad from The Spot?!", type: "shout" },
              { speaker: "MIGUEL O'HARA", text: "The universe collapses! Just like the world I tried to save!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#1f001c",
              accentColor: "#7A00FF",
              pattern: "speed-lines"
            },
            description: "Miguel's towering silhouette looming over Miles as laser claws extend from his gloves."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "The Original Anomaly",
        narration: "THE TRUTH UNVEILED. THE SPIDER THAT BIT MILES WAS NEVER MEANT FOR EARTH-1610...",
        layout: "dual-split",
        panels: [
          {
            id: "p62-1",
            soundEffect: "CANON SIMULATION DISRUPTION!",
            title: "Earth-42 Origin Flashback",
            caption: "THAT SPIDER WAS FROM EARTH-42! IF IT HADN'T BITTEN YOU, THE PETER PARKER OF YOUR WORLD WOULD BE ALIVE!",
            dialogues: [
              { speaker: "MIGUEL O'HARA", text: "YOU ARE THE ORIGINAL ANOMALY! You were never supposed to be Spider-Man!", type: "shout" },
              { speaker: "MILES MORALES", text: "No... no, that's not true!", type: "whisper" },
              { speaker: "GWEN STACY", text: "Miguel, stop it! He's just a kid!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#2b0007",
              accentColor: "#FF003C",
              pattern: "glitch-matrix"
            },
            description: "Holographic projections showing Earth-42 spider specimen leaving its dark universe, causing timeline fractures."
          },
          {
            id: "p62-2",
            soundEffect: "BZZZT! VENOM OVERCHARGE!",
            title: "Miles' Defiance",
            caption: "NO MATTER WHAT THE CANON SAYS... MILES MORALES WRITES HIS OWN PATH.",
            dialogues: [
              { speaker: "MILES MORALES", text: "Everyone keeps telling me how my story is supposed to go. NO. I'M DOING MY OWN THING!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#140026",
              accentColor: "#E2FE00",
              pattern: "spidey-sense"
            },
            description: "Miles blasting a massive wave of bio-electric venom lightning into Miguel's hard-light cage to escape."
          }
        ]
      }
    ]
  },
  {
    id: "ch-7",
    issueNumber: "MILES MORALES: SPIDER-MAN #7",
    title: "Chapter 7: Pursuit at Nueva York",
    subtitle: "Chasing Destiny Across the Sky",
    arc: "Across & Beyond Canon Arc",
    releaseDate: "EARTH-928 // ISSUE 07",
    writer: "Christopher Miller & Phil Lord",
    artist: "Justin K. Thompson",
    coverAccent: "from-red-600 via-purple-800 to-black",
    coverTheme: "red-black",
    summary: "Miles leads an unprecedented escape across Nueva York, pursued by hundreds of Spider-Society agents. Reaching the Go-Home-Machine, he scans his bio-signature to return home—unaware of a fatal glitch in the system...",
    keyEvents: [
      "The massive high-speed chase down the Nueva York space elevator",
      "Hobie Brown handing Miles secret advice on bio-electricity & escaping",
      "Reaching the Go-Home-Machine containment sphere",
      "Machine locking onto spider DNA rather than current location"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "The Ultimate Spider-Chase",
        narration: "NUEVA YORK HIGH-RISING ELEVATOR TOWER. HUNDREDS OF SPIDER-MEN IN PURSUIT OF ONE TEENAGER...",
        layout: "single-splash",
        panels: [
          {
            id: "p71-1",
            soundEffect: "THWIP! THWIP! THWIP! KRA-BOOM!",
            title: "Space Elevator Sprint",
            caption: "SPIDER-CAT, SPIDER-REX, BEN REILLY, AND CENTURIES OF VARIANTS ALL HUNTING MILES MORALES!",
            dialogues: [
              { speaker: "MIGUEL O'HARA", text: "STOP HIM! DON'T LET HIM REACH THE GO-HOME-MACHINE!", type: "shout" },
              { speaker: "HOBIE BROWN", text: "Use your palms, kid! Conduct through the train tracks! (I'm out of here!)", type: "speech" },
              { speaker: "MILES MORALES", text: "SEE YA LATER, SPIDER-SOCIETY!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#09142b",
              accentColor: "#00D9FF",
              pattern: "speed-lines"
            },
            description: "Stunning full-page spectacle of Miles sprinting up the exterior of a futuristic space elevator while Spider-Rex and hundreds of Spider-variants leap through the air to grab him."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "The Go-Home-Machine",
        narration: "THE CORE CHAMBER. THE GO-HOME-MACHINE READS THE SPIDER'S DNA TO RETURN ANOMALIES TO THEIR HOME WORLD...",
        layout: "dual-split",
        panels: [
          {
            id: "p72-1",
            soundEffect: "SCANNING... DNA MATCH: SPECIMEN #42!",
            title: "Targeting DNA Sequence",
            caption: "THE MACHINE DOES NOT SCAN WHERE YOU WERE BORN... IT SCANS THE DNA OF THE SPIDER THAT BIT YOU!",
            dialogues: [
              { speaker: "GO-HOME COMPUTER", text: "DNA MATCH DETECTED: EARTH-42. INITIATING TARGET DIMENSIONAL TRANSPORT.", type: "speech" },
              { speaker: "MILES MORALES", text: "Wait... Earth-42?! No! I'm from 1610! STOP THE TRANSPORT!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#2b0018",
              accentColor: "#FF003C",
              pattern: "glitch-matrix"
            },
            description: "Holographic red lasers surrounding Miles inside the transport sphere as the coordinates shift to Earth-42."
          },
          {
            id: "p72-2",
            soundEffect: "ZAAAAAP! FLASH OF PURPLE!",
            title: "Dimensional Displacement",
            caption: "THE FLASH CLEARS. MILES IS SENT TO A WORLD WHERE SPIDER-MAN NEVER EXISTED.",
            dialogues: [
              { speaker: "MIGUEL O'HARA", text: "Where did he go?! HE'S NOT IN BROOKLYN-1610!", type: "shout" },
              { speaker: "GWEN STACY", text: "I'm coming for you, Miles. I promise.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#140026",
              accentColor: "#7A00FF",
              pattern: "neon-city"
            },
            description: "Gwen taking Hobie's custom dimensional watch and stepping through a portal as Miguel looks on furious."
          }
        ]
      }
    ]
  },
  {
    id: "ch-8",
    issueNumber: "MILES MORALES: SPIDER-MAN #8",
    title: "Chapter 8: Beyond the Web of Fate",
    subtitle: "Earth-42 & The Prowler Confrontation",
    arc: "Beyond Canon Arc",
    releaseDate: "EARTH-42 // ISSUE 08 (FINALE PREVIEW)",
    writer: "Phil Lord, Christopher Miller & Kareem Taylor",
    artist: "Justin K. Thompson & Sara Pichelli",
    coverAccent: "from-fuchsia-900 via-purple-900 to-black",
    coverTheme: "dark-prowler",
    summary: "Miles finds himself trapped on Earth-42—a dark, lawless New York where his father passed away and his alternate self became The Prowler. Meanwhile, Gwen Stacy assembles her rogue Spider-Band to launch a multiversal rescue operation!",
    keyEvents: [
      "Realizing Earth-42 has no Spider-Man and is ruled by the Sinister Syndicate",
      "Meeting Uncle Aaron (alive on Earth-42) and being taken to the hideout",
      "The unmasking of Earth-42 Miles G. Morales as The Prowler",
      "Gwen's Spider-Band (Peter B., Hobie, Pavitr, Noir, Peni, Ham) embarking to Earth-42"
    ],
    pages: [
      {
        pageNumber: 1,
        title: "Brooklyn-42 Darkness",
        narration: "EARTH-42. A RAIN-SLICKED DARK BROOKLYN. NO NEON SUNSHINE, NO SPIDER-MAN PATROLLING THE SKIES...",
        layout: "dual-split",
        panels: [
          {
            id: "p81-1",
            title: "The Rain-Slick Alleyway",
            caption: "MILES RUNS TO HIS APARTMENT... BUT HIS FATHER'S NAME IS NOT ON THE MAILBOX.",
            dialogues: [
              { speaker: "MILES MORALES", text: "Dad?! Mom?! ...Dad's memorial plaque is on the wall. He... he died here.", type: "whisper" },
              { speaker: "UNCLE AARON (EARTH-42)", text: "Hold it right there, kid. You got some nerve wearing those clothes in my town.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#0d0317",
              accentColor: "#7A00FF",
              pattern: "dark-alley"
            },
            description: "Miles standing in disbelief under a rain-slick streetlamp as an alive Uncle Aaron steps out with a heavy chain."
          },
          {
            id: "p81-2",
            soundEffect: "CLANK! HEAVY RESTRAINTS!",
            title: "Prowler's Lair",
            caption: "TIED TO A HEAVY PUNCHING BAG. FOOTSTEPS ECHO IN THE DARKNESS.",
            dialogues: [
              { speaker: "MILES MORALES", text: "Uncle Aaron, please! You don't understand! I'm your nephew!", type: "shout" },
              { speaker: "UNCLE AARON (EARTH-42)", text: "I know. But he isn't.", type: "speech" }
            ],
            illustrationTheme: {
              bgColor: "#1a001a",
              accentColor: "#FF003C",
              pattern: "halftone"
            },
            description: "A dark armored silhouette dropping down from the ceiling rafters into the purple neon light."
          }
        ]
      },
      {
        pageNumber: 2,
        title: "Face to Face With Myself",
        narration: "THE MASK SLIDES BACK. DUAL VIOLET RETINA VISORS RETRACT. MILES G. MORALES...",
        layout: "dual-split",
        panels: [
          {
            id: "p82-1",
            soundEffect: "SCHWIIIING! PROWLER CLAWS!",
            title: "Prowler Unmasked",
            caption: "ON THIS EARTH... WITHOUT SPIDER-MAN... MILES MORALES BECAME THE PROWLER.",
            dialogues: [
              { speaker: "MILES G. MORALES (PROWLER)", text: "Your dad is alive in your world? That must be nice.", type: "speech" },
              { speaker: "MILES MORALES", text: "(My bio-electric spark is charging... I'm getting out of here.)", type: "thought" }
            ],
            illustrationTheme: {
              bgColor: "#290029",
              accentColor: "#7A00FF",
              pattern: "spidey-sense"
            },
            description: "High-contrast close-up of Earth-42 Miles G. Morales showing off his clawed metal gauntlets and braided hair."
          },
          {
            id: "p82-2",
            soundEffect: "PORTAL OPENING! KRA-KOW!",
            title: "The Band Assembles",
            caption: "ACROSS THE MULTIVERSE... GWEN STACY OPENS A PORTAL WITH HER NEW TEAM. BEYOND THE SPIDER-VERSE BEGINS!",
            dialogues: [
              { speaker: "GWEN STACY", text: "We're a team now. And we're saving Miles Morales!", type: "shout" },
              { speaker: "PETER B. PARKER", text: "Mayday, hold onto daddy! We're riding out!", type: "shout" },
              { speaker: "SPIDER-PUNK", text: "LET'S SHATTER THE CANON!", type: "shout" }
            ],
            illustrationTheme: {
              bgColor: "#001b29",
              accentColor: "#00D9FF",
              pattern: "speed-lines"
            },
            description: "Gwen, Peter B., Mayday, Spider-Punk, Spider-Man India, Spider-Noir, Peni, and Spider-Ham leaping into a glowing cyan-and-pink dimensional portal together!"
          }
        ]
      }
    ]
  }
];
