import { Chapter } from './types';

export const chapters: Chapter[] = [
  {
    id: 'intro',
    title: 'Inleiding & Advanced Organizer',
    estimatedTime: 5,
    type: 'content',
    activationQuestion: "Kijk eens naar de afbeelding hieronder. Welke vijf grote perspectieven herken je die invloed hebben op hoe een adolescent zich ontwikkelt?",
    content: [
      {
        title: "Welkom bij 'De Leerling in Ontwikkeling'",
        text: "In dit leerpad duiken we in het hoofd, het hart en de omgeving van de adolescent. Als leraar in spe is het cruciaal om te begrijpen wie die 12- tot 18-jarige voor je neus eigenlijk is. Is het gewoon een lastige puber, of is er meer aan de hand?",
      },
      {
        title: "Het Grote Plaatje",
        text: "Hieronder zie je de 'Advanced Organizer'. Dit schema vat samen waar we in dit leerpad doorheen gaan. We kijken naar de adolescent vanuit 5 verschillende brillen (perspectieven). Gebruik dit beeld als kapstok voor de rest van de cursus.",
        image: "https://notebooklm.google.com/notebook/e09e1834-31e9-4672-9907-28d88e02d68e/resource/03158c67-640f-4886-9a2c-90b561c21051", 
        imageCaption: "De 5 perspectieven op ontwikkeling: Behaviorisme, Psychoanalyse, Cognitief, Systemisch en Evolutionair."
      }
    ]
  },
  {
    id: 'adolescentie',
    title: 'De Adolescentie als Fase',
    estimatedTime: 10,
    type: 'content',
    activationQuestion: "Denk terug aan je eigen tienerjaren. Wat was voor jou de grootste uitdaging: je veranderende lichaam, de druk van school, of de verwachtingen van vrienden?",
    content: [
      {
        title: "Meer dan alleen puberteit",
        text: "De termen 'puberteit' en 'adolescentie' worden vaak door elkaar gebruikt, maar zijn niet hetzelfde. Puberteit verwijst naar het biologische rijpingsproces (geslachtsrijp worden). Adolescentie is de bredere periode tussen kindertijd en volwassenheid, waarin ook sociale, emotionele en cognitieve veranderingen plaatsvinden."
      },
      {
        title: "Ontwikkelingstaken (Havighurst)",
        text: "Volgens Havighurst moet een adolescent specifieke 'taken' volbrengen om succesvol op te groeien. Lukt dit? Dan ervaren ze welzijn. Lukt het niet? Dan ontstaat er druk of ongeluk.",
        list: [
          "Autonomie verwerven t.o.v. ouders",
          "Een eigen identiteit vormen",
          "Omgaan met veranderende sociale rollen",
          "Acceptatie van het eigen lichaam"
        ]
      },
      {
        title: "Generaties: Z en Alpha",
        text: "De jongeren in je klas behoren tot Generatie Z (iGen) of Generatie Alpha (Screenagers). Technologie is voor hen geen hulpmiddel, maar een ecosysteem waarin ze leven. Dit beïnvloedt hun identiteitsvorming en sociale interacties fundamenteel."
      }
    ],
    hingeQuestions: [
      {
        id: 'q2-1',
        question: "Wat is het verschil tussen puberteit en adolescentie?",
        options: [
          { id: 'a', text: "Er is geen verschil.", isCorrect: false, feedback: "Er is wel degelijk een onderscheid." },
          { id: 'b', text: "Puberteit is biologisch/fysiek, adolescentie is het bredere psychologische en sociale proces.", isCorrect: true, feedback: "Correct! Puberteit is onderdeel van de adolescentie." },
          { id: 'c', text: "Adolescentie stopt bij 16 jaar, puberteit gaat door tot 25.", isCorrect: false, feedback: "Onjuist, adolescentie loopt vaak door tot in de vroege twintig." }
        ]
      },
      {
        id: 'q2-2',
        question: "Welk fenomeen beschreef G. Stanley Hall met 'Storm and Stress'?",
        options: [
          { id: 'a', text: "Het slechte weer in de herfst.", isCorrect: false, feedback: "Nee :)" },
          { id: 'b', text: "De emotionele onrust, conflicten en risicogedrag die vaak (maar niet altijd) voorkomen tijdens de adolescentie.", isCorrect: true, feedback: "Juist. Hoewel nu genuanceerd, blijft emotionele intensiteit een kenmerk." },
          { id: 'c', text: "De druk van examens op school.", isCorrect: false, feedback: "Te specifiek." }
        ]
      },
      {
        id: 'q2-3',
        question: "Wat is een 'ontwikkelingstaak'?",
        options: [
          { id: 'a', text: "Huiswerk dat je moet maken voor psychologie.", isCorrect: false, feedback: "Nee." },
          { id: 'b', text: "Een fysieke mijlpaal zoals leren lopen.", isCorrect: false, feedback: "Dat is maturatie, niet per se een taak in deze context." },
          { id: 'c', text: "Een opgave die zich aandient in een bepaalde levensfase en die, indien volbracht, leidt tot welzijn en succes in latere taken.", isCorrect: true, feedback: "Correct, zoals gedefinieerd door Havighurst." }
        ]
      }
    ]
  },
  {
    id: 'perspectieven-1',
    title: 'Visies: Behaviorisme & Psychoanalyse',
    estimatedTime: 12,
    type: 'content',
    activationQuestion: "Wordt gedrag volledig bepaald door straf en beloning, of spelen onbewuste conflicten uit onze kindertijd de hoofdrol?",
    content: [
      {
        title: "Het Behaviorisme: Gedrag is geleerd",
        text: "Behavioristen (Watson, Skinner, Pavlov) kijken enkel naar observeerbaar gedrag. Ze geloven dat ontwikkeling het gevolg is van conditionering.",
        list: [
          "Klassieke conditionering (Pavlov): Leren door associatie (bijv. angstreacties).",
          "Operante conditionering (Skinner): Leren door gevolgen. Beloning (bekrachtiging) doet gedrag toenemen, straf doet het afnemen."
        ]
      },
      {
        title: "Sociaal Leren (Bandura)",
        text: "Bandura voegde hieraan toe dat we ook leren door te kijken naar anderen (modeling/imitatie). Denk aan het Bobo Doll experiment: kinderen die agressie zagen, werden zelf agressiever."
      },
      {
        title: "De Psychoanalyse: Het onbewuste (Freud & Erikson)",
        text: "Freud legde de focus op driften en onbewuste conflicten. Erikson bouwde hierop voort maar keek naar de hele levensloop. Voor de adolescent staat de crisis 'Identiteit vs. Rolverwarring' centraal. Wie ben ik? Waar hoor ik bij?"
      }
    ],
    hingeQuestions: [
      {
        id: 'q3-1',
        question: "Een leerling werkt hard omdat hij hoopt op een goed punt (en lof van de leraar). Welk principe is dit?",
        options: [
          { id: 'a', text: "Klassieke conditionering", isCorrect: false, feedback: "Nee, dat gaat over reflexen/associaties." },
          { id: 'b', text: "Operante conditionering (Positieve bekrachtiging)", isCorrect: true, feedback: "Juist! Het gedrag neemt toe door een aangenaam gevolg." },
          { id: 'c', text: "Psychoanalyse", isCorrect: false, feedback: "Dit gaat over onbewuste driften." }
        ]
      },
      {
        id: 'q3-2',
        question: "Wat is volgens Erikson de centrale crisis van de adolescentie?",
        options: [
          { id: 'a', text: "Vertrouwen vs. Wantrouwen", isCorrect: false, feedback: "Dit is voor baby's." },
          { id: 'b', text: "Vlijt vs. Minderwaardigheid", isCorrect: false, feedback: "Dit is voor het lagere schoolkind." },
          { id: 'c', text: "Identiteit vs. Rolverwarring", isCorrect: true, feedback: "Correct. De zoektocht naar 'Wie ben ik?'." }
        ]
      },
      {
        id: 'q3-3',
        question: "Wat toonde het Bobo Doll experiment van Bandura aan?",
        options: [
          { id: 'a', text: "Dat kinderen leren door observatie (modelling).", isCorrect: true, feedback: "Juist. Ze imiteerden het agressieve gedrag." },
          { id: 'b', text: "Dat straf altijd werkt.", isCorrect: false, feedback: "Incorrect." },
          { id: 'c', text: "Dat agressie aangeboren is.", isCorrect: false, feedback: "Nee, het toonde aan dat het aangeleerd kan worden." }
        ]
      }
    ]
  },
  {
    id: 'perspectieven-2',
    title: 'Visies: Cognitief & Contextueel',
    estimatedTime: 12,
    type: 'content',
    activationQuestion: "Kan een 14-jarige op dezelfde manier redeneren als een volwassene? Waarom wel/niet?",
    content: [
      {
        title: "Cognitieve Ontwikkeling (Piaget)",
        text: "Piaget stelde dat kinderen door 4 stadia gaan. Adolescenten komen in het 'Formeel-Operationele stadium'. Ze kunnen nu:",
        list: [
          "Abstract denken (over liefde, rechtvaardigheid).",
          "Hypothetisch-deductief redeneren ('Wat als...?').",
          "Reflecteren op hun eigen denken (metacognitie)."
        ]
      },
      {
        title: "Adolescent Egocentrisme",
        text: "Door dit nieuwe denkvermogen ontstaan tijdelijke denkfouten: het 'imaginair publiek' (denken dat iedereen naar je kijkt) en de 'persoonlijke fabel' (denken dat jij uniek bent en jou niets kan overkomen)."
      },
      {
        title: "Contextuele Visie (Bronfenbrenner)",
        text: "Ontwikkeling gebeurt niet in een vacuüm. Het Bio-ecologisch model toont hoe verschillende systemen invloed hebben:",
        list: [
          "Microsysteem: Directe omgeving (gezin, school, vrienden).",
          "Mesosysteem: Interactie tussen micro's (bijv. oudercontact).",
          "Exosysteem: Indirecte invloed (werk van ouders).",
          "Macrosysteem: Cultuur en wetten."
        ]
      }
    ],
    hingeQuestions: [
      {
        id: 'q4-1',
        question: "Een leerling denkt: 'Niemand begrijpt hoe ik me voel, mijn verdriet is uniek.' Hoe noemt Elkind dit?",
        options: [
          { id: 'a', text: "Imaginair publiek", isCorrect: false, feedback: "Dat is het idee dat iedereen naar je kijkt." },
          { id: 'b', text: "Persoonlijke fabel", isCorrect: true, feedback: "Correct! Het geloof in de eigen uniekheid en onkwetsbaarheid." },
          { id: 'c', text: "Objectpermanentie", isCorrect: false, feedback: "Dit is een concept voor baby's." }
        ]
      },
      {
        id: 'q4-2',
        question: "In welk systeem van Bronfenbrenner bevindt zich de relatie tussen de leraar en de ouders?",
        options: [
          { id: 'a', text: "Microsysteem", isCorrect: false, feedback: "Dat zijn de relaties van het kind zelf." },
          { id: 'b', text: "Mesosysteem", isCorrect: true, feedback: "Juist! De verbinding tussen twee microsystemen." },
          { id: 'c', text: "Macrosysteem", isCorrect: false, feedback: "Dat is de cultuur." }
        ]
      },
      {
        id: 'q4-3',
        question: "Wat is 'Scaffolding' (Vygotsky)?",
        options: [
          { id: 'a', text: "Een gebouw stutten.", isCorrect: false, feedback: "Letterlijk wel, maar niet in psychologie." },
          { id: 'b', text: "Tijdelijke ondersteuning bieden net boven het niveau van de leerling (in de zone van naaste ontwikkeling).", isCorrect: true, feedback: "Correct." },
          { id: 'c', text: "Het straffen van ongewenst gedrag.", isCorrect: false, feedback: "Dat is behaviorisme." }
        ]
      }
    ]
  },
  {
    id: 'synthese',
    title: 'Synthese: Het Puberbrein',
    estimatedTime: 15,
    type: 'media',
    activationQuestion: "Kies hieronder hoe je de leerstof wil verwerken: Luisteren of Kijken?",
    content: [
      {
        title: "Kies je leervorm",
        text: "Je hebt nu de theorie doorlopen. Tijd om alles samen te brengen. Hieronder vind je een podcast en een videopresentatie. Kies wat voor jou het beste werkt om het totaalplaatje van 'het puberbrein' en de theorieën te snappen."
      }
    ]
  },
  {
    id: 'flashcards',
    title: 'Zelftoets: Flashcards',
    estimatedTime: 5,
    type: 'flashcards',
    activationQuestion: "Ken je de begrippen? Test jezelf.",
    flashcards: [
      { id: 'f1', front: "Nature vs. Nurture", back: "Debat over de invloed van aanleg (genen) versus omgeving (opvoeding/ervaring) op ontwikkeling." },
      { id: 'f2', front: "Continuïteit vs. Discontinuïteit", back: "Is ontwikkeling een geleidelijk proces (helling) of verloopt het in plotse sprongen/stadia (trap)?" },
      { id: 'f3', front: "Plasticiteit", back: "De kneedbaarheid van de mens; het vermogen om te veranderen door nieuwe ervaringen." },
      { id: 'f4', front: "Kritieke periode", back: "Een specifiek tijdsvenster waarin bepaalde stimuli MOETEN aanwezig zijn voor normale ontwikkeling (bv. visus)." },
      { id: 'f5', front: "Gevoelige periode", back: "Een periode waarin iemand extra ontvankelijk is voor invloeden (bv. taal leren), maar verandering is later nog mogelijk." },
      { id: 'f6', front: "Maturatie", back: "Biologisch rijpingsproces, genetisch bepaald (bv. leren lopen)." },
      { id: 'f7', front: "Identiteit vs. Rolverwarring", back: "De 5e fase van Erikson (adolescentie): zoektocht naar wie men is en waar men thuishoort." },
      { id: 'f8', front: "Assimilatie (Piaget)", back: "Nieuwe informatie inpassen in bestaande schema's (een 'kameel' een 'paard' noemen)." },
      { id: 'f9', front: "Accommodatie (Piaget)", back: "Bestaande schema's aanpassen aan nieuwe informatie (leren wat het verschil is tussen paard en kameel)." },
      { id: 'f10', front: "Zone van Naaste Ontwikkeling (Vygotsky)", back: "Het verschil tussen wat een kind alleen kan en wat het kan met hulp." },
      { id: 'f11', front: "Microsysteem (Bronfenbrenner)", back: "De directe omgeving van het individu (gezin, school, vrienden)." }
    ]
  }
];