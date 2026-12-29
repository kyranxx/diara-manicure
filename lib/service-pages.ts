import type { Faq } from "@/lib/prices"
import { openHours, siteConfig } from "@/lib/site-config"

export type ServicePage = {
  slug: string
  title: string
  shortTitle: string
  description: string
  /** Search description with live prices ({price:text}); `description` is used when a price is missing. */
  priceDescription?: string
  image: string
  heroAlt: string
  intro: string
  bestFor: string[]
  process: string[]
  aftercare: string[]
  relatedArticles: Array<{
    title: string
    href: string
  }>
  /** Matches price list item titles shown on this page; without it the page shows no prices. */
  priceMatch?: RegExp
  /** Matches review texts about this service. */
  reviewMatch: RegExp
  /** Longer explanations of the single services on this page, with the same `{price:text}` as in faqs. */
  details?: Array<{ title: string; text: string }>
  /** `{price:text}` in an answer becomes the live price of the price list item whose title contains the text. */
  faqs: Faq[]
}

const locationFaq = {
  question: "Kde sa nachádzate a dá sa pri salóne parkovať?",
  answer:
    "Salón diara manicure. nájdete v Trnave na Hospodárskej 53. Priamo pred vchodom máme vlastné parkovanie zdarma.",
}

const hoursFaq = {
  question: "Kedy máte otvorené?",
  answer: `Od pondelka do piatka ${openHours}, cez víkend je zatvorené. K nám tak môžete prísť aj podvečer po práci.`,
}

const bookingFaq = {
  question: "Ako sa objednám?",
  answer:
    "Termín si rezervujete online cez Bookio, kde vidíte všetky voľné termíny. Platiť môžete v hotovosti aj kartou.",
}

const cancelFaq = {
  question: "Môžem termín zrušiť alebo presunúť?",
  answer:
    "Áno, kedykoľvek. Dajte nám, prosím, vedieť čo najskôr, aby sme miesto mohli ponúknuť niekomu inému.",
}

export const servicePages: ServicePage[] = [
  {
    slug: "gelove-nechty-trnava",
    title: "Gélové nechty v Trnave",
    shortTitle: "Gélové nechty",
    description:
      "Jemné gélové nechty v Trnave s precíznou modeláciou, doplnením a odporúčaním starostlivosti. Pozrite si cenník a voľné termíny.",
    priceDescription:
      "Gélové nechty v Trnave: nové {price:nechtov - nové}, doplnenie {price:nechtov - doplnenie}. V cene je manikúra aj francúzska. 5,0 ★ na Google, parkovanie zdarma, termíny online.",
    image: "/gelove-nechty-trnava-gallery-47.jpeg",
    heroAlt: "Biela francúzska manikúra na gélových nechtoch v diara manicure. Trnava",
    intro:
      "Gélová modelácia je vhodná, keď chcete pevnejšie nechty, možnosť predĺženia alebo jemné gélové nechty na viac týždňov. V salóne pracujeme pokojne, detailne a s dôrazom na prípravu prirodzeného nechta.",
    bestFor: [
      "klientky, ktoré chcú pevnejší a odolnejší výsledok",
      "predĺženie nechtov alebo korekciu tvaru",
      "jemné gélové nechty, francúzsku manikúru, babyboomer alebo decentné zdobenie",
    ],
    process: [
      "najprv skontrolujeme stav prirodzených nechtov",
      "upravíme nechtové okolie a pripravíme platničku",
      "vymodelujeme tvar a po dohode dokončíme farbu alebo zdobenie",
    ],
    aftercare: [
      "nepoužívajte nechty ako nástroj",
      "pri vode a čistiacich prostriedkoch používajte rukavice",
      "na doplnenie príďte približne po 3 týždňoch",
    ],
    priceMatch: /modelácia|spevnenie prirodzených nechtov gélom|odstránenie|predĺženie nechtu/i,
    reviewMatch: /gél|gel/i,
    details: [
      {
        title: "Nové gélové nechty",
        text: "Nechty predĺžime na šablóny a vymodelujeme tvar aj dĺžku, ktorú si vyberiete. Nová modelácia stojí {price:nechtov - nové} a trvá 2 hodiny a 20 minút. Detailná manikúra a farba sú v cene.",
      },
      {
        title: "Doplnenie gélových nechtov",
        text: "Po troch týždňoch gél pri kožičke odrastie. Pri doplnení odrastenú časť vyrovnáme, necht spevníme a môžete zmeniť farbu aj zdobenie. Doplnenie stojí {price:nechtov - doplnenie} a trvá 2 hodiny.",
      },
      {
        title: "Spevnenie prirodzených nechtov gélom",
        text: "Pre klientky, ktoré majú vlastnú dĺžku, ale nechty sa im lámu. Gél nanesieme na prirodzený necht bez predlžovania, dĺžka zostane vaša. Spevnenie stojí {price:spevnenie prirodzených}, trvá 1 hodinu a 45 minút a v cene je manikúra aj farba.",
      },
      {
        title: "Francúzska manikúra",
        text: "Klasické biele špičky alebo jemnejšia mikro francúzska. Robíme ju pri nových nechtoch, doplnení, spevnení aj pri gélovej báze s gél lakom a neplatí sa za ňu príplatok.",
      },
      {
        title: "Odstránenie gélových nechtov",
        text: "Ak už ďalšiu modeláciu nechcete, gél šetrne zbrúsime a necht upravíme. Odstránenie gélových nechtov stojí {price:odstránenie gélových} a trvá 35 minút, odstránenie akrylových {price:odstránenie akrylových} a 45 minút. Keď pokračujete novou gélovou službou, starý gél odstránime v rámci nej.",
      },
    ],
    faqs: [
      {
        question: "Koľko stoja gélové nechty v Trnave?",
        answer:
          "Nové gélové nechty u nás stoja {price:nechtov - nové}, doplnenie {price:nechtov - doplnenie} a spevnenie prirodzených nechtov {price:spevnenie prirodzených}. V cene je detailná manikúra a výber farby, francúzskej manikúry alebo jemného zdobenia.",
      },
      {
        question: "Ako dlho vydržia gélové nechty?",
        answer:
          "Pri správnej aplikácii a starostlivosti vydržia gélové nechty 3 až 4 týždne. Na doplnenie odporúčame prísť približne každé 3 týždne.",
      },
      {
        question: "Ako dlho trvá modelácia gélových nechtov?",
        answer: "Na nové gélové nechty si vyhraďte 2 hodiny a 20 minút, na doplnenie 2 hodiny.",
      },
      {
        question: "Čo ak sa mi zlomí necht?",
        answer:
          "Zavolajte alebo napíšte SMS a dohodneme sa na termíne. Výmena, oprava alebo predĺženie nechtu mimo doplnenia stojí {price:mimo doplnenia}.",
      },
      {
        question: "Robíte aj dlhé gélové nechty?",
        answer:
          "Áno, nechty predlžujeme na šablóny. Za extrémne dlhé nechty je príplatok {price:extrémne dlhé}.",
      },
      {
        question: "Odstránite aj akrylové nechty z iného salónu?",
        answer:
          "Áno. Odstránenie akrylových nechtov bez ďalšej modelácie stojí {price:odstránenie akrylových}. Ak chcete akryl len zbrúsiť pri doplnení, príplatok je {price:zbrúsenie akrylu}.",
      },
      {
        question: "Je zdobenie v cene?",
        answer:
          "Výber farby, francúzska manikúra a jemné zdobenie sú v cene nových gélových nechtov, doplnenia aj spevnenia. Za extra dizajn je príplatok {price:extra dizajn}.",
      },
      locationFaq,
      hoursFaq,
      bookingFaq,
      cancelFaq,
    ],
    relatedArticles: [
      {
        title: "Koľko stoja gélové nechty v Trnave?",
        href: "/blog/kolko-stoja-gelove-nechty-trnava",
      },
      {
        title: "Nechty na svadbu a ples v Trnave",
        href: "/blog/nechty-na-svadbu-a-ples",
      },
      {
        title: "Ako dlho vydržia gélové nechty?",
        href: "/blog/ako-dlho-vydrzia-gelove-nechty",
      },
      {
        title: "Gél lak alebo gélová modelácia?",
        href: "/blog/rozdiel-gel-lak-gelova-modelacia",
      },
    ],
  },
  {
    slug: "gel-lak-trnava",
    title: "Gél lak v Trnave",
    shortTitle: "Gél lak",
    description:
      "Gél lak v Trnave pre prirodzené nechty s lesklou farbou a rýchlejšou aplikáciou. Pozrite si cenník a voľné termíny.",
    priceDescription:
      "Gél lak v Trnave za {price:gélová báza} vrátane gélovej bázy a detailnej manikúry. Vydrží 2 až 3 týždne. 5,0 ★ na Google, parkovanie zdarma, termíny online.",
    image: "/gelove-nechty-trnava-gallery-32.jpeg",
    heroAlt: "Ružový gél lak na kratšie nechty v Trnave",
    intro:
      "Gél lak je dobrá voľba, keď chcete prirodzený vzhľad, farbu a spevnenie bez predlžovania. Najlepšie funguje na zdravých kratších nechtoch.",
    bestFor: [
      "prirodzené nechty bez predlžovania",
      "rýchlejšiu návštevu a jemný výsledok",
      "klientky, ktoré chcú farbu a lesk na bežné nosenie",
    ],
    process: [
      "upravíme nechtové okolie suchou manikúrou",
      "pripravíme prirodzený necht a nanesieme gél lak",
      "výsledok vytvrdíme v lampe a odporučíme domácu starostlivosť",
    ],
    aftercare: [
      "chráňte nechty pred agresívnou chémiou",
      "olejček na kožičku pomáha udržať okolie nechtu hydratované",
      "pri poškodení gél lak neodtrhávajte",
    ],
    priceMatch: /gél ?lak|géllak/i,
    reviewMatch: /gél ?lak|géllak|gellak/i,
    faqs: [
      {
        question: "Koľko stojí gél lak v Trnave?",
        answer:
          "Gélová báza s gél lakom u nás stojí {price:gélová báza}. V cene je detailná manikúra a výber farby, francúzskej manikúry alebo jemného zdobenia.",
      },
      {
        question: "Ako dlho trvá gél lak?",
        answer: "Na gélovú bázu s gél lakom si vyhraďte hodinu a pol. Detailná manikúra je v tom čase zahrnutá.",
      },
      {
        question: "Ako dlho vydrží gél lak?",
        answer:
          "Gél lak vydrží zvyčajne 2 až 3 týždne. Ak chcete dlhšiu výdrž alebo predĺženie, vhodnejšie sú gélové nechty.",
      },
      {
        question: "Pre aké nechty je gél lak vhodný?",
        answer:
          "Gél lak je vhodný najmä na krátke prirodzené nechty, ktoré chcete spevniť a mať na nich farbu bez predlžovania.",
      },
      {
        question: "Mám krátke a slabé nechty. Čo si mám vybrať?",
        answer:
          "Na krátke nechty sa hodí gélová báza s gél lakom za {price:gélová báza}. Druhá možnosť je spevnenie prirodzených nechtov gélom za {price:spevnenie prirodzených}. Obe služby zahŕňajú detailnú manikúru aj výber farby.",
      },
      locationFaq,
      hoursFaq,
      bookingFaq,
      cancelFaq,
    ],
    relatedArticles: [
      {
        title: "Gél lak alebo gélová modelácia?",
        href: "/blog/rozdiel-gel-lak-gelova-modelacia",
      },
      {
        title: "Ako bezpečne odstrániť gél lak?",
        href: "/blog/ako-bezpecne-odstranit-gel-lak",
      },
      {
        title: "Nechty na svadbu a ples v Trnave",
        href: "/blog/nechty-na-svadbu-a-ples",
      },
      {
        title: "Koľko stoja gélové nechty v Trnave?",
        href: "/blog/kolko-stoja-gelove-nechty-trnava",
      },
    ],
  },
  {
    slug: "manikura-trnava",
    title: "Manikúra v Trnave",
    shortTitle: "Manikúra",
    description:
      "Suchá manikúra v Trnave so zameraním na čisté nechtové okolie, upravený tvar a zdravý prirodzený vzhľad rúk.",
    priceDescription:
      "Suchá manikúra v Trnave za {price:suchá manikúra}, trvá 30 minút. Čisté nechtové okolie a upravený tvar. 5,0 ★ na Google, parkovanie zdarma, termíny online.",
    image: "/studio-960.webp",
    heroAlt: "Interiér salónu diara manicure. v Trnave",
    intro:
      "Manikúra je základ upravených rúk. Hodí sa samostatne aj pred aplikáciou gél laku alebo gélovej modelácie. Pri práci sa sústredíme na čistý detail a prirodzený výsledok.",
    bestFor: [
      "úpravu prirodzených nechtov bez farby",
      "pravidelnú starostlivosť o ruky a nechtové okolie",
      "prípravu pred gél lakom alebo modeláciou",
    ],
    process: [
      "upravíme tvar prirodzených nechtov",
      "vyčistíme a zjemníme nechtové okolie",
      "na záver odporučíme jednoduchú domácu starostlivosť",
    ],
    aftercare: [
      "pravidelne hydratujte ruky a kožičku",
      "nezastrihávajte podráždené nechtové okolie doma príliš hlboko",
      "pri lámavosti nechtov sa poraďte pred výberom služby",
    ],
    priceMatch: /manikúra/i,
    reviewMatch: /manik/i,
    faqs: [
      {
        question: "Čo zahŕňa suchá manikúra?",
        answer:
          "Detailná suchá manikúra zahŕňa čistenie nechtov, odstránenie kožičky, úpravu tvaru nechtov a olejček. Je bez lakovania.",
      },
      {
        question: "Koľko stojí a ako dlho trvá manikúra?",
        answer:
          "Detailná suchá manikúra u nás stojí {price:suchá manikúra} a trvá približne 30 minút.",
      },
      {
        question: "Dá sa manikúra spojiť s gél lakom alebo gélovými nechtami?",
        answer:
          "Áno. Detailná manikúra je súčasťou gél laku, spevnenia aj gélových nechtov, takže ju pri týchto službách nemusíte objednávať zvlášť.",
      },
      {
        question: "Je manikúra aj pre mužov?",
        answer:
          "Áno. Suchá manikúra je bez lakovania, takže sa hodí aj pre mužov. Viac nájdete na našej stránke Pánska manikúra v Trnave.",
      },
      locationFaq,
      hoursFaq,
      bookingFaq,
      cancelFaq,
    ],
    relatedArticles: [
      {
        title: "Pánska manikúra v Trnave",
        href: "/sluzby/panska-manikura-trnava",
      },
      {
        title: "Nechty na svadbu a ples v Trnave",
        href: "/blog/nechty-na-svadbu-a-ples",
      },
      {
        title: "Ako dlho vydržia gélové nechty?",
        href: "/blog/ako-dlho-vydrzia-gelove-nechty",
      },
    ],
  },
  {
    slug: "panska-manikura-trnava",
    title: "Pánska manikúra v Trnave",
    shortTitle: "Pánska manikúra",
    description:
      "Pánska manikúra v Trnave: manikúra pre mužov bez laku, čisté a upravené nechty. Parkovanie zdarma, termíny aj podvečer po práci.",
    image: "/studio-960.webp",
    heroAlt: "Pracovný stôl na manikúru v salóne diara manicure. v Trnave",
    intro:
      "Manikúru robíme aj mužom. Je to naša bežná suchá manikúra bez lakovania: nechty vyčistíme, odstránime kožičku, upravíme tvar a na záver nanesieme olejček. Ruky potom vyzerajú upravene a prirodzene.",
    bestFor: [
      "mužov, ktorí pracujú rukami a chcú mať nechty čisté a upravené",
      "mužov, ktorým je v práci vidieť na ruky, napríklad v kancelárii alebo v obchode",
      "ženíchov a všetkých, ktorých čaká pohovor alebo iná dôležitá udalosť",
      "tých, ktorí ešte na manikúre neboli",
    ],
    process: [
      "najprv vyčistíme nechty a odstránime kožičku",
      "upravíme tvar nechtov podľa toho, čo vám vyhovuje",
      "na záver nanesieme olejček na kožičku, bez lakovania",
    ],
    aftercare: [
      "ruky a kožičku si pravidelne natierajte krémom alebo olejčekom",
      "pri práci s chémiou a čistiacimi prostriedkami noste rukavice",
      "kožičku si doma nevystrihujte, nechajte ju na ďalšiu návštevu",
    ],
    // Only reviews of the manicure itself; the others praise gel nails, colours and French manicure.
    reviewMatch: /úprav\S* nechtov|dôkladn\S* manik|absolvovala manikúru/i,
    details: [
      {
        title: "Manikúra pre mužov bez laku",
        text: "Nechty nelakujeme ani nepredlžujeme. Zostanú prirodzené, len čisté, v peknom tvare a bez prerastenej kožičky.",
      },
      {
        title: "Ruky po manuálnej práci",
        text: "V dielni, na stavbe aj v záhrade dostanú ruky zabrať. Nechty vyčistíme a upravíme ich tvar aj okolie. Keďže na nich nie je lak, pri práci sa nemá čo odlúpiť.",
      },
      {
        title: "Pred svadbou alebo pohovorom",
        text: "Ruky je vidieť pri zoznámení, pri podpise aj na svadobných fotkách. Príďte pár dní vopred a termín si rezervujte radšej skôr, aby ste si mohli vybrať čas.",
      },
      {
        title: "Pre mužov z Trnavy a okolia",
        text: `Salón je na Hospodárskej 53 v Trnave a parkovanie priamo pred vchodom je zdarma. Prísť k nám môžete aj z okolia, napríklad z Cífera, Zavara, Serede alebo Hlohovca. Od pondelka do piatka máme otvorené ${openHours}, takže termín stihnete aj po práci.`,
      },
      {
        title: "Prvýkrát na manikúre",
        text: "Nemusíte nič vedieť ani sa nijako pripravovať. Povedzte nám, čo vám na nechtoch prekáža, a všetko vám vysvetlíme na mieste. Počítajte približne s 30 minútami.",
      },
    ],
    faqs: [
      {
        question: "Robíte aj pánsku manikúru?",
        answer:
          "Áno, muži sú u nás vítaní. Nie je to samostatná služba, objednáte si bežnú manikúru: čistenie nechtov, odstránenie kožičky, úprava tvaru a olejček.",
      },
      {
        question: "Budem mať nalakované nechty?",
        answer:
          "Nie. Pánska manikúra je bez lakovania. Nechty zostanú prirodzené, len čisté a upravené.",
      },
      {
        question: "Ako dlho trvá pánska manikúra?",
        answer: "Približne 30 minút.",
      },
      {
        question: "Ako často chodiť na manikúru?",
        answer:
          "Závisí to od toho, ako rýchlo vám rastú nechty a čo robíte rukami. Ak chcete mať ruky upravené stále, príďte vždy, keď nechty a kožička odrastú. Môžete prísť aj jednorazovo, napríklad pred svadbou.",
      },
      {
        question: "Ako sa objednám?",
        answer:
          "Termín si rezervujete online cez Bookio, kde vidíte všetky voľné termíny. Vyberte si službu Detailná suchá manikúra, je rovnaká pre mužov aj ženy. Platiť môžete v hotovosti aj kartou.",
      },
      locationFaq,
      hoursFaq,
      cancelFaq,
    ],
    relatedArticles: [
      {
        title: "Manikúra v Trnave",
        href: "/sluzby/manikura-trnava",
      },
      {
        title: "Nechty na svadbu a ples v Trnave",
        href: "/blog/nechty-na-svadbu-a-ples",
      },
    ],
  },
]

export function servicePageUrl(slug: string) {
  return `${siteConfig.baseUrl}/sluzby/${slug}`
}

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug) ?? null
}
