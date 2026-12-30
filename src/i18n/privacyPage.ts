export interface PrivacyPageContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  titlePrefix: string;
  titleHighlight: string;
  effectiveDate: string;
  h2Principle: string;
  pPrinciple1: string;
  pPrinciple2: string;
  h2Perms: string;
  pPerms: string;
  perm1Title: string;
  perm1Desc: string;
  perm2Title: string;
  perm2Desc: string;
  perm3Title: string;
  perm3Desc: string;
  h2ThirdParty: string;
  pThirdParty: string;
  tp1Title: string;
  tp1Desc: string;
  tp2Title: string;
  tp2Desc: string;
  tpExtra?: Array<{ title: string; desc: string }>;
  pThirdParty2: string;
  h2Ip: string;
  pIp: string;
  h2Cookies: string;
  pCookies: string;
  h2Compliance: string;
  pCompliance: string;
  h2Contact: string;
  pContact: string;
}

export const privacyPageTranslations: Record<string, PrivacyPageContent> = {
  en: {
    metaTitle: "Privacy Policy — How We Handle Location Data | MyLocationLab",
    metaDescription: "Read our transparent privacy policy. We do not store or sell your location. Learn how browser GPS, OpenStreetMap address lookups, and IP fallbacks work.",
    breadcrumb: "Privacy Policy",
    titlePrefix: "Privacy",
    titleHighlight: "Policy",
    effectiveDate: "Effective Date: December 2026. Your location data is private, personal, and belongs exclusively to you.",
    h2Principle: "1. The Core Principle: We Do Not Store Your Location",
    pPrinciple1: "At MyLocationLab, our architecture is designed with privacy first: we do not store, record, log, or sell your coordinates, address, or location history on any server.",
    pPrinciple2: "Location calculations (coordinate math, distance, bearing, and format conversions) run entirely in your web browser. Coordinates are sent to OpenStreetMap only to look up your street address, and you can disable this at any time using our Local Privacy Mode.",
    h2Perms: "2. How Location Permissions Work (Browser Geolocation API)",
    pPerms: "We access your device's position strictly via the standardized W3C HTML5 Geolocation API on your explicit action.",
    perm1Title: "Click-to-Locate Only:",
    perm1Desc: "We never trigger location permission automatically on page load. A prompt only appears when you intentionally click 'Get My Location'.",
    perm2Title: "No Background Tracking:",
    perm2Desc: "We only read your position when you actively request it. Once you leave the page or close the tab, all location access immediately ceases.",
    perm3Title: "Revocation & Control:",
    perm3Desc: "You can revoke location permissions at any time through your browser's site settings, or turn off address lookups via our on-page privacy toggle.",
    h2ThirdParty: "3. Third-Party Services & External Requests",
    pThirdParty: "To display maps, look up street addresses, estimate elevation, or fall back to IP-based location, your browser may contact the following external services:",
    tp1Title: "OpenStreetMap Nominatim (Address Lookup):",
    tp1Desc: "When you look up an address, coordinates are sent through our Cloudflare edge proxy (/api/geocode, rounded to 4 decimal places for reverse lookups) to OpenStreetMap Nominatim solely to retrieve the nearest street name, city, and postal code. When Local Privacy Mode is enabled, reverse address lookups are disabled.",
    tp2Title: "Map Tile Providers (Leaflet.js):",
    tp2Desc: "Interactive maps load tiles directly from OpenStreetMap (street view), Esri ArcGIS World Imagery (satellite view), and OpenTopoMap (terrain view) when those layers are selected.",
    tpExtra: [
      {
        title: "IP Geolocation Providers (ipwho.is & ipapi.co):",
        desc: "When you use the IP location tool or choose the IP fallback, your browser requests an approximate city-level estimate directly from ipwho.is, with ipapi.co as a backup provider."
      },
      {
        title: "Elevation API (api.open-elevation.com):",
        desc: "When you run the Elevation Finder tool, the coordinates you submit or detect are sent to api.open-elevation.com to retrieve approximate altitude above sea level."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Pages load the Geist and Geist Mono web fonts from Google Fonts, which receives standard HTTP request metadata (such as your IP address and browser user agent) to serve the font files."
      }
    ],
    pThirdParty2: "MyLocationLab does not link any of these requests to user accounts, advertising identifiers, or cross-site tracking cookies.",
    h2Ip: "4. Approximate IP Location Fallback",
    pIp: "If your browser denies GPS permission or satellite hardware is unavailable, our site can provide an approximate, city-level estimate using your IP address via ipwho.is (with ipapi.co as a backup). IP lookups are general (typically within 5 to 50 km accuracy depending on regional ISP network routing) and are never used by MyLocationLab to build tracking profiles.",
    h2Cookies: "5. Cookies and Local Storage",
    pCookies: "MyLocationLab does not use cross-site tracking cookies, fingerprinting scripts, or ad profiling beacons. We only use browser localStorage to remember your preferences (such as Metric/Imperial units or Local Privacy Mode) and to optionally let you save favorite places privately on your own device.",
    h2Compliance: "6. GDPR, CCPA & Global Compliance",
    pCompliance: "Because we do not store, process, or sell personal data or location histories, our service is fully compliant with the European General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and global privacy frameworks.",
    h2Contact: "7. Contact Our Privacy Team",
    pContact: "If you have questions, feedback, or privacy concerns regarding this policy, please reach out through our Contact Page."
  },
  es: {
    metaTitle: "Política de Privacidad — Cero Retención de Datos | MyLocationLab",
    metaDescription: "Consulte nuestra política de privacidad transparente. Sepa por qué MyLocationLab jamás guarda, registra ni vende sus coordenadas GPS o IP.",
    breadcrumb: "Política de Privacidad",
    titlePrefix: "Política de",
    titleHighlight: "Privacidad",
    effectiveDate: "Fecha de vigencia: 15 de septiembre de 2026. Sus datos de localización son personales y le pertenecen exclusivamente a usted.",
    h2Principle: "1. Principio Fundamental: Cero Retención de Datos",
    pPrinciple1: "En MyLocationLab, nuestra arquitectura responde a un principio inquebrantable: no recopilamos, almacenamos, registramos ni comercializamos sus datos de ubicación.",
    pPrinciple2: "Al utilizar cualquier utilidad de este sitio, todos los cálculos se realizan localmente en el navegador de su dispositivo.",
    h2Perms: "2. Permisos de Ubicación (API W3C Geolocation)",
    pPerms: "Accedemos a la posición de su terminal mediante la API estándar W3C HTML5 Geolocation.",
    perm1Title: "Consentimiento Explícito:",
    perm1Desc: "Su navegador jamás transmitirá coordenadas sin mostrarle un cuadro de diálogo de autorización previa.",
    perm2Title: "Sin Rastreo en Segundo Plano:",
    perm2Desc: "Solo leemos su posición cuando usted pulsa voluntariamente un botón interactivo. Al cerrar la pestaña o salir del sitio, el acceso cesa de inmediato.",
    perm3Title: "Revocación Sencilla:",
    perm3Desc: "Puede retirar el permiso en cualquier momento desde la configuración de su navegador.",
    h2ThirdParty: "3. Cartografía y Peticiones de Geocodificación Externa",
    pThirdParty: "Para convertir coordenadas numéricas en direcciones postales o desplegar capas cartográficas, su navegador contacta directamente con fuentes abiertas:",
    tp1Title: "OpenStreetMap y Nominatim:",
    tp1Desc: "Utilizados para renderizar teselas cartográficas y geocodificación inversa bajo licencia ODbL.",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Biblioteca JavaScript de código abierto ejecutada en su equipo para manipular mapas interactivos.",
    tpExtra: [
      {
        title: "Capas satelitales y de relieve (Esri y OpenTopoMap):",
        desc: "Al seleccionar la vista satelital o de terreno, las teselas se cargan desde Esri ArcGIS World Imagery u OpenTopoMap."
      },
      {
        title: "Proveedores de geolocalización por IP (ipwho.is e ipapi.co):",
        desc: "Al usar la herramienta de IP o el respaldo por IP, su navegador solicita una ubicación aproximada por ciudad a ipwho.is, con ipapi.co como respaldo."
      },
      {
        title: "API de elevación (api.open-elevation.com):",
        desc: "Al usar el buscador de elevación, las coordenadas se envían a api.open-elevation.com para obtener la altitud aproximada sobre el nivel del mar."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Las páginas cargan las fuentes Geist y Geist Mono desde Google Fonts, que recibe metadatos HTTP estándar (como su dirección IP) para entregar los archivos."
      }
    ],
    pThirdParty2: "Ni MyLocationLab ni los proyectos cartográficos abiertos vinculan sus consultas con identidades de usuario.",
    h2Ip: "4. Direcciones IP y Registros de Servidor",
    pIp: "Al conectarse a la web, su IP pública se transmite como requisito técnico de comunicación TCP/IP. Nuestros servidores de borde están configurados para anonimizar las direcciones IP y no conservar perfiles persistentes.",
    h2Cookies: "5. Cookies y Tecnologías de Seguimiento",
    pCookies: "MyLocationLab no utiliza cookies de seguimiento cruzado ni herramientas de huella digital (fingerprinting). El almacenamiento local solo recuerda sus preferencias de unidades (metros o pies).",
    h2Compliance: "6. Cumplimiento con RGPD, CCPA y Estándares Globales",
    pCompliance: "Al no retener, procesar ni monetizar datos personales o historiales de desplazamiento, cumplimos con el Reglamento General de Protección de Datos (RGPD) de la UE y la normativa CCPA de California.",
    h2Contact: "7. Contacto de Protección de Datos",
    pContact: "Si tiene cualquier consulta o duda sobre el tratamiento de su privacidad, póngase en contacto a través de nuestra Página de Contacto."
  },
  fr: {
    metaTitle: "Politique de Confidentialité — Zéro Donnée Stockée | MyLocationLab",
    metaDescription: "Consultez notre politique de confidentialité. Découvrez pourquoi MyLocationLab n'enregistre, ne trace et ne revend jamais vos coordonnées GPS.",
    breadcrumb: "Politique de Confidentialité",
    titlePrefix: "Politique de",
    titleHighlight: "Confidentialité",
    effectiveDate: "Date d'application : 15 septembre 2026. Vos coordonnées géographiques vous appartiennent exclusivement.",
    h2Principle: "1. Principe Clé : Zéro Conservation des Données",
    pPrinciple1: "Chez MyLocationLab, nous appliquons un principe absolu : nous ne collectons, ne conservons, ne journalisons et ne commercialisons aucune donnée de localisation.",
    pPrinciple2: "Tous les calculs géodésiques et conversions sont exécutés localement dans le navigateur de votre propre appareil.",
    h2Perms: "2. Gestion des Permissions (API W3C Geolocation)",
    pPerms: "L'accès aux capteurs s'opère selon les spécifications officielles de l'API standardisée W3C HTML5 Geolocation.",
    perm1Title: "Consentement Explicite :",
    perm1Desc: "Votre navigateur n'autorise aucun accès sans afficher une invite de confirmation préalable.",
    perm2Title: "Aucun Suivi en Arrière-Plan :",
    perm2Desc: "La position n'est relevée qu'à la suite d'un clic volontaire sur un bouton. Fermer l'onglet interrompt immédiatement toute lecture.",
    perm3Title: "Révocation Immédiate :",
    perm3Desc: "Vous pouvez annuler l'autorisation à tout moment dans les préférences de votre navigateur.",
    h2ThirdParty: "3. Cartographie & Requêtes de Géocodage Ouvertes",
    pThirdParty: "Pour convertir vos coordonnées en adresse lisible ou afficher un plan, votre navigateur interroge des infrastructures cartographiques ouvertes :",
    tp1Title: "OpenStreetMap & Nominatim :",
    tp1Desc: "Fournisseurs de tuiles cartographiques et de géocodage inverse sous licence Open Database License.",
    tp2Title: "Leaflet.js :",
    tp2Desc: "Bibliothèque logicielle libre exécutée localement sur votre poste.",
    tpExtra: [
      {
        title: "Fonds satellite et relief (Esri & OpenTopoMap) :",
        desc: "Lorsque vous sélectionnez la vue satellite ou relief, les tuiles sont chargées depuis Esri ArcGIS World Imagery ou OpenTopoMap."
      },
      {
        title: "Géolocalisation IP (ipwho.is & ipapi.co) :",
        desc: "Lors de l’utilisation de l’outil IP ou du repli IP, votre navigateur demande une estimation par ville à ipwho.is, avec ipapi.co en secours."
      },
      {
        title: "API d’altitude (api.open-elevation.com) :",
        desc: "Lorsque vous utilisez l’outil d’altitude, les coordonnées sont transmises à api.open-elevation.com pour estimer l’altitude."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com) :",
        desc: "Les pages chargent les polices Geist et Geist Mono depuis Google Fonts, qui reçoit les métadonnées HTTP standard (telles que votre adresse IP)."
      }
    ],
    pThirdParty2: "Aucune requête cartographique n'est recoupée avec votre identité personnelle.",
    h2Ip: "4. Adresses IP & Journaux de Connexion",
    pIp: "Toute connexion réseau implique la transmission de votre IP publique selon les protocoles fondamentaux TCP/IP. Nos serveurs d'hébergement sont configurés pour anonymiser les IP et ne constituer aucun registre de profilage.",
    h2Cookies: "5. Cookies & Technologies de Traçage",
    pCookies: "MyLocationLab n'utilise aucun cookie publicitaire tiers, script de profilage ou traceur d'empreinte numérique. Seules vos préférences métriques sont conservées localement.",
    h2Compliance: "6. Conformité RGPD & Normes Mondiales",
    pCompliance: "N'enregistrant aucune donnée à caractère personnel ni historique de géolocalisation, nous sommes en stricte conformité avec le RGPD européen et la loi californienne CCPA.",
    h2Contact: "7. Contact Délégué à la Protection des Données",
    pContact: "Pour toute question relative à la protection de vos données, veuillez nous joindre via notre Page de Contact."
  },
  de: {
    metaTitle: "Datenschutzerklärung — Null Datenspeicherung | MyLocationLab",
    metaDescription: "Unsere transparente Datenschutzerklärung. Erfahren Sie, warum MyLocationLab Ihre GPS-Koordinaten oder IP-Daten niemals aufzeichnet oder weitergibt.",
    breadcrumb: "Datenschutzerklärung",
    titlePrefix: "Datenschutz",
    titleHighlight: "Erklärung",
    effectiveDate: "Gültig ab: 15. September 2026. Ihre Standortdaten sind privat und gehören ausschließlich Ihnen.",
    h2Principle: "1. Grundprinzip: Vollständiger Verzicht auf Datenspeicherung",
    pPrinciple1: "Bei MyLocationLab gilt der unverhandelbare Grundsatz: Wir erheben, speichern, protokollieren und monetarisieren zu keinem Zeitpunkt Ihre Standortdaten.",
    pPrinciple2: "Sämtliche Berechnungen und Koordinatentransformationen werden ausschließlich lokal in Ihrem Webbrowser ausgeführt.",
    h2Perms: "2. Handhabung von Standort-Berechtigungen (W3C Geolocation API)",
    pPerms: "Der Zugriff auf Sensoren erfolgt streng standardisiert über die W3C HTML5 Geolocation API.",
    perm1Title: "Ausdrückliche Einwilligung:",
    perm1Desc: "Ihr Browser gibt Standortdaten erst nach Ihrer expliziten Freigabe im Berechtigungsdialog frei.",
    perm2Title: "Keine Hintergrundortung:",
    perm2Desc: "Daten werden nur erfasst, wenn Sie aktiv eine Schaltfläche bedienen. Nach Verlassen der Seite stoppt jeder Zugriff sofort.",
    perm3Title: "Widerrufbarkeit:",
    perm3Desc: "Berechtigungen können Sie jederzeit in den Website-Einstellungen Ihres Browsers widerrufen.",
    h2ThirdParty: "3. Externe Kartendienste & Geokodierung",
    pThirdParty: "Zur Umwandlung von Koordinaten in Straßenadressen oder zur Kartendarstellung kommuniziert Ihr Browser mit offenen Geodiensten:",
    tp1Title: "OpenStreetMap & Nominatim:",
    tp1Desc: "Dienste für Kartendarstellung und Reverse Geocoding unter der Open Database License (ODbL).",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Eine quelloffene JavaScript-Bibliothek, die lokal in Ihrem Browser arbeitet.",
    tpExtra: [
      {
        title: "Satelliten- & Geländekarten (Esri & OpenTopoMap):",
        desc: "Bei Auswahl der Satelliten- oder Geländeansicht werden Kartenkacheln von Esri ArcGIS World Imagery oder OpenTopoMap geladen."
      },
      {
        title: "IP-Standortdienste (ipwho.is & ipapi.co):",
        desc: "Bei Nutzung des IP-Tools oder IP-Fallbacks fragt Ihr Browser eine ungefähre Stadtschätzung bei ipwho.is (Fallback: ipapi.co) an."
      },
      {
        title: "Höhen-API (api.open-elevation.com):",
        desc: "Bei Nutzung des Höhenmessers werden die gewählten Koordinaten an api.open-elevation.com zur Höhenabfrage gesendet."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Zur Darstellung der Schriften Geist und Geist Mono werden Dateien von Google Fonts geladen; dabei werden übliche HTTP-Metadaten (u. a. Ihre IP-Adresse) übertragen."
      }
    ],
    pThirdParty2: "Weder MyLocationLab noch unsere Kartographiepartner verknüpfen Abfragen mit persönlichen Identitäten.",
    h2Ip: "4. IP-Adressen & Server-Logs",
    pIp: "Bei jedem Webzugriff wird Ihre öffentliche IP-Adresse technisch zwingend über TCP/IP übertragen. Unsere Edge-Server sind so konfiguriert, dass IP-Adressen unverzüglich anonymisiert werden.",
    h2Cookies: "5. Cookies & Tracking-Technologien",
    pCookies: "Wir setzen keine Third-Party-Tracking-Cookies oder Fingerprinting-Methoden ein. Der lokale Browserspeicher wird lediglich zur Speicherung von Maßeinheiten verwendet.",
    h2Compliance: "6. DSGVO-Konformität",
    pCompliance: "Da wir keine personenbezogenen Daten speichern oder verarbeiten, entspricht MyLocationLab vollumfänglich den Bestimmungen der europäischen Datenschutz-Grundverordnung (DSGVO).",
    h2Contact: "7. Kontakt zum Datenschutzbeauftragten",
    pContact: "Bei Fragen zu unserer Datenschutzerklärung kontaktieren Sie uns bitte über unsere Kontaktseite."
  },
  pt: {
    metaTitle: "Política de Privacidade — Zero Armazenamento de Dados | MyLocationLab",
    metaDescription: "Conheça nossa política de privacidade. Saiba por que o MyLocationLab nunca registra, salva ou vende suas coordenadas GPS ou endereço IP.",
    breadcrumb: "Política de Privacidade",
    titlePrefix: "Política de",
    titleHighlight: "Privacidade",
    effectiveDate: "Vigência: 15 de setembro de 2026. Seus dados de localização pertencem estritamente a você.",
    h2Principle: "1. Princípio Fundamental: Zero Retenção de Dados",
    pPrinciple1: "No MyLocationLab, nossa arquitetura adota uma regra inegociável: não coletamos, não armazenamos, não registramos e não comercializamos dados de localização.",
    pPrinciple2: "Todas as operações matemáticas e renderizações acontecem localmente dentro do navegador do seu dispositivo.",
    h2Perms: "2. Como Operam as Permissões de Localização (W3C Geolocation API)",
    pPerms: "O acesso aos dados geográficos utiliza estritamente o padrão universal W3C HTML5 Geolocation API.",
    perm1Title: "Consentimento Explícito:",
    perm1Desc: "O navegador só disponibiliza coordenadas mediante a aprovação expressa na janela de autorização.",
    perm2Title: "Sem Rastreamento em Segundo Plano:",
    perm2Desc: "A leitura só ocorre ao clicar intencionalmente em uma função. Ao fechar a aba, a conexão é encerrada imediatamente.",
    perm3Title: "Revogação Simples:",
    perm3Desc: "A permissão pode ser desfeita a qualquer momento nas opções de segurança do navegador.",
    h2ThirdParty: "3. Mapeamento e Consultas de Geocodificação Externa",
    pThirdParty: "Para converter pares de coordenadas em endereços postais, o navegador consulta fontes cartográficas abertas:",
    tp1Title: "OpenStreetMap e Nominatim:",
    tp1Desc: "Bases utilizadas para carregamento de mapas e geocodificação sob licença Open Database License.",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Biblioteca de código aberto executada no dispositivo para manuseio do mapa.",
    tpExtra: [
      {
        title: "Camadas de satélite e terreno (Esri e OpenTopoMap):",
        desc: "Ao escolher a visualização de satélite ou terreno, os blocos do mapa são carregados de Esri ArcGIS World Imagery ou OpenTopoMap."
      },
      {
        title: "Provedores de geolocalização por IP (ipwho.is e ipapi.co):",
        desc: "Ao usar a ferramenta de IP ou o fallback por IP, seu navegador solicita uma estimativa por cidade a ipwho.is, com ipapi.co como alternativa."
      },
      {
        title: "API de elevação (api.open-elevation.com):",
        desc: "Ao usar a ferramenta de altitude, as coordenadas são enviadas para api.open-elevation.com para consultar a elevação aproximada."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "As páginas carregam as fontes Geist e Geist Mono do Google Fonts, que recebe metadados HTTP padrão (como seu endereço IP)."
      }
    ],
    pThirdParty2: "Nenhuma consulta cartográfica é correlacionada a identificadores pessoais.",
    h2Ip: "4. Endereços IP e Registros em Servidor",
    pIp: "A transmissão do IP público é indispensável ao protocolo TCP/IP de navegação. Nossos servidores de borda são ajustados para anonimizar endereços IP e dispensar logs contínuos.",
    h2Cookies: "5. Cookies e Tecnologias de Monitoramento",
    pCookies: "Não utilizamos cookies invasivos de terceiros ou técnicas de fingerprinting. O armazenamento local guarda apenas suas preferências de medida (metros ou pés).",
    h2Compliance: "6. Conformidade com LGPD e GDPR",
    pCompliance: "Como não armazenamos nem repassamos dados de usuários, operamos em perfeita consonância com a Lei Geral de Proteção de Dados (LGPD) e o GDPR europeu.",
    h2Contact: "7. Encarregado de Proteção de Dados",
    pContact: "Dúvidas sobre o tratamento de privacidade podem ser encaminhadas através da nossa Página de Contato."
  },
  hi: {
    metaTitle: "गोपनीयता नीति — ज़ीरो डेटा रिटेंशन | MyLocationLab",
    metaDescription: "हमारी स्पष्ट और पारदर्शी गोपनीयता नीति पढ़ें। जानें कि MyLocationLab आपके GPS निर्देशांक या IP लोकेशन कभी रिकॉर्ड, लॉग या बेच क्यों नहीं करता।",
    breadcrumb: "गोपनीयता नीति",
    titlePrefix: "गोपनीयता",
    titleHighlight: "नीति",
    effectiveDate: "प्रभावी तिथि: 15 सितंबर 2026। आपका लोकेशन डेटा निजी और व्यक्तिगत है तथा अनन्य रूप से आपका ही है।",
    h2Principle: "1. मूल सिद्धांत: ज़ीरो-डेटा रिटेंशन",
    pPrinciple1: "MyLocationLab में हमारी आर्किटेक्चर एक अटल सिद्धांत पर बनी है: हम आपका लोकेशन डेटा एकत्र, संग्रहीत, लॉग या मुद्रीकृत नहीं करते।",
    pPrinciple2: "जब आप हमारी वेबसाइट पर कोई भी टूल उपयोग करते हैं, तो सभी गणनाएं आपके डिवाइस के वेब ब्राउज़र के भीतर स्थानीय रूप से की जाती हैं।",
    h2Perms: "2. लोकेशन अनुमतियां कैसे काम करती हैं (W3C Geolocation API)",
    pPerms: "हम आपके डिवाइस की पोज़िशन तक पहुंच केवल मानकीकृत W3C HTML5 Geolocation API के माध्यम से करते हैं।",
    perm1Title: "स्पष्ट सहमति:",
    perm1Desc: "अनुमति संवाद दिखाए बिना आपका ब्राउज़र कभी भी आपके निर्देशांक उजागर नहीं करेगा।",
    perm2Title: "कोई बैकग्राउंड ट्रैकिंग नहीं:",
    perm2Desc: "हम केवल तब आपकी पोज़िशन पढ़ते हैं जब आप सक्रिय रूप से कोई बटन दबाते हैं या किसी टूल से इंटरैक्ट करते हैं। टैब बंद करते ही सभी लोकेशन एक्सेस तुरंत समाप्त हो जाती है।",
    perm3Title: "अनुमति रद्द करना:",
    perm3Desc: "आप अपने ब्राउज़र की साइट सेटिंग्स से किसी भी समय लोकेशन एक्सेस रद्द कर सकते हैं।",
    h2ThirdParty: "3. थर्ड-पार्टी मैपिंग और रिवर्स जियोकोडिंग अनुरोध",
    pThirdParty: "आपके कच्चे अक्षांश-देशांतर निर्देशांकों को पठनीय सड़क के पते में बदलने या इंटरैक्टिव नक्शा दिखाने के लिए, आपका ब्राउज़र सीधे ओपन-सोर्स मैपिंग API से संवाद करता है:",
    tp1Title: "OpenStreetMap और Nominatim:",
    tp1Desc: "Open Database License के अंतर्गत नक्शा टाइल रेंडरिंग और रिवर्स जियोकोडिंग के लिए उपयोग किया जाता है।",
    tp2Title: "Leaflet.js:",
    tp2Desc: "एक ओपन-सोर्स क्लाइंट-साइड JavaScript लाइब्रेरी जो नक्शा टाइल रेंडर करने के लिए आपके ब्राउज़र में स्थानीय रूप से चलती है।",
    tpExtra: [
      {
        title: "सैटेलाइट और टेरेन मैप लेयर (Esri और OpenTopoMap):",
        desc: "सैटेलाइट या टेरेन व्यू चुनने पर मैप टाइलें Esri ArcGIS World Imagery या OpenTopoMap से लोड होती हैं।"
      },
      {
        title: "IP जियोलोकेशन सेवाएँ (ipwho.is और ipapi.co):",
        desc: "IP लोकेशन टूल या IP फ़ॉलबैक उपयोग करने पर आपका ब्राउज़र अनुमानित शहर-स्तरीय स्थान के लिए ipwho.is (बैकअप: ipapi.co) से अनुरोध करता है।"
      },
      {
        title: "एलिवेशन API (api.open-elevation.com):",
        desc: "ऊँचाई खोजक टूल का उपयोग करते समय आपके निर्देशांक अनुमानित ऊँचाई प्राप्त करने के लिए api.open-elevation.com पर भेजे जाते हैं।"
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "पेज Geist और Geist Mono फ़ॉन्ट्स Google Fonts से लोड करते हैं, जिसे फ़ाइल देने हेतु मानक HTTP मेटाडेटा (जैसे IP पता) प्राप्त होता है।"
      }
    ],
    pThirdParty2: "MyLocationLab और हमारे ओपन-सोर्स कार्टोग्राफिक पार्टनर कोई भी अनुरोध आपकी पहचान से नहीं जोड़ते।",
    h2Ip: "4. IP पते और सर्वर लॉग",
    pIp: "जब आप किसी वेब सर्वर से जुड़ते हैं, तो आपका सार्वजनिक IP पता बुनियादी TCP/IP इंटरनेट प्रोटोकॉल संचार के हिस्से के रूप में ट्रांसमिट होता है। हम अपने होस्टिंग एज सर्वर को IP पते गुमनाम करने और स्थायी उपयोगकर्ता पहचानकर्ता लॉग करने से बचने के लिए कॉन्फ़िगर करते हैं।",
    h2Cookies: "5. कुकीज़ और ट्रैकिंग तकनीकें",
    pCookies: "MyLocationLab घुसपैठी क्रॉस-साइट ट्रैकिंग कुकीज़, व्यवहार-आधारित ट्रैकिंग स्क्रिप्ट या फिंगरप्रिंटिंग बीकन का उपयोग नहीं करता। यदि लोकल स्टोरेज का उपयोग होता है, तो केवल आपकी इकाई प्राथमिकताएं (जैसे मीट्रिक मीटर बनाम इंपीरियल फीट) याद रखने के लिए।",
    h2Compliance: "6. GDPR, CCPA और वैश्विक अनुपालन",
    pCompliance: "चूंकि हम व्यक्तिगत डेटा या लोकेशन इतिहास को स्टोर, प्रोसेस या बेचते नहीं, हम यूरोपीय सामान्य डेटा संरक्षण विनियम (GDPR), कैलिफोर्निया कंज्यूमर प्राइवेसी एक्ट (CCPA) तथा भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP) सहित अंतरराष्ट्रीय गोपनीयता ढांचों का पूर्ण अनुपालन करते हैं।",
    h2Contact: "7. अपने डेटा संरक्षण अधिकारी से संपर्क करें",
    pContact: "यदि आपको इस नीति के संबंध में कोई प्रश्न या गोपनीयता संबंधी चिंता है, तो कृपया हमारे संपर्क पृष्ठ के माध्यम से हमसे संपर्क करें।"
  },
  id: {
    metaTitle: "Kebijakan Privasi — Retensi Nol Data | MyLocationLab",
    metaDescription: "Baca kebijakan privasi kami yang jelas dan transparan. Ketahui mengapa MyLocationLab tidak pernah mencatat, menyimpan, atau menjual koordinat GPS dan lokasi IP Anda.",
    breadcrumb: "Kebijakan Privasi",
    titlePrefix: "Kebijakan",
    titleHighlight: "Privasi",
    effectiveDate: "Tanggal Berlaku: 15 September 2026. Data lokasi Anda bersifat pribadi dan sepenuhnya milik Anda.",
    h2Principle: "1. Prinsip Utama: Retensi Nol Data",
    pPrinciple1: "Di MyLocationLab, arsitektur kami dibangun di atas satu prinsip yang tak tergoyahkan: kami tidak mengumpulkan, menyimpan, mencatat, atau memonetisasi data lokasi Anda.",
    pPrinciple2: "Saat Anda menggunakan alat mana pun di situs kami, semua perhitungan dilakukan secara lokal di dalam peramban web perangkat Anda.",
    h2Perms: "2. Cara Kerja Izin Lokasi (W3C Geolocation API)",
    pPerms: "Kami mengakses posisi perangkat Anda secara ketat melalui W3C HTML5 Geolocation API yang terstandarisasi.",
    perm1Title: "Persetujuan Eksplisit:",
    perm1Desc: "Peramban Anda tidak akan pernah mengekspos koordinat tanpa menampilkan dialog izin terlebih dahulu.",
    perm2Title: "Tanpa Pelacakan Latar Belakang:",
    perm2Desc: "Kami hanya membaca posisi Anda saat Anda menekan tombol atau berinteraksi dengan alat secara aktif. Begitu Anda menutup tab, semua akses lokasi langsung dihentikan.",
    perm3Title: "Pencabutan Izin:",
    perm3Desc: "Anda dapat mencabut akses lokasi kapan saja melalui pengaturan situs di peramban Anda.",
    h2ThirdParty: "3. Permintaan Pemetaan & Reverse Geocoding Pihak Ketiga",
    pThirdParty: "Untuk mengubah koordinat lintang dan bujur mentah Anda menjadi alamat jalan yang mudah dibaca atau menampilkan peta interaktif, peramban Anda berkomunikasi langsung dengan API pemetaan sumber terbuka:",
    tp1Title: "OpenStreetMap & Nominatim:",
    tp1Desc: "Digunakan untuk merender ubin peta dan reverse geocoding di bawah Open Database License.",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Pustaka JavaScript sisi klien sumber terbuka yang berjalan secara lokal di peramban Anda untuk merender ubin peta.",
    tpExtra: [
      {
        title: "Lapisan satelit & medan (Esri & OpenTopoMap):",
        desc: "Saat memilih tampilan satelit atau medan, ubin peta dimuat dari Esri ArcGIS World Imagery atau OpenTopoMap."
      },
      {
        title: "Penyedia geolokasi IP (ipwho.is & ipapi.co):",
        desc: "Saat memakai alat lokasi IP atau cadangan IP, peramban Anda meminta perkiraan tingkat kota dari ipwho.is dengan ipapi.co sebagai cadangan."
      },
      {
        title: "API elevasi (api.open-elevation.com):",
        desc: "Saat memakai pencari ketinggian, koordinat dikirim ke api.open-elevation.com untuk mengambil perkiraan ketinggian."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Halaman memuat font Geist dan Geist Mono dari Google Fonts yang menerima metadata HTTP standar (seperti alamat IP Anda)."
      }
    ],
    pThirdParty2: "Baik MyLocationLab maupun mitra kartografi sumber terbuka kami tidak mengaitkan permintaan Anda dengan identitas Anda.",
    h2Ip: "4. Alamat IP & Log Server",
    pIp: "Saat Anda terhubung ke server web mana pun, alamat IP publik Anda dikirimkan sebagai bagian dari komunikasi protokol dasar TCP/IP. Kami mengonfigurasi server edge hosting kami untuk menganonimkan alamat IP dan tidak mencatat pengidentifikasi pengguna yang persisten.",
    h2Cookies: "5. Cookie dan Teknologi Pelacakan",
    pCookies: "MyLocationLab tidak menggunakan cookie pelacakan lintas situs yang invasif, skrip pelacakan perilaku, atau beacon fingerprinting. Jika penyimpanan lokal digunakan, itu semata-mata untuk mengingat preferensi satuan Anda (misalnya meter metrik vs. kaki imperial).",
    h2Compliance: "6. Kepatuhan GDPR, CCPA & Standar Global",
    pCompliance: "Karena kami tidak menyimpan, memproses, atau menjual data pribadi maupun riwayat lokasi, kami sepenuhnya patuh terhadap General Data Protection Regulation (GDPR) Eropa, California Consumer Privacy Act (CCPA), serta Undang-Undang Pelindungan Data Pribadi (UU PDP) Indonesia.",
    h2Contact: "7. Hubungi Petugas Perlindungan Data Kami",
    pContact: "Jika Anda memiliki pertanyaan atau kekhawatiran privasi mengenai kebijakan ini, silakan hubungi kami melalui Halaman Kontak kami."
  },
  ja: {
    metaTitle: "プライバシーポリシー — 位置情報の保護方針 | MyLocationLab",
    metaDescription: "透明性の高いプライバシーポリシー。位置情報のサーバー保存・売却は行いません。GPS測位、OpenStreetMap住所検索の仕組みを明示。",
    breadcrumb: "プライバシーポリシー",
    titlePrefix: "プライバシー",
    titleHighlight: "ポリシー",
    effectiveDate: "発効日: 2026年10月。お客様の位置情報は極めて個人的な情報であり、お客様自身にのみ帰属します。",
    h2Principle: "1. 基本方針: 位置情報のデータ非保持（ゼロログ）",
    pPrinciple1: "MyLocationLabはプライバシーファーストで設計されています。サーバー上でお客様の座標、住所、位置履歴を記録、保存、販売することは一切ありません。",
    pPrinciple2: "測位計算（座標変換、距離計算、方位角）はすべてブラウザ上でローカルに実行されます。座標がOpenStreetMapに送信されるのは住所を特定する際のみです。",
    h2Perms: "2. 位置情報アクセスの仕組み (W3C Geolocation API)",
    pPerms: "標準化されたW3C HTML5 Geolocation APIを通じて、お客様の明示的な許可に基づき端末の位置情報を受信します。",
    perm1Title: "明示的なクリック操作時のみ:",
    perm1Desc: "ページ読み込み時に自動で許可を要求することはありません。「現在地を取得」をクリックした時のみ確認ダイアログが表示されます。",
    perm2Title: "バックグラウンド追跡なし:",
    perm2Desc: "ツール操作時のみ測位を行い、タブを閉じた瞬間に端末のGPSハードウェアへのアクセスは完全に遮断されます。",
    perm3Title: "いつでも許可を取り消し可能:",
    perm3Desc: "ブラウザのサイト設定から、いつでもワンクリックで位置情報の許可を取り消すことができます。",
    h2ThirdParty: "3. 地図描画と逆ジオコーディングの外部通信",
    pThirdParty: "緯度経度を郵便住所に変換し、インタラクティブ地図を表示するために、ブラウザは信頼性の高いオープンソースAPIと直接通信します：",
    tp1Title: "OpenStreetMap & Nominatim:",
    tp1Desc: "地図タイルの描画および住所の逆引き検索に使用されます（ODbLライセンス準拠）。",
    tp2Title: "Leaflet.js:",
    tp2Desc: "地図のレンダリングをブラウザ側で軽量かつ安全に行うオープンソースJavaScriptライブラリです。",
    tpExtra: [
      {
        title: "衛星・地形マップタイル (Esri / OpenTopoMap):",
        desc: "衛星写真や地形図を選択した際、Esri ArcGIS World ImageryまたはOpenTopoMapからタイルが直接読み込まれます。"
      },
      {
        title: "IP位置情報プロバイダー (ipwho.is / ipapi.co):",
        desc: "IP位置情報ツールやIPフォールバックを使用すると、ブラウザがipwho.is（予備: ipapi.co）から都市レベルのおおよその位置を取得します。"
      },
      {
        title: "標高API (api.open-elevation.com):",
        desc: "標高ファインダーを使用する際、指定または検出した座標がapi.open-elevation.comへ送信され、海抜高度を取得します。"
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "GeistおよびGeist MonoフォントをGoogle Fontsから読み込みます。配信時に標準的なHTTPメタデータ（IPアドレス等）が送信されます。"
      }
    ],
    pThirdParty2: "MyLocationLabおよび提携するオープンソース機関が、検索リクエストをお客様の個人識別情報と紐付けることはありません。",
    h2Ip: "4. IPアドレスとサーバーログ",
    pIp: "Web通信の確立に必要なTCP/IPプロトコルに基づきIPアドレスは一時的にパケット伝送されますが、当サイトのエッジサーバーはIPアドレスを匿名化し、永続ログを残さないよう設定されています。",
    h2Cookies: "5. Cookieおよび追跡技術について",
    pCookies: "クロスサイト追跡Cookie、行動追跡ピクセル、端末フィンガープリンティングは一切使用しません。ローカルストレージを使用する場合も、メートル法かヤードポンド法かといった表示単位の保存に限定されます。",
    h2Compliance: "6. GDPR・APPI（個人情報保護法）等の国際的準拠",
    pCompliance: "個人データや位置履歴を保存・販売しないため、EU一般データ保護規則（GDPR）、カリフォルニア州消費者プライバシー法（CCPA）、日本の個人情報保護法（APPI）に完全に準拠しています。",
    h2Contact: "7. 個人情報保護・プライバシー責任者への連絡",
    pContact: "本ポリシーに関してご不明な点や懸念事項がございましたら、お問い合わせページよりお気軽にご連絡ください。"
  },
  it: {
    metaTitle: "Informativa sulla Privacy — Gestione dei Dati di Posizione | MyLocationLab",
    metaDescription: "Leggi la nostra trasparente informativa sulla privacy. Nessuna memorizzazione né vendita delle coordinate. Scopri il funzionamento del GPS.",
    breadcrumb: "Informativa sulla Privacy",
    titlePrefix: "Informativa sulla",
    titleHighlight: "Privacy",
    effectiveDate: "Data di efficacia: Ottobre 2026. La tua posizione è privata e appartiene esclusivamente a te.",
    h2Principle: "1. Principio Fondamentale: Nessuna Archiviazione della Posizione",
    pPrinciple1: "Su MyLocationLab l'architettura è concepita con la privacy al centro: non registriamo, memorizziamo né vendiamo coordinate o cronologie su nessun server.",
    pPrinciple2: "I calcoli di posizione (geodesia, distanze, conversioni) vengono eseguiti localmente nel tuo browser web. Le coordinate raggiungono OpenStreetMap solo per ricavare l'indirizzo civico.",
    h2Perms: "2. Funzionamento dei Permessi di Localizzazione (API W3C)",
    pPerms: "Accediamo alla posizione del tuo dispositivo unicamente tramite l'API standardizzata W3C HTML5 Geolocation su tua azione volontaria.",
    perm1Title: "Richiesta Solo su Clic:",
    perm1Desc: "Non attiviamo mai la richiesta al caricamento della pagina. Il prompt del browser appare solo quando premi intenzionalmente 'Ottieni la Mia Posizione'.",
    perm2Title: "Nessun Tracciamento in Background:",
    perm2Desc: "Leggiamo la posizione solo durante l'interazione attiva. Alla chiusura della scheda, ogni accesso ai sensori si interrompe immediatamente.",
    perm3Title: "Revoca Immediata:",
    perm3Desc: "Puoi revocare i permessi in qualsiasi momento dalle impostazioni del browser con un solo clic.",
    h2ThirdParty: "3. Servizi Cartografici di Terze Parti e Geocodifica Inversa",
    pThirdParty: "Per trasformare coordinate numeriche in indirizzi leggibili o mostrare la mappa, il tuo browser comunica con partner cartografici aperti:",
    tp1Title: "OpenStreetMap & Nominatim:",
    tp1Desc: "Utilizzati per il rendering dei riquadri della mappa e la geocodifica inversa con licenza Open Database License (ODbL).",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Libreria JavaScript open-source lato client eseguita localmente nel browser per mostrare la mappa.",
    tpExtra: [
      {
        title: "Layer satellitari e terreno (Esri e OpenTopoMap):",
        desc: "Selezionando la vista satellitare o rilievo, le mappe vengono caricate da Esri ArcGIS World Imagery o OpenTopoMap."
      },
      {
        title: "Fornitori di geolocalizzazione IP (ipwho.is e ipapi.co):",
        desc: "Usando lo strumento IP o il fallback IP, il browser richiede una stima a livello di città a ipwho.is, con ipapi.co come riserva."
      },
      {
        title: "API altitudine (api.open-elevation.com):",
        desc: "Usando lo strumento altitudine, le coordinate vengono inviate a api.open-elevation.com per ottenere la quota approssimativa."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Le pagine caricano i font Geist e Geist Mono da Google Fonts, che riceve i normali metadati HTTP (come l'indirizzo IP)."
      }
    ],
    pThirdParty2: "Né MyLocationLab né i partner cartografici associano le coordinate alla tua identità o al tuo profilo.",
    h2Ip: "4. Indirizzi IP e Registri del Server",
    pIp: "Durante la connessione a un server web, l'indirizzo IP pubblico viene trasmesso come parte dei protocolli internet TCP/IP. I nostri server edge sono configurati per anonimizzare gli indirizzi IP e non registrare identificatori persistenti.",
    h2Cookies: "5. Cookie e Tecnologie di Tracciamento",
    pCookies: "MyLocationLab non utilizza cookie pubblicitari invasivi, script di profilazione comportamentale o fingerprinting. L'archiviazione locale serve solo a memorizzare le unità di misura preferite (es. metri vs piedi).",
    h2Compliance: "6. Conformità GDPR, CCPA e Normative Internazionali",
    pCompliance: "Poiché non conserviamo né commercializziamo dati personali o cronologie, operiamo in piena conformità con il Regolamento Generale sulla Protezione dei Dati dell'UE (GDPR) e con il California Consumer Privacy Act (CCPA).",
    h2Contact: "7. Contatta il Responsabile della Protezione dei Dati",
    pContact: "Per qualsiasi dubbio o chiarimento in merito alla presente informativa, ti invitiamo a scriverci tramite la nostra pagina di contatto."
  },
  ru: {
    metaTitle: "Политика Конфиденциальности — Защита Геоданных | MyLocationLab",
    metaDescription: "Прозрачная политика конфиденциальности. Мы не сохраняем и не продаем ваши координаты. Узнайте, как работает GPS и поиск адресов.",
    breadcrumb: "Политика Конфиденциальности",
    titlePrefix: "Политика",
    titleHighlight: "Конфиденциальности",
    effectiveDate: "Дата вступления в силу: Октябрь 2026 года. Ваши геоданные — это личная информация, принадлежащая только вам.",
    h2Principle: "1. Главный Принцип: Нулевой Сбор и Хранение Геоданных",
    pPrinciple1: "Архитектура MyLocationLab спроектирована с приоритетом приватности: мы не собираем, не логируем и не продаем ваши координаты и историю перемещений.",
    pPrinciple2: "Все математические расчеты (преобразование форматов, вычисление расстояний) выполняются непосредственно в браузере. Координаты передаются в OpenStreetMap только для определения адреса.",
    h2Perms: "2. Разрешения на Доступ к Геолокации (W3C Geolocation API)",
    pPerms: "Доступ к модулю GNSS вашего устройства осуществляется исключительно через официальный стандарт W3C HTML5 Geolocation API при явном согласии.",
    perm1Title: "Запрос Только по Клику:",
    perm1Desc: "Мы никогда не запрашиваем доступ автоматически при открытии страницы. Диалог появляется только при нажатии кнопки «Определить Мое Местоположение».",
    perm2Title: "Никакого Фонового Слежения:",
    perm2Desc: "Опрос датчиков происходит только в момент активного использования инструмента. При закрытии вкладки доступ к датчикам полностью прекращается.",
    perm3Title: "Управление Разрешениями:",
    perm3Desc: "Вы можете в любой момент отозвать доступ к местоположению в настройках безопасности вашего браузера.",
    h2ThirdParty: "3. Картографические Сервисы и Обратное Геокодирование",
    pThirdParty: "Для отображения интерактивной карты и определения почтового адреса браузер напрямую обращается к открытым сервисам:",
    tp1Title: "OpenStreetMap и Nominatim:",
    tp1Desc: "Применяются для отрисовки картографических тайлов и преобразования координат в адреса по лицензии ODbL.",
    tp2Title: "Leaflet.js:",
    tp2Desc: "Открытая библиотека JavaScript, работающая локально в браузере для безопасного интерактивного показа карты.",
    tpExtra: [
      {
        title: "Спутниковые и рельефные слои (Esri и OpenTopoMap):",
        desc: "При выборе спутникового вида или рельефа тайлы загружаются с серверов Esri ArcGIS World Imagery или OpenTopoMap."
      },
      {
        title: "Сервисы IP-геолокации (ipwho.is и ipapi.co):",
        desc: "При использовании инструмента IP или резервного определения по IP браузер запрашивает приблизительный город у ipwho.is (резерв: ipapi.co)."
      },
      {
        title: "API высоты (api.open-elevation.com):",
        desc: "При использовании поиска высоты координаты отправляются в api.open-elevation.com для расчёта высоты над уровнем моря."
      },
      {
        title: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):",
        desc: "Страницы загружают шрифты Geist и Geist Mono с Google Fonts, который получает стандартные HTTP-данные (например, IP-адрес)."
      }
    ],
    pThirdParty2: "Ни сервис MyLocationLab, ни сообщество OpenStreetMap не связывают картографические запросы с вашей личностью.",
    h2Ip: "4. IP-Адреса и Серверные Логи",
    pIp: "При подключении к веб-серверу публичный IP-адрес передается в рамках базовых протоколов TCP/IP. Наши пограничные серверы настроены на автоматическую анонимизацию IP и не ведут долгосрочные журналы идентификаторов.",
    h2Cookies: "5. Файлы Cookie и Трекеры",
    pCookies: "MyLocationLab не использует межсайтовые рекламные cookie, поведенческие скрипты или цифровые отпечатки устройств (fingerprinting). Локальное хранилище сохраняет лишь единицы измерения (метры или футы).",
    h2Compliance: "6. Соответствие GDPR, CCPA и Законодательству о ПД",
    pCompliance: "Поскольку сервис не накапливает и не передает персональные геоданные третьим лицам, мы полностью соблюдаем европейский регламент GDPR, закон Калифорнии CCPA и нормы защиты персональных данных.",
    h2Contact: "7. Связь со Службой Защиты Данных",
    pContact: "Если у вас возникли вопросы касательно настоящей политики конфиденциальности, пожалуйста, напишите нам через страницу контактов."
  }
};
