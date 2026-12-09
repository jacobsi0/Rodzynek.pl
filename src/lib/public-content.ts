export type Locale = "pl" | "en";
export type PublicRouteKey = "home" | "about" | "workshops" | "project" | "team" | "contact";

export const defaultLocale: Locale = "pl";
export const locales = ["pl", "en"] as const;

export const publicPaths: Record<Locale, Record<PublicRouteKey, string>> = {
  pl: {
    home: "/",
    about: "/o-nas",
    workshops: "/warsztaty",
    project: "/projekt",
    team: "/zespol",
    contact: "/kontakt",
  },
  en: {
    home: "/en",
    about: "/en/about",
    workshops: "/en/workshops",
    project: "/en/project",
    team: "/en/team",
    contact: "/en/contact",
  },
};

export const publicSectionIds: Record<Locale, Record<Exclude<PublicRouteKey, "home">, string>> = {
  pl: {
    about: "o-nas",
    workshops: "warsztaty",
    project: "projekt",
    team: "zespol",
    contact: "kontakt",
  },
  en: {
    about: "about",
    workshops: "workshops",
    project: "project",
    team: "team",
    contact: "contact",
  },
};

const routeKeys = Object.keys(publicPaths.pl) as PublicRouteKey[];

export function getPublicPath(locale: Locale, route: PublicRouteKey): string {
  return publicPaths[locale][route];
}

export function getHomeSectionHref(
  locale: Locale,
  section: Exclude<PublicRouteKey, "home">,
): string {
  return `${publicPaths[locale].home}#${publicSectionIds[locale][section]}`;
}

export function getRouteKeyForPath(pathname: string): PublicRouteKey | undefined {
  const normalized = normalizePathname(pathname);
  for (const locale of locales) {
    for (const key of routeKeys) {
      if (normalizePathname(publicPaths[locale][key]) === normalized) return key;
    }
  }
  return undefined;
}

export function getLocaleForPath(pathname: string): Locale {
  return normalizePathname(pathname).startsWith("/en") ? "en" : "pl";
}

export function getEnglishRedirectPath(pathname: string): string | undefined {
  const normalized = normalizePathname(pathname);
  for (const key of routeKeys) {
    if (normalizePathname(publicPaths.pl[key]) === normalized) {
      return publicPaths.en[key];
    }
  }
  return undefined;
}

export function normalizePathname(pathname: string): string {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

export const publicContent = {
  pl: {
    site: {
      quickHelp: {
        label: "Potrzebujesz pomocy teraz?",
        shortLabel: "Pomoc",
        description: "Bezpłatne, całodobowe telefony zaufania dla dzieci i młodzieży w Polsce.",
        closeLabel: "Zamknij",
      },
      skipLink: "Przejdź do treści",
      homeAria: "Rodzynek.pl - strona główna",
      nav: {
        about: "O nas",
        workshops: "Warsztaty",
        project: "Projekt",
        team: "Zespół",
      },
      contact: "Kontakt",
      invite: "Zaproś nas",
      languageLabel: "English",
      languageAria: "Switch to English",
      theme: {
        switchToDark: "Włącz tryb ciemny",
        switchToLight: "Włącz tryb jasny",
      },
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
      copyright: "© 2025 Rodzynek.pl",
      madeBy: "Made with 🤎 by jacobs ®",
    },
    hero: {
      badge: "Rówieśniczo • Profilaktyka • Młodzież",
      titleBefore: "Nie musisz przez to ",
      titleEmphasis: "przechodzić sam.",
      titleAfter: "",
      body: "Jesteśmy studentami Uniwersytetu Łódzkiego. Wierzymy, że rozmowa rówieśnika z rówieśnikiem zmienia więcej niż jakikolwiek podręcznik. Warsztaty o presji społecznej - przez młodych, dla młodych.",
      primaryCta: "Nasze warsztaty",
      secondaryCta: "Poznaj nas",
      collage: {
        workshop: {
          caption: "Warsztaty w XXXIV LO",
          alt: "Zespół Rodzynka trzyma plakat przygotowany podczas warsztatów w Łodzi.",
        },
        backstage: {
          caption: "Kulisy Rodzynka",
          alt: "Trzy osoby z zespołu Rodzynka rozmawiają przed budynkiem.",
        },
        beYourself: {
          title: "Nie musisz udawać",
          body: "Możesz być sobą, nawet jeśli masz inne zdanie niż reszta grupy.",
        },
        sayNo: {
          title: "Możesz powiedzieć NIE",
          body: "Gdy coś Ci nie pasuje, możesz po prostu powiedzieć „Nie, dzięki”.",
        },
      },
      marquee: [
        "Asertywność",
        "Granice",
        "FOMO",
        "Empatia",
        "Zdrowie cyfrowe",
        "Samoocena",
        "Komunikacja",
        "Mediacja rówieśnicza",
        "Zaufanie",
        "Wsparcie",
      ],
    },
    about: {
      quoteTitle: "Hej, chcesz pogadać?",
      quoteBody:
        "Czasem właśnie tego pytania brakuje najbardziej. Rodzynek.pl powstał po to, żeby młodzi ludzie częściej zauważali siebie nawzajem i reagowali, kiedy ktoś zostaje sam z presją.",
      tags: ["Młodzież", "Rozmowa", "Wsparcie", "Bez presji"],
      whyLabel: "Czemu Rodzynek?",
      whyBody:
        "Rodzynkiem z początku był Iwo, bo naturalnie objął tę rolę w grupie składającej się z trzech kobiet i jego. Jednak z czasem okazało się, że każdy z nas był lub bywa Rodzynkiem. To nie tylko symbol naszej wyjątkowej współpracy i zgranej dynamiki, ale też metafora tego, co spotyka każdego z nas: bycia wykluczonym, obserwowanym z boku, czasem wydłubywanym i odsuwanym na dalszy plan jak rodzynki w cieście.",
      label: "O nas",
      titleBefore: "Jesteśmy grupą młodych ludzi - ",
      titleEmphasis: "taką samą jak Wy.",
      paragraphs: [
        "Projekt Rodzynek.pl stworzyliśmy, bo sami doświadczaliśmy presji, wykluczenia i momentów, w których brakowało nam kogoś, kto po prostu zauważy i zapyta: „Hej, chcesz pogadać?”.",
        "Teraz wiemy, jak ważne jest reagowanie na presję rówieśniczą i dbanie o siebie nawzajem, ale bardzo długo nie potrafiliśmy tego robić. Właśnie dlatego powstał Rodzynek - by zwrócić młodym uwagę na to, że powinni być dla siebie wsparciem, a nie kolejnym źródłem stresu, którego w szkolnej rzeczywistości jest już wystarczająco.",
      ],
      highlights: [
        [
          "Tacy sami jak Wy",
          "Mówimy z perspektywy młodych ludzi, którzy sami znają presję i wykluczenie.",
        ],
        [
          "Rozmowa zamiast wykładu",
          "Nie przychodzimy pouczać. Chcemy słuchać, pytać i tworzyć przestrzeń do szczerej rozmowy.",
        ],
        [
          "Wsparcie rówieśnicze",
          "Zwracamy uwagę na to, że młodzi mogą być dla siebie wsparciem, a nie kolejnym źródłem stresu.",
        ],
      ],
    },
    workshops: {
      label: "Warsztaty",
      titleBefore: "Co robimy ",
      titleEmphasis: "razem?",
      intro: {
        before: "Spotkania interaktywne, bezpieczne i dostosowane do wieku. Nie mówimy ",
        firstEmphasis: "do",
        middle: " młodzieży - rozmawiamy ",
        secondEmphasis: "z",
        after: " nią.",
      },
      availabilityNotice: "Pozostały 2 miejsca na warsztaty w nadchodzącym roku szkolnym (26-27).",
      capacityNotice:
        "Jesteśmy w stanie zrealizować maksymalnie 3 warsztaty w roku szkolnym, aby zapewnić pełne zaangażowanie i dopasować warsztaty do konkretnej klasy.",
      showMore: "Pokaż więcej",
      showLess: "Pokaż mniej",
      formatLabel: "Forma:",
      items: [
        {
          title: "“Masz głos” - pilotaż tworzony RAZEM z młodzieżą",
          intro:
            "Nie przychodzimy z gotowymi rozwiązaniami ani narzucanymi działaniami. Dajemy narzędzia i bezpieczną przestrzeń, a młodzież mówi, co jest dla niej ważne - bo to ona najlepiej wie, czego potrzebuje.",
          body: [
            "Na warsztacie nie ma wykładów - są ćwiczenia, rozmowa i pomysły osób, które znają szkolną codzienność od środka.",
          ],
          detailsTitle: "Podczas warsztatu:",
          details: [
            "zastanowimy się, skąd bierze się presja i gdzie najczęściej pojawia się w szkolnej codzienności,",
            "wymyślimy, jak reagować na nią po swojemu, po ludzku, bez udawania,",
            "sprawdzimy, co działa w Waszej szkole, a co wymaga zmiany,",
            "zbierzemy pomysły, z których może powstać autorski scenariusz prowadzony później przez uczniów dla innych klas.",
          ],
          tags: ["60 minut"],
        },
        {
          title: "„BEZ presji” - warsztat o zjawisku presji rówieśniczej i budowaniu wspólnoty.",
          intro:
            "Gotowy scenariusz dla klas, które potrzebują konkretnych narzędzi i bezpiecznego wprowadzenia w temat.",
          detailsTitle: "Na warsztacie:",
          details: [
            "uczniowie dowiedzą się, czym jest presja rówieśnicza i skąd się bierze",
            "uczniowie przećwiczą stosowanie asertywnych komunikatów",
            "pokażemy jak ważne jest wspieranie się i stawanie w swojej obronie",
          ],
          format:
            "ćwiczenia interaktywne, praca w parach i grupach, dużo ruchu i rozmowy. Zero wykładów, zero oceniania.",
          tags: ["60 minut"],
        },
      ],
    },
    project: {
      label: "Cel",
      titleBefore: "Budujemy system ",
      titleEmphasis: "wsparcia rówieśniczego.",
      paragraphs: [
        "Naszym celem jest reintegracja grup rówieśniczych i budowa systemu wsparcia rówieśniczego.",
        "Demokratyzujemy przestrzeń szkolną poprzez zajęcia profilaktyczne prowadzone przez młodzież, a nie tylko dla młodzieży. Opieramy warsztaty na ich wiedzy z doświadczenia, bo to młodzi najlepiej wiedzą, z czym mierzą się na co dzień.",
      ],
      cta: "Chcesz działać razem? Napisz do nas",
      approachLabel: "Nasze podejście",
      approach: [
        "Nie narzucamy gotowych rozwiązań - wypracowujemy je wspólnie z młodzieżą.",
        "Nie pouczamy - rozmawiamy.",
        "Nie udajemy, że wiemy wszystko - chcemy słuchać.",
      ],
      actions: [
        [
          "Reintegrujemy grupy",
          "Pomagamy klasom i grupom rówieśniczym odbudowywać kontakt, zaufanie i poczucie wspólnoty.",
        ],
        [
          "Szkolimy liderów równieśniczych",
          "Wzmacniamy osoby, które mogą później prowadzić działania rówieśnicze w swoich szkołach.",
        ],
        [
          "Tworzymy przestrzeń",
          "Budujemy miejsce, w którym młodzi nie muszą udawać i mogą mówić o tym, co naprawdę ważne.",
        ],
      ],
      whatLabel: "Co robimy?",
      whatBody:
        "Prowadzimy warsztaty, szkolimy liderów rówieśniczych i tworzymy przestrzeń, w której nie musisz udawać. Wierzymy, że prawdziwa zmiana zaczyna się od małych kroków i od ludzi, którzy są obok.",
      closing: "",
    },
    team: {
      label: "Nasz zespół",
      titleBefore: "Ludzie za ",
      titleEmphasis: "Rodzynkiem",
      intro: "",
      photoSoon: "Zdjęcie wkrótce",
      contactLead: "Chcesz działać razem?",
      contactLink: "Napisz do nas →",
      members: [
        ["Kornelia Łabieniec", "KŁ"],
        ["Iwo Nalbach", "IN"],
        ["Zuzanna Malinowska", "ZM"],
        ["Lena Drogosz", "LD"],
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Chcesz mieć nas u siebie?",
      intro:
        "Jesteś nauczycielem, pedagogiem, animatorem lub działasz w NGO? Napisz do nas - ustalimy szczegóły i przyjedziemy z warsztatem.",
      info: [
        ["E-mail", "rodzynekpl.kontakt@gmail.com"],
        ["Baza działań", "Łódź & okolice (i nie tylko)"],
        ["Instagram", "@rodzynekedu"],
      ],
      formAria: "Formularz kontaktowy Rodzynek.pl",
      formTitle: "Zaproś Rodzynek 🍇",
      responseTime: "Odpowiadamy w ciągu ~24 godzin.",
      fields: {
        name: ["Imię i nazwisko", "np. Anna Kowalska"],
        email: ["E-mail", "anna@szkola.edu.pl"],
        org: ["Instytucja / Organizacja", "np. SP nr 5 w Łodzi"],
        topic: "Interesuje mnie",
        timeframe: ["Preferowany termin", "np. Październik 2026, I kwartał 2027"],
        message: ["Wiadomość (opcjonalnie)", "Powiedz nam coś więcej…"],
        website: "Strona www",
      },
      options: [
        "Warsztat dla szkoły ponadpodstawowej",
        "Warsztat dla szkoły podstawowej (kl. 7-8)",
        "Inne - opisz poniżej",
      ],
      buttons: {
        submit: "Wyślij zgłoszenie",
        sending: "Wysyłam…",
        sent: "Wysłano!",
      },
      privacy:
        "Wysyłając formularz wyrażasz zgodę na przetwarzanie podanych danych (imię, e-mail, instytucja) wyłącznie w celu odpowiedzi na zgłoszenie. Dane nie są udostępniane stronom trzecim.",
      validation: {
        name: "Podaj imię i nazwisko",
        email: "Niepoprawny adres e-mail",
        org: "Podaj nazwę instytucji",
        timeframe: "Podaj preferowany termin",
        spam: "spam",
      },
      toasts: {
        invalidTitle: "Sprawdź formularz",
        invalidDescription: "Niektóre pola wymagają poprawy.",
        errorTitle: "Nie udało się wysłać",
        errorDescription: "Spróbuj ponownie za chwilę albo napisz na rodzynekpl.kontakt@gmail.com.",
        successTitle: "Wysłano!",
        successDescription: "Odezwiemy się w ciągu ~24 godzin.",
      },
    },
    helplines: {
      badge: "Wsparcie kryzysowe",
      titleBefore: "Potrzebujesz pomocy ",
      titleEmphasis: "tu i teraz?",
      subtitle:
        "Jeśli mierzysz się z kryzysem, czujesz przytłoczenie lub po prostu potrzebujesz z kimś porozmawiać – nie zostawaj z tym sam. Pomoc jest bezpłatna, dyskretna i dostępna dla każdego.",
      callAction: "Zadzwoń teraz",
      features: {
        free: "Bezpłatnie",
        anonymous: "Anonimowo",
        available247: "Dostępne 24/7",
      },
      items: [
        {
          number: "116 111",
          rawNumber: "116111",
          name: "Telefon Zaufania dla Dzieci i Młodzieży",
          operator: "Fundacja Dajemy Dzieciom Siłę",
          description:
            "Całodobowa, bezpłatna i anonimowa linia pomocy psychologicznej i wsparcia w każdej trudnej sytuacji.",
          badge: "Dzieci i Młodzież",
          hours: "Całodobowo 24/7",
        },
        {
          number: "800 12 12 12",
          rawNumber: "800121212",
          name: "Dziecięcy Telefon Zaufania RPD",
          operator: "Rzecznik Praw Dziecka",
          description:
            "Bezpłatny telefon wsparcia psychologicznego i prawnego dla młodych ludzi oraz ich opiekunów.",
          badge: "Dzieci i Opiekunowie",
          hours: "Całodobowo 24/7",
        },
        {
          number: "22 484 88 01",
          rawNumber: "224848801",
          name: "Antydepresyjny Telefon Zaufania",
          operator: "Fundacja ITAKA",
          description:
            "Pomoc psychologiczna dla osób zmagających się z depresją, obniżonym nastrojem i lękiem.",
          badge: "Wsparcie psychologiczne",
          hours: "pn.–pt. 15:00–20:00",
        },
      ],
    },
    instagram: {
      label: "Social Media",
      titleBefore: "Bądź z nami na ",
      titleEmphasis: "Instagramie",
      subtitle:
        "Zobacz nasze najnowsze wpisy, kulisy warsztatów i relacje z konferencji na profilu @rodzynekedu.",
      handle: "@rodzynekedu",
      url: "https://www.instagram.com/rodzynekedu/",
      followButton: "Obserwuj @rodzynekedu",
      readMore: "Czytaj więcej",
      openOnInstagram: "Otwórz na IG",
      unmute: "Włącz dźwięk",
      mute: "Wycisz dźwięk",
      likesLabel: "Polubienia",
      commentsLabel: "Komentarze",
      sharesLabel: "Udostępnienia",
      repostsLabel: "Ponowne publikacje",
      showAllPosts: "Pokaż wszystkie posty",
      showFewerPosts: "Pokaż pierwsze 4 posty",
      posts: [
        {
          url: "https://www.instagram.com/p/DgnPMxOiKeF/",
          date: "6 grudnia",
          tag: "Warsztaty • Łódź",
          title: "Zrobiło się profesjonalnie….",
          excerpt: "Zrobiło się profesjonalnie…. #warsztaty #młodziwłodzi #łódź #profilaktyka #presjarówieśnicza",
          likes: "31", comments: "0", shares: "0", reposts: "1", type: "Karuzela",
          media: { type: "image" as const, image: "/instagram/posts/dgnpmx-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DgiYFZkiN_K/",
          date: "4 grudnia",
          tag: "Konferencja • Fundacja Edukabe",
          title: "Od pomysłu do dużej konferencyjnej sceny",
          excerpt: "Mieliśmy okazję wziąć udział w konferencji organizowanej we współpracy z Fundacją Edukabe, podczas której zaprezentowaliśmy nasz projekt @rodzynekedu i opowiedzieliśmy o jego idei.",
          caption: { paragraphs: [
            "Mieliśmy okazję wziąć udział w konferencji organizowanej we współpracy z Fundacją Edukabe, podczas której zaprezentowaliśmy nasz projekt @rodzynekedu i opowiedzieliśmy o jego idei.",
            "Od pomysłu do dużej konferencyjnej sceny! Możliwość podzielenia się tym, co tworzymy, opowiedzenia o naszych działaniach i zwrócenia uwagi na to, jak presja rówieśnicza wpływa na codzienne wybory młodych ludzi, była dla nas czymś więcej niż tylko wystąpieniem.",
            "Cieszymy się, że mogliśmy zaprezentować nasz projekt, podzielić się jego ideą i dać temu ważnemu tematowi przestrzeń, na jaką zasługuje. To dla nas kolejne cenne doświadczenie i ogromna motywacja do dalszego działania! 💙 #mlodzież #lodz #warsztatywszkole",
          ] },
          likes: "31", comments: "0", shares: "0", reposts: "2", type: "Karuzela",
          media: { type: "image" as const, image: "/instagram/posts/dgiyfzk-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DeL5GoADJdn/",
          date: "7 października",
          tag: "Zdrowie psychiczne • Konferencja",
          title: "Życie warte jest rozmowy",
          excerpt: "Moglibyśmy zapisać tutaj bardzo wiele słów próbując przekazać wam chociaż część wiedzy zdobytej podczas konferencji.",
          caption: { paragraphs: [
            "Moglibyśmy zapisać tutaj bardzo wiele słów próbując przekazać wam chociaż część wiedzy zdobytej podczas konferencji- od teorii, mówiącej dlaczego w ogóle mózg nastolatka działa w sposób, który jest zwyczajnie podatny na ryzykowne zachowania, po sposoby radzenia sobie z kryzysem w szkołach.",
            "Ale spróbujemy się podzielić tym co rzeczywiście poruszyło nasze serca, a nie tylko umysły. Przemoc rówieśnicza aż 7-krotnie zwiększa ryzyko podjęcia próby samp***czek. 💔 O tym nie mówi się w telewizji. Szkoły często milczą po tragedii, a młodzi ludzie zostają sami ze strachem i bagatelizowaniem ich problemów.",
            "Nie zgadzamy się na brak reakcji wobec cierpienia. Każdy ma prawo do przeżywania ciężkich stanów emocjonalnych. Życie warte jest rozmowy. Bądź uważny, zapytaj dziś kogoś: „Jak się DZIŚ czujesz?”, to proste pytanie może uratować czyjś świat.",
            "Jeśli przeżywasz kryzys lub chcesz pomóc innym, nie jesteś sam. Darmową i anonimową pomoc znajdziesz na @zyciewartejestrozmowy. Walcz o siebie, jesteś ważny! ❤️‍🩹 #zyciewartejestrozmowy #otwarcieozdrowiupsychicznym #rodzynek #mlodziez",
          ] },
          likes: "25", comments: "0", shares: "0", reposts: "1", type: "Karuzela",
          media: { type: "image" as const, image: "/instagram/posts/del5go-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/Dd9F5jDsgYP/",
          date: "1 października",
          tag: "Z konferencji",
          title: "Mini vlog",
          excerpt: "mini vlog z konferencji!! #rodzynek #presjarówieśnicza #warsztaty #konferencja",
          likes: "34", comments: "1", shares: "5", reposts: "1", type: "Rolka",
          media: { type: "video" as const, video: "/instagram/reel-mini-vlog.mp4", showFullFrame: true },
        },
        {
          url: "https://www.instagram.com/rodzynekedu/p/Dd6LOe1DHXA/",
          date: "30 września",
          tag: "Konferencja",
          title: "Konferencja Parzęczew",
          excerpt: "Kolejne wartościowe doświadczenie za nami!",
          caption: {
            paragraphs: [
              "Mieliśmy ogromną przyjemność uczestniczyć w konferencji w Regionalnym Centrum Rozwoju w Parzęczewie. To był dla nas czas pełen inspirujących rozmów, nowych doświadczeń i przede wszystkim spotkań z naprawdę wartościowymi osobami. 🤝",
              "Cieszymy się, że mogliśmy być częścią tego wydarzenia, opowiedzieć o Rodzynku, pokazać, kim jesteśmy i czym się zajmujemy, a także podzielić się naszymi doświadczeniami i wiedzą. Jednocześnie sami wynieśliśmy z konferencji bardzo dużo- nowe spojrzenia, pomysły i wiedzę, którą z pewnością wykorzystamy w dalszym rozwoju naszego projektu.🩵",
            ],
            creditBefore: "Dziękujemy za możliwość udziału ", creditAfter: " i wszystkie wartościowe rozmowy! Mamy nadzieję, że to nie ostatnie takie spotkanie.",
          },
          likes: "31", comments: "0", shares: "0", reposts: "1", type: "Karuzela",
          media: { type: "image" as const, image: "/instagram/post-parzeczew.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DY2OfVODHHS/",
          date: "27 maja",
          tag: "Konferencja UŁ",
          title: "Dumni z siebie nawzajem ❤️🩹 Konferencja na UŁ",
          excerpt:
            "To właśnie dziś przedstawiliśmy nasz projekt badawczy na konferencji międzynarodowej na Uniwersytecie Łódzkim. Wynieśliśmy mnóstwo nowej wiedzy i poznaliśmy inne projekty demokratyzujące głos młodzieży!",
          likes: "51",
          comments: "0",
          shares: "0",
          reposts: "2",
          type: "Karuzela",
          media: {
            type: "carousel" as const,
            images: [
              "/instagram/karuzela-1.jpg",
              "/instagram/karuzela-2.jpg",
              "/instagram/karuzela-3.jpg",
              "/instagram/karuzela-4.jpg",
              "/instagram/karuzela-5.jpg",
              "/instagram/karuzela-6.jpg",
            ],
          },
        },
        {
          url: "https://www.instagram.com/p/DYzvoNrjLmV/",
          date: "26 maja", tag: "Konferencja • UŁ", title: "Jutro widzimy się na konferencji na UŁ",
          excerpt: "Będziemy mówić o Rodzynek.pl, naszych badaniach i o tym, dlaczego wsparcie rówieśnicze naprawdę ma znaczenie.",
          caption: { paragraphs: [
            "Jutro widzimy się na konferencji na Uniwersytecie Łódzkim — Wydziale Nauk o Wychowaniu 💙",
            "Będziemy mówić o Rodzynek.pl, naszych badaniach i o tym, dlaczego wsparcie rówieśnicze naprawdę ma znaczenie.",
            "Do zobaczenia jutro i trzymajcie za nas kciuki!✨ #RodzynekPL #UniwersytetŁódzki #Konferencja #WsparcieRówieśnicze #ZdrowiePsychiczne #Łódź",
          ] },
          likes: "22", comments: "0", shares: "0", reposts: "0", type: "Post",
          media: { type: "image" as const, image: "/instagram/post-zapowiedz.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DYxkmtSjHav/",
          date: "25 maja", tag: "Warsztaty • XXXIV LO", title: "Pierwsze warsztaty „Masz głos”",
          excerpt: "Dzisiaj mieliśmy okazję przeprowadzić pierwsze warsztaty „Masz głos” w Liceum Ogólnokształcącym nr 34 im. K. Kieślowskiego w Łodzi 🍇",
          caption: { paragraphs: [
            "Dzisiaj mieliśmy okazję przeprowadzić pierwsze warsztaty „Masz głos” w Liceum Ogólnokształcącym nr 34 im. K. Kieślowskiego w Łodzi 🍇",
            "I szczerze? Wracamy z nich bardzo zadowoleni. To nie były jeszcze nasze docelowe warsztaty — bo chcieliśmy wspólnie z uczniami dowiedzieć się, czego ONI oczekują, w czym się odnajdują i w jakim obszarze w szkole u nich występuje presja rówieśnicza.",
            "To jest dla nas najważniejsze — nie chcemy tworzyć warsztatów „dla młodzieży” bez młodzieży. Tworzymy je razem z WAMI 🤝 Zebraliśmy kluczowe informacje i wynieśliśmy już dużo lekcji dla siebie na przyszłość!",
            "Ogromnie dziękujemy wszystkim uczniom za otwartość, szczerość i chęć rozmowy. To właśnie dzięki takim spotkaniom możemy stworzyć coś, co naprawdę pomoże i będzie autentyczne. A to dopiero początek — widzimy się ponownie w październiku z już dopracowaną wersją warsztatów i kolejnymi pomysłami, które oczywiście będą ostatecznie podejmowane przez uczniów! Bo oni są najważniejsi! 🫶 #rodzynek #presjarówieśnicza #warsztaty #łódź #mlodziez #szkola #profilaktyka #liceum",
          ] },
          likes: "41", comments: "1", shares: "0", reposts: "1", type: "Post",
          media: { type: "image" as const, image: "/instagram/post-warsztaty.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DYma-XSCUUo/",
          date: "21 maja",
          tag: "O projekcie",
          title: "Rodzynek.pl: 4 przyjaciół, 1 rodzynek i masa historii 🍇",
          excerpt:
            "Ten projekt powstał z myślą o osobach, które choć raz czuły się „inne”, wykluczone lub samotne. Presja rówieśnicza potrafi siedzieć w głowie — rozmawiamy o tym po ludzku.",
          likes: "46",
          comments: "0",
          shares: "0",
          reposts: "0",
          type: "Rolka",
          media: {
            type: "video" as const,
            video: "/instagram/reel-start.mp4",
          },
        },
      ],
    },
    ui: {
      notFoundTitle: "Nie znaleziono strony",
      notFoundBody: "Strona, której szukasz, nie istnieje albo została przeniesiona.",
      errorTitle: "Ta strona się nie załadowała",
      errorBody:
        "Coś poszło nie tak po naszej stronie. Możesz odświeżyć widok albo wrócić na stronę główną.",
      retry: "Spróbuj ponownie",
      home: "Wróć na stronę główną",
    },
  },
  en: {
    site: {
      quickHelp: {
        label: "Need help now?",
        shortLabel: "Help",
        description: "Free 24/7 helplines for children and young people in Poland.",
        closeLabel: "Close",
      },
      skipLink: "Skip to content",
      homeAria: "Rodzynek.pl - home",
      nav: {
        about: "About",
        workshops: "Workshops",
        project: "Project",
        team: "Team",
      },
      contact: "Contact",
      invite: "Invite us",
      languageLabel: "Polski",
      languageAria: "Przełącz na język polski",
      theme: {
        switchToDark: "Switch to dark mode",
        switchToLight: "Switch to light mode",
      },
      openMenu: "Open menu",
      closeMenu: "Close menu",
      copyright: "© 2025 Rodzynek.pl",
      madeBy: "Made with 🤎 by jacobs ®",
    },
    hero: {
      badge: "Peer-led • Prevention • Youth",
      titleBefore: "You do not have to ",
      titleEmphasis: "face it alone.",
      titleAfter: "",
      body: "We are students from the University of Lodz. We believe that a peer-to-peer conversation can change more than any textbook. Workshops about social pressure - by young people, for young people.",
      primaryCta: "Our workshops",
      secondaryCta: "Meet us",
      collage: {
        workshop: {
          caption: "Workshop at High School No. 34",
          alt: "The Rodzynek team holds up a poster made during the workshop in Łódź.",
        },
        backstage: {
          caption: "Behind the scenes",
          alt: "Three members of the Rodzynek team chat outside.",
        },
        beYourself: {
          title: "You don’t have to pretend",
          body: "You can be yourself, even when you see things differently from the rest of the group.",
        },
        sayNo: {
          title: "You can say NO",
          body: "If something doesn’t feel right, a simple ‘No, thanks’ is enough.",
        },
      },
      marquee: [
        "Assertiveness",
        "Boundaries",
        "FOMO",
        "Empathy",
        "Digital wellbeing",
        "Self-esteem",
        "Communication",
        "Peer mediation",
        "Trust",
        "Support",
      ],
    },
    about: {
      quoteTitle: "Hey, want to talk?",
      quoteBody:
        "Sometimes that is the question people need most. Rodzynek.pl exists so young people notice each other more often and respond when someone is left alone with pressure.",
      tags: ["Youth", "Conversation", "Support", "No pressure"],
      whyLabel: "Why Rodzynek?",
      whyBody:
        "At first, Iwo was the Rodzynek because he naturally took that role in a group made up of three women and him. Over time, we realized each of us had been, or sometimes becomes, the Rodzynek. For us it is both a symbol of our close teamwork and a metaphor for something many people experience: being excluded, watched from the side, picked out and pushed to the background like raisins in cake.",
      label: "About us",
      titleBefore: "We are a group of young people - ",
      titleEmphasis: "just like you.",
      paragraphs: [
        'We created Rodzynek.pl because we had experienced pressure, exclusion and moments when we needed someone to simply notice us and ask: "Hey, want to talk?".',
        "Now we know how important it is to respond to peer pressure and care for each other, but for a long time we did not know how to do that. That is why Rodzynek was created: to remind young people that they can support each other instead of becoming another source of stress in a school reality that already has enough of it.",
      ],
      highlights: [
        [
          "Young people like you",
          "We speak from the perspective of young people who know pressure and exclusion first-hand.",
        ],
        [
          "Conversation, not lectures",
          "We do not come to preach. We want to listen, ask questions and create room for honest conversation.",
        ],
        [
          "Peer support",
          "We show that young people can be a source of support for each other, not another source of stress.",
        ],
      ],
    },
    workshops: {
      label: "Workshops",
      titleBefore: "What do we do ",
      titleEmphasis: "together?",
      intro: {
        before: "Interactive, safe meetings adapted to age. We do not talk ",
        firstEmphasis: "at",
        middle: " young people - we talk ",
        secondEmphasis: "with",
        after: " them.",
      },
      availabilityNotice: "Only 2 spots left for workshops in the upcoming school year (26-27).",
      capacityNotice:
        "To ensure full engagement and the highest quality of our activities, we limit ourselves to a maximum of 3 workshops per school year.",
      showMore: "Show more",
      showLess: "Show less",
      formatLabel: "Format:",
      items: [
        {
          title: '"You have a voice" - a pilot workshop co-created with young people',
          intro:
            "We do not arrive with ready-made answers or imposed activities. We provide tools and a safe space, while young people name what matters to them, because they know best what they need.",
          body: [
            "There are no lectures here: there are exercises, conversation and ideas from students who know school reality from the inside.",
          ],
          detailsTitle: "During the workshop:",
          details: [
            "we explore where pressure comes from and where it appears most often in everyday school life,",
            "we create ways to respond to it in a natural, human way, without pretending,",
            "we check what works in your school and what needs to change,",
            "we collect ideas that can become an original scenario later led by students for other classes.",
          ],
          tags: ["60 minutes"],
        },
        {
          title: '"No pressure" - a workshop on peer pressure and building community.',
          intro:
            "A ready-to-use scenario for classes that need concrete tools and a safe introduction to the topic.",
          detailsTitle: "During the workshop:",
          details: [
            "students learn what peer pressure is and where it comes from",
            "students practise using assertive messages",
            "we show why supporting each other and standing up for yourself matters",
          ],
          format:
            "interactive exercises, pair and group work, movement and conversation. No lectures, no judging.",
          tags: ["60 minutes"],
        },
      ],
    },
    project: {
      label: "Goal",
      titleBefore: "We are building a ",
      titleEmphasis: "peer support system.",
      paragraphs: [
        "Our goal is to reintegrate peer groups and build a peer support system.",
        "We democratize school space through preventive activities led by young people, not only for young people. Our workshops are grounded in their lived experience, because young people know best what they face every day.",
      ],
      cta: "Want to work together? Contact us",
      approachLabel: "Our approach",
      approach: [
        "We do not impose ready-made answers - we work them out together with young people.",
        "We do not preach - we talk.",
        "We do not pretend to know everything - we want to listen.",
      ],
      actions: [
        [
          "We reconnect groups",
          "We help classes and peer groups rebuild contact, trust and a sense of community.",
        ],
        [
          "We train peer leaders",
          "We strengthen people who can later lead peer activities in their own schools.",
        ],
        [
          "We create space",
          "We build a place where young people do not have to pretend and can talk about what really matters.",
        ],
      ],
      whatLabel: "What do we do?",
      whatBody:
        "We run workshops, train peer leaders and create space where you do not have to pretend. We believe real change starts with small steps and with people who are nearby.",
      closing: "",
    },
    team: {
      label: "Our team",
      titleBefore: "The people behind ",
      titleEmphasis: "Rodzynek",
      intro: "",
      photoSoon: "Photo soon",
      contactLead: "Want to work together?",
      contactLink: "Contact us →",
      members: [
        ["Kornelia Łabieniec", "KŁ"],
        ["Iwo Nalbach", "IN"],
        ["Zuzanna Malinowska", "ZM"],
        ["Lena Drogosz", "LD"],
      ],
    },
    contact: {
      label: "Contact",
      title: "Would you like us to visit?",
      intro:
        "Are you a teacher, school counselor, youth worker or NGO organizer? Write to us - we will agree the details and come with a workshop.",
      info: [
        ["E-mail", "rodzynekpl.kontakt@gmail.com"],
        ["Base", "Lodz and nearby areas, plus selected other locations"],
        ["Instagram", "@rodzynekedu"],
      ],
      formAria: "Rodzynek.pl contact form",
      formTitle: "Invite Rodzynek 🍇",
      responseTime: "We usually reply within ~24 hours.",
      fields: {
        name: ["Full name", "e.g. Anna Kowalska"],
        email: ["E-mail", "anna@school.edu"],
        org: ["Institution / Organization", "e.g. Primary School No. 5"],
        topic: "I am interested in",
        timeframe: ["Preferred timeframe", "e.g., October 2026, Q1 2027"],
        message: ["Message (optional)", "Tell us a bit more..."],
        website: "Website",
      },
      options: [
        "Workshop for secondary school",
        "Workshop for primary school (grades 7-8)",
        "Other - describe below",
      ],
      buttons: {
        submit: "Send request",
        sending: "Sending...",
        sent: "Sent!",
      },
      privacy:
        "By submitting this form, you consent to the processing of the provided data (name, e-mail, institution) only so we can respond to your request. The data is not shared with third parties.",
      validation: {
        name: "Enter your full name",
        email: "Enter a valid e-mail address",
        org: "Enter the institution name",
        timeframe: "Enter preferred timeframe",
        spam: "spam",
      },
      toasts: {
        invalidTitle: "Check the form",
        invalidDescription: "Some fields need correction.",
        errorTitle: "Could not send",
        errorDescription: "Please try again in a moment or write to rodzynekpl.kontakt@gmail.com.",
        successTitle: "Sent!",
        successDescription: "We will reply within ~24 hours.",
      },
    },
    helplines: {
      badge: "Crisis Support",
      titleBefore: "Need support ",
      titleEmphasis: "right now?",
      subtitle:
        "If you are facing a crisis, feel overwhelmed, or simply need someone to talk to – you don't have to face it alone. Help is free, confidential, and always available.",
      callAction: "Call now",
      features: {
        free: "Free of charge",
        anonymous: "Confidential",
        available247: "Available 24/7",
      },
      items: [
        {
          number: "116 111",
          rawNumber: "116111",
          name: "Helpline for Children and Youth",
          operator: "Empowering Children Foundation",
          description:
            "24/7, free and confidential psychological support for young people facing any difficult situation.",
          badge: "Youth Support",
          hours: "24/7 Support",
        },
        {
          number: "800 12 12 12",
          rawNumber: "800121212",
          name: "Children's Ombudsman Helpline",
          operator: "Ombudsman for Children",
          description:
            "Free psychological and support line for children, young people and caregivers across Poland.",
          badge: "Children & Caregivers",
          hours: "24/7 Support",
        },
        {
          number: "22 484 88 01",
          rawNumber: "224848801",
          name: "Anti-depression Helpline",
          operator: "ITAKA Foundation",
          description:
            "Psychological support for individuals coping with depression, anxiety and mental overload.",
          badge: "Mental wellbeing",
          hours: "Mon–Fri 3:00 PM–8:00 PM",
        },
      ],
    },
    instagram: {
      label: "Social Media",
      titleBefore: "Join us on ",
      titleEmphasis: "Instagram",
      subtitle:
        "Check out our latest posts, workshop recaps, and conference updates on @rodzynekedu.",
      handle: "@rodzynekedu",
      url: "https://www.instagram.com/rodzynekedu/",
      followButton: "Follow @rodzynekedu",
      readMore: "Read more",
      openOnInstagram: "Open on IG",
      unmute: "Unmute",
      mute: "Mute",
      likesLabel: "Likes",
      commentsLabel: "Comments",
      sharesLabel: "Shares",
      repostsLabel: "Reposts",
      showAllPosts: "Show all posts",
      showFewerPosts: "Show first 4 posts",
      posts: [
        {
          url: "https://www.instagram.com/p/DgnPMxOiKeF/", date: "Dec 6", tag: "Workshops • Łódź",
          title: "It’s getting professional…", excerpt: "It’s getting professional…. #workshops #Łódź #prevention #peerpressure",
          likes: "31", comments: "0", shares: "0", reposts: "1", type: "Carousel",
          media: { type: "image" as const, image: "/instagram/posts/dgnpmx-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DgiYFZkiN_K/", date: "Dec 4", tag: "Conference • Edukabe Foundation",
          title: "From an idea to a conference stage", excerpt: "We took part in a conference organised in cooperation with the Edukabe Foundation, where we presented @rodzynekedu and shared the idea behind our project.",
          caption: { paragraphs: [
            "We took part in a conference organised in cooperation with the Edukabe Foundation, where we presented @rodzynekedu and shared the idea behind our project.",
            "From an idea to a big conference stage! Sharing what we are creating, talking about our work and drawing attention to how peer pressure affects young people’s everyday choices meant more to us than a presentation.",
            "We are glad we could present the project, share its idea and give this important topic the space it deserves. It was another valuable experience and a huge motivation to keep going! 💙 #youth #Lodz #schoolworkshops",
          ] }, likes: "31", comments: "0", shares: "0", reposts: "2", type: "Carousel",
          media: { type: "image" as const, image: "/instagram/posts/dgiyfzk-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DeL5GoADJdn/", date: "Oct 7", tag: "Mental health • Conference",
          title: "Life is worth talking about", excerpt: "We could write a lot here to share even a part of what we learned at the conference.",
          caption: { paragraphs: [
            "We could write a lot here to share even a part of what we learned at the conference—from why teenagers’ brains can be more susceptible to risky behaviour to ways of responding to crises at school.",
            "Instead, we want to share what moved our hearts, not only our minds. Peer violence increases the risk of a suicide attempt sevenfold. 💔 This is rarely discussed on television. Schools often fall silent after a tragedy, while young people are left alone with fear and their problems being dismissed.",
            "We do not accept a lack of response to suffering. Everyone has the right to go through difficult emotional states. Life is worth talking about. Be attentive; ask someone today: ‘How are you feeling TODAY?’ That simple question can change someone’s world.",
            "If you are going through a crisis or want to help someone, you are not alone. Free, anonymous support is available from @zyciewartejestrozmowy. Keep fighting for yourself; you matter! ❤️‍🩹 #lifeisworthtalkingabout #mentalhealth #youth",
          ] }, likes: "25", comments: "0", shares: "0", reposts: "1", type: "Carousel",
          media: { type: "image" as const, image: "/instagram/posts/del5go-1.jpg" },
        },
        {
          url: "https://www.instagram.com/p/Dd9F5jDsgYP/", date: "Oct 1", tag: "From the conference", title: "Mini vlog",
          excerpt: "Mini vlog from the conference!! See what the day looked like from our perspective 🩵 #peerpressure #workshops #conference",
          likes: "34", comments: "1", shares: "5", reposts: "1", type: "Reel",
          media: { type: "video" as const, video: "/instagram/reel-mini-vlog.mp4", showFullFrame: true },
        },
        {
          url: "https://www.instagram.com/p/Dd6LOe1DHXA/", date: "Sep 30", tag: "Conference", title: "Parzęczew Conference",
          excerpt: "Another valuable experience for the team!",
          caption: { paragraphs: [
            "We had the pleasure of taking part in a conference at the Regional Development Centre in Parzęczew. The day was full of inspiring conversations, new experiences and, above all, the chance to meet some wonderful people. 🤝",
            "We were glad to be part of the event and to share who we are, what we do at Rodzynek, and what we’ve learned along the way. We came away with fresh perspectives, ideas and insights we’ll put to use as we develop the project. 🩵",
          ], creditBefore: "Thank you, ", creditAfter: ", for the chance to take part and for all the thoughtful conversations! We hope to meet again soon." },
          likes: "31", comments: "0", shares: "0", reposts: "1", type: "Carousel",
          media: { type: "image" as const, image: "/instagram/post-parzeczew.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DY2OfVODHHS/",
          date: "May 27",
          tag: "Conference • Uni of Lodz",
          title: "Proud of each other ❤️🩹 International Conference at UŁ",
          excerpt:
            "Today we presented our research project at an international conference at the University of Lodz. We gained valuable knowledge and met amazing youth-led initiatives!",
          likes: "51",
          comments: "0",
          shares: "0",
          reposts: "2",
          type: "Carousel",
          media: {
            type: "carousel" as const,
            images: [
              "/instagram/karuzela-1.jpg",
              "/instagram/karuzela-2.jpg",
              "/instagram/karuzela-3.jpg",
              "/instagram/karuzela-4.jpg",
              "/instagram/karuzela-5.jpg",
              "/instagram/karuzela-6.jpg",
            ],
          },
        },
        {
          url: "https://www.instagram.com/p/DYzvoNrjLmV/", date: "May 26", tag: "Conference • Uni of Lodz",
          title: "See you at the University of Lodz conference tomorrow",
          excerpt: "We will talk about Rodzynek.pl, our research and why peer support really matters.",
          caption: { paragraphs: [
            "See you tomorrow at the conference at the University of Lodz, Faculty of Educational Sciences 💙",
            "We will talk about Rodzynek.pl, our research and why peer support really matters.",
            "See you tomorrow, and keep your fingers crossed for us! ✨ #RodzynekPL #UniversityOfLodz #Conference #PeerSupport #MentalHealth #Lodz",
          ] }, likes: "22", comments: "0", shares: "0", reposts: "0", type: "Post",
          media: { type: "image" as const, image: "/instagram/post-zapowiedz.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DYxkmtSjHav/", date: "May 25", tag: "Workshop • High School No. 34",
          title: "Our first ‘You Have a Voice’ workshop",
          excerpt: "We ran our first ‘You Have a Voice’ workshop at K. Kieślowski High School No. 34 in Łódź 🍇",
          caption: { paragraphs: [
            "We ran our first ‘You Have a Voice’ workshop at K. Kieślowski High School No. 34 in Łódź 🍇 And honestly? We came back really happy.",
            "This was not the final version of the workshop: we wanted to learn together with students what they expect, what they relate to and where peer pressure shows up at their school.",
            "That matters most to us—we do not want to create workshops ‘for young people’ without young people. We create them together with you 🤝 We gathered key insights and learned a lot for the future.",
            "Thank you to all the students for being open, honest and willing to talk. These meetings help us create something truly useful and authentic. This is only the beginning—we will see you again in October with a refined workshop and new ideas that students will decide on. They are the most important! 🫶 #peerpressure #workshops #Lodz #youth #school",
          ] }, likes: "41", comments: "1", shares: "0", reposts: "1", type: "Post",
          media: { type: "image" as const, image: "/instagram/post-warsztaty.jpg" },
        },
        {
          url: "https://www.instagram.com/p/DYma-XSCUUo/",
          date: "May 21",
          tag: "About the project",
          title: "Rodzynek.pl: 4 friends, 1 raisin, and lots of stories 🍇",
          excerpt:
            "This project was created for anyone who has ever felt excluded or alone with social pressure. We talk about it peer-to-peer, with empathy and zero preaching.",
          likes: "46",
          comments: "0",
          shares: "0",
          reposts: "0",
          type: "Reel",
          media: {
            type: "video" as const,
            video: "/instagram/reel-start.mp4",
          },
        },
      ],
    },
    ui: {
      notFoundTitle: "Page not found",
      notFoundBody: "The page you are looking for does not exist or has moved.",
      errorTitle: "This page did not load",
      errorBody:
        "Something went wrong on our side. You can refresh the page or go back to the homepage.",
      retry: "Try again",
      home: "Back to homepage",
    },
  },
} as const;

export const publicSeo: Record<
  Locale,
  Record<
    PublicRouteKey,
    { title: string; description: string; ogTitle: string; ogDescription: string }
  >
> = {
  pl: {
    home: {
      title: "Rodzynek.pl - rówieśnicze warsztaty o presji rówieśniczej",
      description:
        "Studencka inicjatywa z UŁ. Bezpłatne warsztaty o presji społecznej, asertywności i granicach - dla młodzieży, prowadzone przez młodych ludzi.",
      ogTitle: "Rodzynek.pl - rówieśnicze warsztaty dla młodzieży",
      ogDescription:
        "Rozmowa rówieśnika z rówieśnikiem zmienia więcej niż wykład. Zaproś nas do swojej szkoły lub organizacji.",
    },
    about: {
      title: "O nas - Rodzynek.pl",
      description:
        "Poznaj Rodzynek.pl - młodych ludzi, którzy tworzą wsparcie rówieśnicze i reagują na presję oraz wykluczenie.",
      ogTitle: "O nas - Rodzynek.pl",
      ogDescription:
        "Kim jesteśmy, dlaczego powstał Rodzynek.pl i czemu wierzymy w rozmowę zamiast pouczania.",
    },
    workshops: {
      title: "Warsztaty - Rodzynek.pl",
      description:
        "Bezpłatne warsztaty rówieśnicze o presji rówieśniczej, asertywności i zdrowiu cyfrowym dla szkół i organizacji młodzieżowych.",
      ogTitle: "Warsztaty Rodzynek.pl dla szkół i NGO",
      ogDescription:
        "Trzy interaktywne warsztaty: presja społeczna, asertywność, presja w sieci. 90-120 min, prowadzą studenci UŁ.",
    },
    project: {
      title: "Projekt - Rodzynek.pl",
      description:
        "Cel Rodzynek.pl: reintegracja grup rówieśniczych, wsparcie rówieśnicze i warsztaty tworzone z młodzieżą.",
      ogTitle: "Projekt - Rodzynek.pl",
      ogDescription:
        "Zobacz, jak Rodzynek.pl buduje system wsparcia rówieśniczego i przestrzeń do rozmowy bez presji.",
    },
    team: {
      title: "Zespół - Rodzynek.pl",
      description:
        "Studenci, mentorzy rówieśniczy i badaczki tworzące inicjatywę Rodzynek.pl na Uniwersytecie Łódzkim.",
      ogTitle: "Zespół Rodzynek.pl",
      ogDescription: "Ludzie za Rodzynkiem - studenci UŁ działający w profilaktyce rówieśniczej.",
    },
    contact: {
      title: "Kontakt - Zaproś Rodzynek.pl do swojej szkoły",
      description:
        "Napisz do nas - ustalimy szczegóły i przyjedziemy z bezpłatnym warsztatem do Twojej szkoły lub organizacji.",
      ogTitle: "Zaproś Rodzynek.pl - kontakt",
      ogDescription: "Formularz dla nauczycieli, pedagogów i NGO. Odpowiadamy w ~24 godziny.",
    },
  },
  en: {
    home: {
      title: "Rodzynek.pl - peer-led workshops on peer pressure",
      description:
        "A student initiative from the University of Lodz. Free workshops about social pressure, assertiveness and boundaries, led by young people for young people.",
      ogTitle: "Rodzynek.pl - peer-led workshops for young people",
      ogDescription:
        "A peer-to-peer conversation can change more than a lecture. Invite us to your school or organization.",
    },
    about: {
      title: "About - Rodzynek.pl",
      description:
        "Meet Rodzynek.pl: young people building peer support and responding to pressure and exclusion.",
      ogTitle: "About Rodzynek.pl",
      ogDescription:
        "Who we are, why Rodzynek.pl was created and why we believe in conversation instead of preaching.",
    },
    workshops: {
      title: "Workshops - Rodzynek.pl",
      description:
        "Free peer-led workshops on peer pressure, assertiveness and digital wellbeing for schools and youth organizations.",
      ogTitle: "Rodzynek.pl workshops for schools and NGOs",
      ogDescription:
        "Interactive workshops on social pressure, assertiveness and community. Led by University of Lodz students.",
    },
    project: {
      title: "Project - Rodzynek.pl",
      description:
        "Rodzynek.pl works to reintegrate peer groups, build peer support and create workshops with young people.",
      ogTitle: "Project - Rodzynek.pl",
      ogDescription:
        "See how Rodzynek.pl builds peer support and creates room for honest conversation without pressure.",
    },
    team: {
      title: "Team - Rodzynek.pl",
      description:
        "Students, peer mentors and researchers creating the Rodzynek.pl initiative at the University of Lodz.",
      ogTitle: "Rodzynek.pl team",
      ogDescription:
        "The people behind Rodzynek: University of Lodz students working in peer prevention.",
    },
    contact: {
      title: "Contact - Invite Rodzynek.pl to your school",
      description:
        "Write to us and we will arrange a free workshop for your school or organization.",
      ogTitle: "Invite Rodzynek.pl - contact",
      ogDescription: "A form for teachers, school counselors and NGOs. We reply within ~24 hours.",
    },
  },
};

const localeMeta: Record<Locale, string> = {
  pl: "pl_PL",
  en: "en_US",
};

const SITE_URL = "https://rodzynek.com.pl";
const ogImageByLocale: Record<Locale, string> = {
  pl: `${SITE_URL}/og-image.jpg`,
  en: `${SITE_URL}/og-image-en.jpg`,
};

export function getPublicHead(locale: Locale, route: PublicRouteKey) {
  const seo = publicSeo[locale][route];
  const canonicalPath = publicPaths[locale][route];
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ogImageUrl = ogImageByLocale[locale];

  return {
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.ogTitle },
      { property: "og:description", content: seo.ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:locale", content: localeMeta[locale] },
      { property: "og:site_name", content: "Rodzynek.pl" },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: seo.ogTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.ogTitle },
      { name: "twitter:description", content: seo.ogDescription },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      { rel: "alternate", hrefLang: "pl", href: `${SITE_URL}${publicPaths.pl[route]}` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${publicPaths.en[route]}` },
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: `${SITE_URL}${publicPaths.pl[route]}`,
      },
    ],
  };
}
