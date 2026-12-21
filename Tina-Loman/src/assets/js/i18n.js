(() => {
  const supported = ["en", "fr", "de", "zh-Hant"];
  const labels = { en: "EN", fr: "FR", de: "DE", "zh-Hant": "繁" };
  const strings = {
    en: {
      "home.moreKicker": "Want to revisit a project?", "home.moreTitle": "Return to the beginning.", "common.backToTop": "Back to top", "case.navLabel": "On this page", "case.navTitle": "On this page"
    },
    fr: {
      "nav.label": "Navigation principale", "nav.projects": "Projets", "nav.about": "À propos", "nav.fun": "Créations", "nav.resume": "CV", "nav.contact": "Contact", "nav.newTab": " (ouvre un nouvel onglet)",
      "home.role": "Ingénieure en conception de produits", "home.title": "Bonjour, je suis Tina Lo", "home.tagline": "Je transforme des systèmes complexes et des idées humaines en expériences numériques claires et réfléchies, grâce au design de produits, à la narration visuelle et au développement front-end.", "home.seeProjects": "Voir mes projets", "home.contact": "Me contacter", "home.focusLabel": "Accéder aux projets par domaine", "home.focus": "Explorer par domaine", "home.focusAI": "#Produit IA", "home.focusWeb": "#Site marketing", "home.focusCommerce": "#Commerce en ligne", "home.focusEnterprise": "#UXEntreprise", "home.selected": "Projets choisis", "home.selectedTitle": "Rendre les systèmes complexes et les idées humaines plus faciles à utiliser.", "home.owlTitle": "Moderniser les services d’urbanisme numérique", "home.owlDescription": "Clarifier les parcours de planification dans deux portails destinés aux clients, au sein d’une initiative de modernisation du secteur public ontarien.", "home.neurofitTitle": "Neurofit — Concevoir pour inspirer confiance et favoriser l’action", "home.neurofitDescription": "Une refonte de site Web en santé qui réunit les besoins des utilisateurs, la valeur du produit et des appels à l’action plus clairs.", "home.teamupTitle": "TeamUp — Un concept SaaS pour trouver son équipe", "home.teamupDescription": "Un concept d’association d’équipes assisté par l’IA, développé en interface détaillée et en expérience Web interactive. J’ai défini l’orientation du produit, conçu l’interface et créé un système réutilisable ainsi qu’une démo.", "home.eleganzaTitle": "Eleganza — Numériser l’enseignement musical", "home.eleganzaDescription": "Une plateforme pour un studio de violon qui associe une identité visuelle distinctive à l’achat en ligne et à la gestion de compte.", "home.explore": "Découvrir le projet", "home.moreKicker": "Envie de revoir un projet ?", "home.moreTitle": "Revenir au début.", "common.backToTop": "Retour en haut", "case.navLabel": "Navigation de cette page", "case.navTitle": "Sur cette page", "home.approachLabel": "Mon approche", "home.peopleTitle": "Les personnes d’abord", "home.peopleText": "Créer des expériences claires et inclusives autour de besoins réels.", "home.systemsTitle": "Penser en systèmes", "home.systemsText": "Relier les décisions produit à travers les parcours et les plateformes.", "home.codeTitle": "Du design au code", "home.codeText": "Donner vie aux idées grâce à une mise en œuvre réfléchie.",
      "footer.kicker": "Faisons de cette première rencontre le début d’une conversation", "footer.invitation": "Je cherche un poste à temps plein et serais ravie de vous présenter mes projets.", "footer.contact": "Me contacter", "footer.location": "Basée à Toronto et à Montréal", "footer.credit": "© 2026 Tina Lo · Conçu et réalisé par Tina Lo", "footer.inspiration": "Inspiration visuelle du site :", "case.continue": "Continuer la découverte", "case.question": "Un projet en tête ?", "case.invitation": "Parlons d’expériences numériques réfléchies.", "case.contact": "Contacter Tina", "case.selected": "Voir les projets choisis", "case.next": "Projet suivant"
    },
    de: {
      "nav.label": "Hauptnavigation", "nav.projects": "Projekte", "nav.about": "Über mich", "nav.fun": "Kreatives", "nav.resume": "Lebenslauf", "nav.contact": "Kontakt", "nav.newTab": " (öffnet in einem neuen Tab)",
      "home.role": "Product Design Engineer", "home.title": "Hallo, ich bin Tina Lo", "home.tagline": "Ich mache komplexe Systeme und menschliche Ideen zu klaren, durchdachten digitalen Erlebnissen – mit Produktdesign, visuellem Storytelling und Frontend-Entwicklung.", "home.seeProjects": "Projekte ansehen", "home.contact": "Kontakt aufnehmen", "home.focusLabel": "Projekte nach Schwerpunkt auswählen", "home.focus": "Nach Schwerpunkt entdecken", "home.focusAI": "#KIProdukt", "home.focusWeb": "#MarketingWebsite", "home.focusCommerce": "#Onlinehandel", "home.focusEnterprise": "#EnterpriseUX", "home.selected": "Ausgewählte Arbeiten", "home.selectedTitle": "Komplexe Systeme und menschliche Ideen einfacher nutzbar machen.", "home.owlTitle": "Digitale Planungsdienste modernisieren", "home.owlDescription": "Planungsabläufe in zwei kundenorientierten Portalen innerhalb eines Modernisierungsvorhabens des öffentlichen Dienstes in Ontario klarer gestalten.", "home.neurofitTitle": "Neurofit — Vertrauen schaffen und Entscheidungen erleichtern", "home.neurofitDescription": "Ein Website-Redesign im Gesundheitsbereich, das Nutzerbedürfnisse, Produktnutzen und klare Handlungsaufforderungen verbindet.", "home.teamupTitle": "TeamUp — Ein SaaS-Konzept, um ein Team zu finden", "home.teamupDescription": "Ein KI-gestütztes Konzept zur Teambildung, umgesetzt als detaillierte Benutzeroberfläche und interaktives Web-Erlebnis. Ich entwickelte die Produktausrichtung, gestaltete die UI und erstellte ein wiederverwendbares Designsystem samt Live-Demo.", "home.eleganzaTitle": "Eleganza — Musikunterricht digital gestalten", "home.eleganzaDescription": "Eine Plattform für ein Violinstudio, die eine eigenständige visuelle Identität mit E-Commerce und Kontoverwaltung verbindet.", "home.explore": "Projekt ansehen", "home.moreKicker": "Möchten Sie ein Projekt erneut ansehen?", "home.moreTitle": "Zurück zum Anfang.", "common.backToTop": "Zurück nach oben", "case.navLabel": "Seitennavigation", "case.navTitle": "Auf dieser Seite", "home.approachLabel": "Meine Arbeitsweise", "home.peopleTitle": "Menschen zuerst", "home.peopleText": "Klare, inklusive Erlebnisse an echten Bedürfnissen ausrichten.", "home.systemsTitle": "In Systemen denken", "home.systemsText": "Produktentscheidungen über Abläufe und Plattformen hinweg verbinden.", "home.codeTitle": "Design trifft Code", "home.codeText": "Ideen durch sorgfältige Umsetzung zum Leben erwecken.",
      "footer.kicker": "Lassen Sie uns aus diesem ersten Eindruck ein Gespräch machen", "footer.invitation": "Ich suche eine Vollzeitstelle und freue mich darauf, Ihnen meine Projekte vorzustellen.", "footer.contact": "Kontakt aufnehmen", "footer.location": "In Toronto und Montréal", "footer.credit": "© 2026 Tina Lo · Entworfen und entwickelt von Tina Lo", "footer.inspiration": "Visuelle Inspiration für die Website:", "case.continue": "Weiter entdecken", "case.question": "Haben Sie ein Projekt im Sinn?", "case.invitation": "Lassen Sie uns über durchdachte digitale Erlebnisse sprechen.", "case.contact": "Tina kontaktieren", "case.selected": "Ausgewählte Projekte ansehen", "case.next": "Nächstes Projekt"
    },
    "zh-Hant": {
      "nav.label": "主要導覽", "nav.projects": "專案", "nav.about": "關於我", "nav.fun": "創作", "nav.resume": "履歷", "nav.contact": "聯絡", "nav.newTab": "（在新分頁開啟）",
      "home.role": "產品設計工程師", "home.title": "嗨，我是 Tina Lo", "home.tagline": "我將複雜系統與人們的想法，轉化為清楚而細膩的數位體驗，結合產品設計、視覺敘事與前端實作。", "home.seeProjects": "看看我的專案", "home.contact": "聯絡我", "home.focusLabel": "依專業領域瀏覽專案", "home.focus": "依領域探索", "home.focusAI": "#AI產品", "home.focusWeb": "#行銷網站", "home.focusCommerce": "#電子商務", "home.focusEnterprise": "#企業UX", "home.selected": "精選作品", "home.selectedTitle": "讓複雜系統與人們的想法，更容易理解與使用。", "home.owlTitle": "現代化數位規劃服務", "home.owlDescription": "梳理安大略省公部門現代化計畫中，兩個面向外部使用者的入口網站流程。", "home.neurofitTitle": "Neurofit — 以信任與清楚行動為核心的網站設計", "home.neurofitDescription": "重新設計復健醫療網站，整合使用者需求、產品價值與清楚的行動引導。", "home.teamupTitle": "TeamUp — 尋找夥伴的 SaaS 概念產品", "home.teamupDescription": "將 AI 輔助組隊概念發展為細緻介面與互動網站體驗。我負責產品方向、UI 設計、可重用設計系統與互動展示。", "home.eleganzaTitle": "Eleganza — 將音樂教育帶入數位體驗", "home.eleganzaDescription": "為小提琴工作室打造的平台，結合獨特視覺識別、線上購物與帳戶管理流程。", "home.explore": "查看專案", "home.moreKicker": "想再看看某個專案嗎？", "home.moreTitle": "回到頁面起點。", "common.backToTop": "回到頂端", "case.navLabel": "本頁章節導覽", "case.navTitle": "本頁章節", "home.approachLabel": "我的設計方式", "home.peopleTitle": "以人為本", "home.peopleText": "從真實需求出發，設計清楚且包容的體驗。", "home.systemsTitle": "系統思考", "home.systemsText": "串連不同旅程與平台中的產品決策。", "home.codeTitle": "設計與程式並行", "home.codeText": "透過細緻實作，讓想法真正成形。",
      "footer.kicker": "讓我們從初次認識開始聊聊", "footer.invitation": "我正在尋找全職機會，也很樂意帶你深入了解我的作品。", "footer.contact": "聯絡我", "footer.location": "目前居住於多倫多與蒙特婁", "footer.credit": "© 2026 Tina Lo · 由 Tina Lo 設計與開發", "footer.inspiration": "網站視覺靈感來源：", "case.continue": "繼續探索", "case.question": "你正在構思一個專案嗎？", "case.invitation": "一起聊聊細緻周到的數位體驗。", "case.contact": "聯絡 Tina", "case.selected": "查看精選專案", "case.next": "下一個專案"
    }
  };

  const normalize = (value) => {
    if (!value) return null;
    if (/^zh(?:-|$)/i.test(value)) return "zh-Hant";
    const short = value.toLowerCase().slice(0, 2);
    return supported.includes(short) ? short : null;
  };

  let language = new URLSearchParams(window.location.search).get("lang");
  if (!supported.includes(language)) {
    try { language = localStorage.getItem("tina-portfolio-language"); } catch {}
  }
  if (!supported.includes(language)) {
    language = (navigator.languages || [navigator.language]).map(normalize).find(Boolean) || "en";
  }

  document.documentElement.lang = language === "zh-Hant" ? "zh-Hant" : language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = strings[language]?.[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = strings[language]?.[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });

  const trigger = document.querySelector(".language-trigger");
  if (trigger) {
    trigger.textContent = labels[language] || "EN";
    trigger.setAttribute("aria-label", language === "en" ? "Choose language" : ({ fr: "Choisir la langue", de: "Sprache auswählen", "zh-Hant": "選擇語言" }[language]));
  }
  document.querySelectorAll("[data-language-choice]").forEach((link) => {
    link.setAttribute("aria-current", link.dataset.languageChoice === language ? "true" : "false");
    link.addEventListener("click", () => {
      try { localStorage.setItem("tina-portfolio-language", link.dataset.languageChoice); } catch {}
    });
  });
  try { localStorage.setItem("tina-portfolio-language", language); } catch {}

  const buildCaseSectionNavigation = () => {
    const nav = document.querySelector(".case-section-nav");
    if (!nav) return;

    const main = document.querySelector("#main-content");
    const content = main?.querySelector(":scope > article, :scope > main") || main;
    if (!content) return;

    const sections = [...content.querySelectorAll(":scope > section, :scope > article > section")]
      .filter((section) => !section.classList.contains("project-hero"))
      .map((section) => ({ section, heading: section.querySelector("h2") }))
      .filter(({ heading }) => heading && heading.textContent.trim());

    const list = nav.querySelector(".case-section-nav__list");
    list.replaceChildren();
    sections.forEach(({ section, heading }, index) => {
      if (!section.id) section.id = `case-section-${String(index + 1).padStart(2, "0")}`;
      const item = document.createElement("li");
      const link = document.createElement("a");
      const number = document.createElement("span");
      const label = document.createElement("span");
      number.className = "case-section-nav__number";
      number.textContent = String(index + 1).padStart(2, "0");
      label.className = "case-section-nav__label";
      const sectionLabel = section.querySelector(".description, .section-eyebrow, .section-number, .feature-detail-number");
      const rawLabel = sectionLabel?.textContent.trim().replace(/^\d+\s*\/\s*/, "").replace(/\s+/g, " ");
      const simplifyLabel = (value) => {
        if (!value) return "";
        const normalized = value.toLowerCase();
        const shortcuts = [
          [/overview|about the project/, "Overview"],
          [/challenge|problem/, "Challenge"],
          [/beginning/, "Beginning"],
          [/research.*finding/, "Findings"],
          [/research|discovery/, "Discovery"],
          [/design strategy/, "Design Strategy"],
          [/information architecture/, "Information Architecture"],
          [/data dictionary|database/, "Data Design"],
          [/technical architecture|architecture/, "Architecture"],
          [/ui design|design response/, "UI Design"],
          [/feature development|development/, "Development"],
          [/conversion strategy|learning journey/, "Conversion Journey"],
          [/evaluation|trade-offs/, "Evaluation"],
          [/design solutions/, "Design Solutions"],
          [/usability|testing/, "Usability"],
          [/iteration/, "Iteration"],
          [/outcomes|impact/, "Outcomes"],
          [/release boundaries|next steps/, "Next Steps"],
          [/product evolution/, "Product Evolution"],
          [/connected experience|product experience/, "Experience"],
          [/bridging design and development/, "Build"],
        ];
        const match = shortcuts.find(([pattern]) => pattern.test(normalized));
        if (match) return match[1];
        return value.split(/\s*[&·]\s*/)[0].replace(/^(project|product|key)\s+/i, "").trim();
      };
      const conciseLabel = simplifyLabel(rawLabel);
      const fullHeading = heading.textContent.trim().replace(/\s+/g, " ");
      label.textContent = conciseLabel || fullHeading;
      link.href = `#${section.id}`;
      link.setAttribute("aria-label", `${number.textContent}. ${fullHeading}`);
      link.title = fullHeading;
      link.append(number, label);
      item.append(link);
      list.append(item);
    });

    nav.hidden = sections.length < 2;
    if (sections.length < 2) return;

    if ("IntersectionObserver" in window) {
      const links = [...list.querySelectorAll("a")];
      const sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        links.forEach((link) => {
          if (link.hash === `#${visible.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
      sections.forEach(({ section }) => sectionObserver.observe(section));

      const ending = document.querySelector(".case-study-end");
      if (ending) {
        const endingObserver = new IntersectionObserver(([entry]) => {
          nav.classList.toggle("is-end-visible", entry.isIntersecting);
        }, { threshold: 0.12 });
        endingObserver.observe(ending);
      }
    }
  };

  if (language === "en") buildCaseSectionNavigation();

  if (language !== "en") {
    fetch(`/assets/locales/${language}.json`)
      .then((response) => response.ok ? response.json() : null)
      .then((pageTranslations) => {
        if (!pageTranslations) return;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach((node) => {
          if (node.parentElement?.closest("[data-i18n]")) return;
          const original = node.nodeValue.trim();
          const translated = pageTranslations.text?.[original];
          if (!translated) return;
          const leading = node.nodeValue.match(/^\s*/)?.[0] || "";
          const trailing = node.nodeValue.match(/\s*$/)?.[0] || "";
          node.nodeValue = `${leading}${translated}${trailing}`;
        });
        document.querySelectorAll("img[alt], [aria-label], [title]").forEach((element) => {
          for (const attribute of ["alt", "aria-label", "title"]) {
            const original = element.getAttribute(attribute);
            const translated = original && pageTranslations.attributes?.[original];
            if (translated) element.setAttribute(attribute, translated);
          }
        });
        buildCaseSectionNavigation();
      })
      .catch(() => buildCaseSectionNavigation());
  }
})();
