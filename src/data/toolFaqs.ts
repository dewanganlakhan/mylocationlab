/**
 * MyLocationLab — Tool FAQs Registry
 * Comprehensive, localized FAQs for all 10 location & geodesy tools.
 * Supports en, es, fr, de, pt, hi, id, ja, it, ru with contextual interlinking.
 */
import { getLocalizedPath, type SupportedLang, defaultLang } from '../i18n/config';

export interface ToolFAQItem {
  question: string;
  answer: string;
}

export const toolFaqTitles: Record<string, string> = {
  en: "Frequently Asked Questions",
  es: "Preguntas Frecuentes",
  fr: "Foire Aux Questions",
  de: "Häufig Gestellte Fragen",
  pt: "Perguntas Frequentes",
  hi: "अक्सर पूछे जाने वाले सवाल",
  id: "Pertanyaan yang Sering Diajukan",
  ja: "よくある質問",
  it: "Domande Frequenti",
  ru: "Часто Задаваемые Вопросы",
};

type FaqBuilder = (l: SupportedLang) => ToolFAQItem[];

export const toolFaqsData: Record<string, Record<string, FaqBuilder>> = {
  'gps-coordinates': {
    en: (l) => [
      {
        question: "How do I find my current GPS coordinates?",
        answer: "This tool automatically queries your device's built-in GNSS hardware using the standard browser Geolocation API when the page loads. When prompted, tap <strong>Allow</strong> to grant permission. If geolocation was previously blocked or failed, click the <strong>Find My GPS Coordinates</strong> button to trigger a manual hardware poll."
      },
      {
        question: "What format are the GPS coordinates in?",
        answer: `By default, coordinates are rendered in <strong>Decimal Degrees (DD)</strong> (e.g. <code>28.6139, 77.2090</code>), the universal standard for modern web mapping and GPS receivers. The tool also provides traditional <strong>Degrees Minutes Seconds (DMS)</strong>. To convert between UTM, MGRS, or Plus Codes, visit our <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Coordinate Converter</a>.`
      },
      {
        question: "How accurate are these GPS coordinates?",
        answer: "Under clear outdoor skies, modern dual-band smartphones achieve a horizontal accuracy radius of <strong>3 to 5 meters</strong> (10–16 feet). Indoors, near skyscrapers, or beneath heavy forest canopy, signal reflection (multipath) may widen this margin to 10–50 meters. Your exact real-time accuracy radius is shown in the results box."
      },
      {
        question: "What is the difference between GPS coordinates and IP-based location?",
        answer: `GPS coordinates are calculated directly from high-precision satellite signals received by your device's radio hardware, providing exact pinpoint accuracy. In contrast, IP geolocation guesses your position based on internet service provider routing centers, which can be off by tens of kilometers. Read our full technical comparison in <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs IP Location</a>.`
      },
      {
        question: "How can I convert GPS coordinates into a street address?",
        answer: `You can translate raw numerical coordinates into a street name, house number, and postal code using our <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Reverse Geocoder</a> or inspect your physical position with the interactive <a href="${getLocalizedPath('/tools/address-finder/', l)}">Address Finder</a>.`
      },
      {
        question: "Can I obtain GPS coordinates without an internet connection?",
        answer: `Yes. Your device's internal GNSS receiver receives one-way radio broadcasts directly from orbiting satellites without needing cellular data or Wi-Fi. However, an internet connection speeds up satellite locking via Assisted GPS (A-GPS). Learn how orbital trilateration works in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">How GPS Location Works</a> and monitor satellite health with our <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">GPS Accuracy Checker</a>.`
      }
    ],
    es: (l) => [
      {
        question: "¿Cómo obtengo mis coordenadas GPS actuales?",
        answer: "Esta herramienta consulta de forma automática el receptor GNSS de su dispositivo mediante la API Geolocation del navegador al cargar la página. Pulse <strong>Permitir</strong> en el aviso de permisos. Si la detección falla, pulse el botón <strong>Obtener Coordenadas GPS</strong> para un nuevo intento manual."
      },
      {
        question: "¿En qué formato se presentan las coordenadas?",
        answer: `Por defecto se muestran en <strong>Grados Decimales (DD)</strong> (ej. <code>28.6139, 77.2090</code>) y formato sexagesimal <strong>Grados Minutos Segundos (DMS)</strong>. Para transformarlas a UTM militar o códigos Plus Code, use nuestro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a>.`
      },
      {
        question: "¿Qué precisión tienen estas coordenadas satelitales?",
        answer: "En exteriores despejados, un smartphone moderno alcanza una precisión de <strong>3 a 5 metros</strong>. En interiores o cañones urbanos, la dispersión puede situarse entre 10 y 50 metros. El margen de error exacto se indica en pantalla en tiempo real."
      },
      {
        question: "¿Cuál es la diferencia entre coordenadas GPS y ubicación por IP?",
        answer: `El GPS calcula su posición mediante señales de satélites en órbita con margen métrico. La geolocalización IP identifica el nodo de su proveedor de internet, pudiendo fallar por decenas de kilómetros. Revise la comparativa en <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Ubicación por IP</a>.`
      },
      {
        question: "¿Cómo convierto estas coordenadas en una dirección postal?",
        answer: `Puede resolver el nombre de calle y número exacto utilizando nuestro <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificador Inverso</a> o consultar el mapa en el <a href="${getLocalizedPath('/tools/address-finder/', l)}">Buscador de Dirección</a>.`
      },
      {
        question: "¿Puedo obtener coordenadas GPS sin conexión a internet?",
        answer: `Sí. El chip GNSS recibe transmisiones de satélites directamente sin consumir datos móviles. La conexión a internet solo agiliza la sincronización inicial mediante A-GPS. Descubra los fundamentos en <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cómo funciona el GPS</a> y compruebe su señal con el <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Comprobador de Precisión GPS</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Comment trouver mes coordonnées GPS actuelles ?",
        answer: "Cet outil interroge directement le capteur GNSS de votre appareil via l'API Geolocation standard du navigateur. Cliquez sur <strong>Autoriser</strong> lors de la demande de géolocalisation. En cas d'échec, appuyez sur <strong>Trouver Mes Coordonnées GPS</strong> pour forcer une détection manuelle."
      },
      {
        question: "Sous quel format les coordonnées sont-elles affichées ?",
        answer: `Les coordonnées apparaissent en <strong>Degrés Décimaux (DD)</strong> (ex. <code>48.8584, 2.2945</code>) ainsi qu'en <strong>Degrés Minutes Secondes (DMS)</strong>. Pour des conversions vers la grille militaire UTM ou MGRS, visitez notre <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertisseur de Coordonnées</a>.`
      },
      {
        question: "Quelle est la précision des coordonnées mesurées ?",
        answer: "En extérieur et ciel dégagé, les smartphones récents offrent une précision de <strong>3 à 5 mètres</strong>. En intérieur ou entre de hauts immeubles, l'incertitude peut atteindre 10 à 50 mètres. Le rayon d'erreur exact est affiché en mètres."
      },
      {
        question: "Quelle différence entre coordonnées GPS et localisation par IP ?",
        answer: `Le GPS repose sur des signaux de satellites en orbite avec une justesse métrique. La géolocalisation IP localise le centre de routage de votre fournisseur d'accès internet, avec des écarts fréquents de plusieurs kilomètres. Lisez notre comparatif complet dans <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Localisation IP</a>.`
      },
      {
        question: "Comment traduire ces coordonnées en adresse physique ?",
        answer: `Utilisez notre outil dédié de <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Géocodage Inverse</a> ou inspectez votre rue sur le <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localisateur d'Adresse</a>.`
      },
      {
        question: "Puis-je mesurer mes coordonnées sans connexion internet ?",
        answer: `Oui. L'antenne GNSS interne capte les ondes radio des satellites sans forfait ni Wi-Fi. La connexion sert uniquement à accélérer l'acquisition initiale via le système A-GPS. Découvrez les détails dans notre guide <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Comment fonctionne le GPS</a> et testez votre signal dans le <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Testeur de Précision GPS</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Wie ermittle ich meine aktuellen GPS-Koordinaten?",
        answer: "Das Werkzeug ruft Ihren Gerätestandort über die HTML5-Geolocation-API direkt vom GNSS-Empfänger ab. Bestätigen Sie die Browserabfrage mit <strong>Zulassen</strong>. Falls die Erkennung fehlschlägt, klicken Sie auf <strong>Meine GPS-Koordinaten ermitteln</strong>."
      },
      {
        question: "In welchem Format werden die Koordinaten angezeigt?",
        answer: `Standardmäßig in <strong>Dezimalgrad (DD)</strong> (z.B. <code>52.5200, 13.4050</code>) sowie in traditionellen <strong>Grad Minuten Sekunden (GMS)</strong>. Für UTM- oder MGRS-Gitter nutzen Sie unseren <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Koordinaten-Konverter</a>.`
      },
      {
        question: "Wie genau sind die ermittelten Koordinaten?",
        answer: "Unter freiem Himmel erreichen moderne Mobiltelefone eine Genauigkeit von <strong>3 bis 5 Metern</strong>. In geschlossenen Räumen oder Straßenschluchten kann der Fehlerradius auf 10 bis 50 Meter ansteigen. Der aktuelle Toleranzwert wird live angezeigt."
      },
      {
        question: "Was ist der Unterschied zwischen GPS und IP-Standort?",
        answer: `GPS nutzt direkte Laufzeitsignale von Satelliten mit metrischer Präzision. Eine IP-Ortung basiert auf Einwahlknoten Ihres Internetanbieters und weicht oft viele Kilometer ab. Lesen Sie unseren Leitfaden <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs. IP-Standort</a>.`
      },
      {
        question: "Wie wandle ich Koordinaten in eine Postadresse um?",
        answer: `Nutzen Sie unseren <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Rückwärts-Geocoder</a> oder prüfen Sie den Standort auf der interaktiven Karte im <a href="${getLocalizedPath('/tools/address-finder/', l)}">Adressen-Finder</a>.`
      },
      {
        question: "Funktioniert die GPS-Bestimmung auch ohne Internet?",
        answer: `Ja. Der integrierte GPS-Chip empfängt autonome Funksignale der Satelliten ohne Mobilfunkdaten. Eine Internetverbindung beschleunigt lediglich den Erstkontakt via A-GPS. Vertiefen Sie das Thema in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Wie GPS funktioniert</a> und testen Sie Empfangswerte im <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">GPS-Genauigkeitsprüfer</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "Como descubro minhas coordenadas GPS atuais?",
        answer: "A ferramenta consulta o hardware GNSS do seu aparelho através da API Geolocation do navegador logo ao abrir a página. Clique em <strong>Permitir</strong> quando solicitado. Se houver falha, pressione <strong>Obter Coordenadas GPS</strong> para consultar manualmente."
      },
      {
        question: "Qual é o formato das coordenadas apresentadas?",
        answer: `As coordenadas são exibidas em <strong>Graus Decimais (DD)</strong> (ex: <code>-23.5505, -46.6333</code>) e <strong>Graus Minutos Segundos (DMS)</strong>. Para converter em UTM militar ou Plus Codes, acesse nosso <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a>.`
      },
      {
        question: "Qual é o nível de precisão obtido?",
        answer: "Em áreas externas abertas, celulares modernos garantem precisão de <strong>3 a 5 metros</strong>. Em ambientes fechados ou áreas densamente urbanizadas, o raio de incerteza pode variar de 10 a 50 metros."
      },
      {
        question: "Qual a diferença entre coordenadas GPS e localização por IP?",
        answer: `O GPS recebe transmissões diretas de satélites com margem métrica de erro. A localização por IP baseia-se no roteamento do provedor de internet, errando comumente por vários quilômetros. Confira o comparativo <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Localização IP</a>.`
      },
      {
        question: "Como converter coordenadas GPS em endereço com rua e número?",
        answer: `Utilize nossa ferramenta de <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificador Reverso</a> ou veja o mapa visual no <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localizador de Endereço</a>.`
      },
      {
        question: "É possível obter coordenadas GPS sem sinal de internet?",
        answer: `Sim. O receptor GNSS do aparelho capta sinais de rádio diretamente dos satélites sem precisar de dados móveis. A internet serve apenas para acelerar a sincronização inicial via A-GPS. Saiba mais em <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Como funciona o GPS</a> e monitore seu sinal no <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Verificador de Precisão GPS</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "मैं अपने वर्तमान GPS निर्देशांक कैसे प्राप्त करूं?",
        answer: "पेज लोड होते ही यह टूल ब्राउज़र Geolocation API के ज़रिए आपके डिवाइस के इनबिल्ट GPS से निर्देशांक प्राप्त करता है। अनुमति का संकेत आने पर <strong>अनुमति दें (Allow)</strong> चुनें। यदि पहचान न हो, तो <strong>मेरे GPS निर्देशांक खोजें</strong> बटन पर क्लिक करें।"
      },
      {
        question: "GPS निर्देशांक किस प्रारूप में प्रस्तुत होते हैं?",
        answer: `डिफ़ॉल्ट रूप से निर्देशांक <strong>दशमलव डिग्री (DD)</strong> (जैसे <code>28.6139, 77.2090</code>) और <strong>डिग्री मिनट सेकंड (DMS)</strong> में दिखाए जाते हैं। UTM या अन्य प्रारूपों के लिए हमारे <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">निर्देशांक कनवर्टर</a> का उपयोग करें।`
      },
      {
        question: "इन GPS निर्देशांकों की सटीकता कितनी होती है?",
        answer: "खुले आकाश के नीचे आधुनिक स्मार्टफ़ोन <strong>3 से 5 मीटर</strong> की सटीकता प्रदान करते हैं। इमारतों के भीतर या घने पेड़ों में यह दायरा 10 से 50 मीटर तक बढ़ सकता है।"
      },
      {
        question: "GPS निर्देशांक और IP लोकेशन में क्या अंतर है?",
        answer: `GPS अंतरिक्ष में स्थित सैटेलाइट से सीधे सटीक संकेत लेता है। वहीं IP लोकेशन केवल आपके इंटरनेट प्रदाता के केंद्र का अनुमान लगाती है, जिसमें कई किलोमीटर का अंतर हो सकता है। तुलना पढ़ें: <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS बनाम IP लोकेशन</a>।`
      },
      {
        question: "GPS निर्देशांकों को डाक पते में कैसे बदलें?",
        answer: `संख्यात्मक निर्देशांकों को गली और मकान नंबर में बदलने के लिए हमारे <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">रिवर्स जियोकोडर</a> या <a href="${getLocalizedPath('/tools/address-finder/', l)}">सड़क पता खोजक</a> का उपयोग करें।`
      },
      {
        question: "क्या बिना इंटरनेट के GPS निर्देशांक मिल सकते हैं?",
        answer: `हाँ। आपके फ़ोन का GPS चिप बिना मोबाइल डेटा के सैटेलाइट रेडियो सिग्नल पकड़ता है। इंटरनेट केवल A-GPS के माध्यम से शुरुआती संपर्क को तेज़ करता है। विस्तार से पढ़ें <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPS कैसे काम करता है</a> और सिग्नल की जांच <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">GPS सटीकता चेकर</a> में करें।`
      }
    ],
    id: (l) => [
      {
        question: "Bagaimana cara menemukan koordinat GPS saya saat ini?",
        answer: "Alat ini secara otomatis mengakses modul GNSS perangkat Anda menggunakan API Geolocation peramban saat halaman dimuat. Klik <strong>Izinkan</strong> saat jendela izin muncul. Jika gagal, klik tombol <strong>Cari Koordinat GPS Saya</strong> untuk mencoba secara manual."
      },
      {
        question: "Dalam format apa koordinat GPS ditampilkan?",
        answer: `Secara default disajikan dalam <strong>Derajat Desimal (DD)</strong> (mis. <code>-6.2088, 106.8456</code>) dan <strong>Derajat Menit Detik (DMS)</strong>. Untuk konversi ke proyeksi kisi UTM militer atau Plus Code, gunakan <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Konverter Koordinat</a>.`
      },
      {
        question: "Seberapa akurat koordinat GPS yang terdeteksi?",
        answer: "Di area luar ruangan terbuka, ponsel cerdas modern memiliki radius akurasi <strong>3 hingga 5 meter</strong>. Di dalam gedung atau area padat, kesalahan bisa berkisar 10–50 meter. Radius kesalahan real-time ditampilkan langsung di layar."
      },
      {
        question: "Apa perbedaan antara koordinat GPS dan lokasi berbasis IP?",
        answer: `GPS dihitung langsung dari sinyal gelombang mikro satelit dengan presisi meter. Sedangkan lokasi IP hanya memetakan rute server penyedia internet Anda yang bisa meleset puluhan kilometer. Baca panduan lengkap di <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Lokasi IP</a>.`
      },
      {
        question: "Bagaimana cara mengubah koordinat GPS menjadi alamat jalan fisik?",
        answer: `Gunakan alat <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Reverse Geocoder</a> atau periksa langsung pada peta interaktif melalui <a href="${getLocalizedPath('/tools/address-finder/', l)}">Pencari Alamat</a>.`
      },
      {
        question: "Bisakah memperoleh koordinat GPS tanpa koneksi internet?",
        answer: `Ya. Chip GNSS ponsel Anda menerima transmisi satu arah langsung dari satelit tanpa memerlukan kuota data atau Wi-Fi. Koneksi internet hanya mempercepat penguncian awal sinyal (A-GPS). Pelajari cara kerjanya di <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cara Kerja GPS</a> dan pantau sinyal di <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Pemeriksa Akurasi GPS</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "現在のGPS座標を確認するにはどうすればよいですか？",
        answer: "このツールはページ読み込み時に、ブラウザの標準Geolocation APIを使用して端末に内蔵されたGNSSハードウェアから位置情報を自動的に取得します。確認画面が表示されたら<strong>許可</strong>をタップしてください。位置情報が以前ブロックされていた場合や取得に失敗した場合は、<strong>自分のGPS座標を取得</strong>ボタンをクリックして手動で再取得してください。"
      },
      {
        question: "GPS座標はどの形式で表示されますか？",
        answer: `デフォルトでは、現代のWeb地図やGPS受信機の世界標準である<strong>十進度（DD）</strong>（例：<code>28.6139, 77.2090</code>）で表示されます。従来の<strong>度分秒（DMS）</strong>形式も併せて確認できます。UTM、MGRS、Plus Codesなどへ変換したい場合は、<a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">座標コンバーター</a>をご利用ください。`
      },
      {
        question: "これらのGPS座標はどのくらい正確ですか？",
        answer: "見晴らしの良い屋外では、最新のデュアルバンドスマートフォンで<strong>3〜5メートル</strong>（10〜16フィート）の水平精度が得られます。屋内、高層ビルの近く、濃い森林の下では信号の反射（マルチパス）により誤差が10〜50メートルに広がることがあります。現在のリアルタイム精度半径は結果ボックスに表示されます。"
      },
      {
        question: "GPS座標とIPベースの位置情報の違いは何ですか？",
        answer: `GPS座標は端末の無線ハードウェアが受信する高精度な衛星信号から直接計算されるため、ピンポイントの精度が得られます。一方、IPジオロケーションはインターネットサービスプロバイダーの中継拠点から位置を推測するため、数十キロメートルずれることがあります。詳しい技術比較は<a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPSとIP位置情報の比較</a>をご覧ください。`
      },
      {
        question: "GPS座標を住所に変換するにはどうすればよいですか？",
        answer: `数値の座標を道路名・番地・郵便番号に変換するには、<a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">リバースジオコーダー</a>を使用するか、インタラクティブな<a href="${getLocalizedPath('/tools/address-finder/', l)}">住所ファインダー</a>で位置を確認してください。`
      },
      {
        question: "インターネット接続なしでもGPS座標を取得できますか？",
        answer: `はい。端末内蔵のGNSS受信機は、モバイルデータやWi-Fiを使わずに周回衛星からの一方向無線信号を受信します。ただし、インターネット接続があるとAssisted GPS（A-GPS）により衛星の測位が高速化されます。衛星測位の仕組みは<a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPSの仕組み</a>で学べ、信号状態は<a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">GPS精度チェッカー</a>で確認できます。`
      }
    ],
    it: (l) => [
      {
        question: "Come posso trovare le mie coordinate GPS attuali?",
        answer: "Questo strumento interroga automaticamente l'hardware GNSS integrato nel dispositivo tramite la standard Geolocation API del browser al caricamento della pagina. Quando richiesto, tocca <strong>Consenti</strong> per concedere l'autorizzazione. Se la geolocalizzazione è stata bloccata in precedenza o non è riuscita, fai clic sul pulsante <strong>Trova le mie coordinate GPS</strong> per avviare un rilevamento manuale."
      },
      {
        question: "In quale formato sono espresse le coordinate GPS?",
        answer: `Per impostazione predefinita, le coordinate sono visualizzate in <strong>Gradi Decimali (DD)</strong> (es. <code>28.6139, 77.2090</code>), lo standard universale per la cartografia web moderna e i ricevitori GPS. Lo strumento fornisce anche i tradizionali <strong>Gradi Minuti Secondi (DMS)</strong>. Per convertire tra UTM, MGRS o Plus Codes, visita il nostro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertitore di Coordinate</a>.`
      },
      {
        question: "Quanto sono precise queste coordinate GPS?",
        answer: "All'aperto e con cielo sereno, i moderni smartphone dual-band raggiungono un raggio di precisione orizzontale di <strong>3-5 metri</strong> (10–16 piedi). Al chiuso, vicino ai grattacieli o sotto una fitta copertura boschiva, la riflessione del segnale (multipath) può ampliare questo margine a 10–50 metri. Il raggio di precisione esatto in tempo reale è mostrato nel riquadro dei risultati."
      },
      {
        question: "Qual è la differenza tra coordinate GPS e posizione basata su IP?",
        answer: `Le coordinate GPS sono calcolate direttamente dai segnali satellitari ad alta precisione ricevuti dall'hardware radio del dispositivo, garantendo un'accuratezza puntuale. Al contrario, la geolocalizzazione IP stima la posizione in base ai centri di instradamento del provider internet, con uno scarto che può raggiungere decine di chilometri. Leggi il nostro confronto tecnico completo in <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Posizione IP</a>.`
      },
      {
        question: "Come posso convertire le coordinate GPS in un indirizzo stradale?",
        answer: `Puoi tradurre le coordinate numeriche in via, numero civico e codice postale utilizzando il nostro <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificatore Inverso</a> oppure ispezionare la tua posizione fisica con lo strumento interattivo <a href="${getLocalizedPath('/tools/address-finder/', l)}">Trova Indirizzo</a>.`
      },
      {
        question: "Posso ottenere le coordinate GPS senza connessione internet?",
        answer: `Sì. Il ricevitore GNSS interno del dispositivo riceve trasmissioni radio unidirezionali direttamente dai satelliti in orbita senza bisogno di dati mobili o Wi-Fi. Tuttavia, una connessione internet accelera l'aggancio ai satelliti tramite Assisted GPS (A-GPS). Scopri come funziona la trilaterazione orbitale in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Come funziona il GPS</a> e monitora la qualità del segnale con il nostro <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Verifica Precisione GPS</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Как определить мои текущие координаты GPS?",
        answer: "При загрузке страницы этот инструмент автоматически запрашивает данные встроенного GNSS-модуля вашего устройства через стандартный браузерный API Geolocation. Когда появится запрос, нажмите <strong>Разрешить</strong>. Если доступ был ранее заблокирован или произошёл сбой, нажмите кнопку <strong>Найти мои координаты GPS</strong> для ручного повторного опроса."
      },
      {
        question: "В каком формате отображаются координаты GPS?",
        answer: `По умолчанию координаты выводятся в формате <strong>десятичных градусов (DD)</strong> (например, <code>28.6139, 77.2090</code>) — универсальном стандарте для современных веб-карт и GPS-приёмников. Также доступен традиционный формат <strong>градусы, минуты, секунды (DMS)</strong>. Для перевода в UTM, MGRS или Plus Codes откройте наш <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Конвертер координат</a>.`
      },
      {
        question: "Насколько точны эти координаты GPS?",
        answer: "Под открытым небом современные двухдиапазонные смартфоны обеспечивают горизонтальную точность <strong>от 3 до 5 метров</strong> (10–16 футов). В помещениях, рядом с высотными зданиями или под густой листвой отражение сигнала (многолучевость) может увеличить погрешность до 10–50 метров. Точный радиус погрешности в реальном времени отображается в блоке результатов."
      },
      {
        question: "В чём разница между координатами GPS и геолокацией по IP?",
        answer: `Координаты GPS рассчитываются напрямую по высокоточным сигналам спутников, принимаемым радиомодулем устройства, обеспечивая точное позиционирование. Геолокация по IP определяет примерное местоположение по узлам маршрутизации интернет-провайдера, что может давать ошибку в десятки километров. Подробное техническое сравнение доступно в статье <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS против геолокации по IP</a>.`
      },
      {
        question: "Как преобразовать координаты GPS в почтовый адрес?",
        answer: `Вы можете перевести числовые координаты в название улицы, номер дома и почтовый индекс с помощью нашего <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Обратного геокодера</a> или посмотреть точное положение на интерактивной карте в <a href="${getLocalizedPath('/tools/address-finder/', l)}">Поиске адреса</a>.`
      },
      {
        question: "Можно ли получить координаты GPS без подключения к интернету?",
        answer: `Да. Внутренний GNSS-приёмник устройства принимает односторонние радиосигналы напрямую со спутников на орбите без мобильных данных и Wi-Fi. Однако интернет ускоряет первичный захват спутников с помощью технологии Assisted GPS (A-GPS). Узнайте об орбитальной трилатерации в руководстве <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Как работает GPS</a> и проверьте качество сигнала в <a href="${getLocalizedPath('/tools/gps-accuracy/', l)}">Проверке точности GPS</a>.`
      }
    ]
  },

  'latitude-longitude': {
    en: (l) => [
      {
        question: "What is the difference between latitude and longitude?",
        answer: `<strong>Latitude</strong> lines (parallels) measure distance north or south of the Equator, ranging from 0° at the equator to 90° at the poles. <strong>Longitude</strong> lines (meridians) measure distance east or west from the Prime Meridian in Greenwich, England, ranging from 0° to 180°. Together, they form an angular coordinate system covering every millimeter of the globe. Learn more in our <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Latitude and Longitude Explained Guide</a>.`
      },
      {
        question: "In geographic coordinates, does latitude or longitude come first?",
        answer: "By international convention, <strong>latitude is always written first</strong>, followed by longitude: <code>(Latitude, Longitude)</code>. For example, the coordinates of the Statue of Liberty are <code>40.6892, -74.0445</code>. In mathematical and GIS coordinate systems, latitude corresponds to the Y-axis (vertical) and longitude to the X-axis (horizontal)."
      },
      {
        question: "What do positive and negative coordinate numbers mean?",
        answer: "Positive latitudes represent the Northern Hemisphere (North of the Equator), while negative latitudes represent the Southern Hemisphere. Positive longitudes represent the Eastern Hemisphere (East of the Prime Meridian), while negative longitudes represent the Western Hemisphere (West of the Prime Meridian). For example, Sydney, Australia has a negative latitude (<code>-33.8688</code>) and positive longitude (<code>151.2093</code>)."
      },
      {
        question: "How many decimal places are needed for meter-level accuracy?",
        answer: `Each decimal place increases spatial precision: 3 decimal places equals ~111 meters; 4 decimal places gives ~11 meters; <strong>5 decimal places resolves down to ~1.1 meters</strong>; and 6 decimal places resolves positions down to ~0.11 meters (11 centimeters). You can convert decimal degrees into Degrees Minutes Seconds using our <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Coordinate Converter</a> and compare notations in our <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">DD vs DMS Comparison</a>.`
      },
      {
        question: "How do I find the latitude and longitude for a street address?",
        answer: `You can use the search bar above to pinpoint any address on the map, or use our dedicated <a href="${getLocalizedPath('/tools/geocoding/', l)}">Forward Geocoder</a> to search buildings, monuments, and cities worldwide.`
      },
      {
        question: "How do I measure distance between two latitude/longitude points?",
        answer: `Use our interactive <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Distance Calculator</a> to compute the shortest great-circle spherical distance and compass bearing between any two pairs of coordinates.`
      }
    ],
    es: (l) => [
      {
        question: "¿Cuál es la diferencia entre latitud y longitud?",
        answer: `La <strong>latitud</strong> mide la distancia angular hacia el norte o sur del Ecuador (-90° a +90°). La <strong>longitud</strong> mide la distancia hacia el este u oeste del meridiano de Greenwich (-180° a +180°). Descubra todos los conceptos en nuestra <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guía Explicativa de Latitud y Longitud</a>.`
      },
      {
        question: "¿Qué número se escribe primero, la latitud o la longitud?",
        answer: "Por norma internacional, la <strong>latitud siempre se coloca primero</strong>, seguida de la longitud: <code>(Latitud, Longitud)</code>. En cálculo cartesiano, la latitud representa el eje Y y la longitud el eje X."
      },
      {
        question: "¿Qué indican los signos positivo (+) y negativo (-)?",
        answer: "Latitudes positivas están en el Hemisferio Norte y negativas en el Hemisferio Sur. Longitudes positivas se ubican al Este de Greenwich y negativas al Oeste. Por ejemplo, Madrid se ubica en latitud norte (+40.41) y longitud oeste (-3.70)."
      },
      {
        question: "¿Cuántos decimales se necesitan para una precisión de un metro?",
        answer: `Con 4 decimales se logra una resolución de ~11 metros, con <strong>5 decimales se alcanza ~1,1 metros</strong> y con 6 decimales ~11 centímetros. Puede transformar estos valores en nuestro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a> y revisar la <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">comparativa Grados Decimales vs DMS</a>.`
      },
      {
        question: "¿Cómo consultar coordenadas para una dirección de calle?",
        answer: `Introduzca el nombre del lugar en el buscador del mapa o use directamente el <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador Directo</a>.`
      },
      {
        question: "¿Cómo calcular la distancia entre dos puntos de coordenadas?",
        answer: `Utilice nuestra <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distancia</a> interactiva para calcular la distancia ortodrómica y el rumbo de navegación entre coordenadas.`
      }
    ],
    fr: (l) => [
      {
        question: "Quelle est la différence entre latitude et longitude ?",
        answer: `La <strong>latitude</strong> mesure la position angulaire nord-sud par rapport à l'Équateur (-90° à +90°). La <strong>longitude</strong> mesure la position est-ouest par rapport au méridien de Greenwich (-180° à +180°). Approfondissez le sujet avec notre <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guide Latitude et Longitude</a>.`
      },
      {
        question: "Lequel s'écrit en premier : latitude ou longitude ?",
        answer: "Selon la norme universelle, la <strong>latitude s'écrit toujours en premier</strong> : <code>(Latitude, Longitude)</code>. En géométrie cartographique, la latitude correspond à l'axe vertical Y et la longitude à l'axe horizontal X."
      },
      {
        question: "Que signifient les valeurs positives et négatives ?",
        answer: "Une latitude positive désigne l'hémisphère nord, négative le sud. Une longitude positive désigne l'est de Greenwich, négative l'ouest. Paris est ainsi à <code>+48.85°</code> N et <code>+2.35°</code> E."
      },
      {
        question: "Combien de décimales sont nécessaires pour une précision métrique ?",
        answer: `4 décimales donnent ~11 mètres, <strong>5 décimales donnent ~1,1 mètre</strong> et 6 décimales descendent à ~11 centimètres. Convertissez ces formats dans notre <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertisseur de Coordonnées</a> et lisez notre <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">comparatif Degrés Décimaux vs DMS</a>.`
      },
      {
        question: "Comment trouver les coordonnées d'une adresse précise ?",
        answer: `Utilisez la barre de recherche au-dessus de la carte ou notre outil dédié de <a href="${getLocalizedPath('/tools/geocoding/', l)}">Géocodage Direct</a>.`
      },
      {
        question: "Comment calculer la distance entre deux positions ?",
        answer: `Lancez notre <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculateur de Distance</a> pour obtenir la distance exacte du grand cercle et le cap compas.`
      }
    ],
    de: (l) => [
      {
        question: "Was ist der Unterschied zwischen Breiten- und Längengrad?",
        answer: `Der <strong>Breitengrad</strong> misst die Nord-Süd-Ausrichtung relativ zum Äquator (-90° bis +90°). Der <strong>Längengrad</strong> misst die Ost-West-Position ab dem Nullmeridian in Greenwich (-180° bis +180°). Lesen Sie dazu unseren <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Ratgeber zu Breiten- und Längengraden</a>.`
      },
      {
        question: "Wird die Breite oder die Länge zuerst genannt?",
        answer: "Gemäß internationalem Standard steht <strong>stets die Breite an erster Stelle</strong>: <code>(Breitengrad, Längengrad)</code>. Im kartesischen Koordinatensystem entspricht die Breite der Y-Achse und die Länge der X-Achse."
      },
      {
        question: "Was bedeuten positive und negative Vorzeichen?",
        answer: "Positive Breitenwerte liegen auf der Nordhalbkugel, negative auf der Südhalbkugel. Positive Längenwerte liegen östlich von Greenwich, negative westlich. Berlin liegt bei etwa <code>+52.52°</code> N und <code>+13.40°</code> E."
      },
      {
        question: "Wie viele Nachkommastellen braucht man für Meter-Genauigkeit?",
        answer: `4 Dezimalstellen entsprechen ca. 11 Metern, <strong>5 Stellen ca. 1,1 Metern</strong> und 6 Stellen lösen bis auf 11 Zentimeter auf. Für Formatumwandlungen nutzen Sie den <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Koordinaten-Konverter</a> und unseren Vergleich <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Dezimalgrad vs. GMS</a>.`
      },
      {
        question: "Wie ermittle ich Koordinaten für eine Straßenadresse?",
        answer: `Nutzen Sie das Suchfeld auf der Karte oder unseren spezialisierten <a href="${getLocalizedPath('/tools/geocoding/', l)}">Vorwärts-Geocoder</a>.`
      },
      {
        question: "Wie messe ich die Entfernung zwischen Koordinatenpunkten?",
        answer: `Verwenden Sie unseren interaktiven <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Entfernungsrechner</a> zur Bestimmung der kürzesten Großkreisdistanz.`
      }
    ],
    pt: (l) => [
      {
        question: "Qual é a diferença entre latitude e longitude?",
        answer: `A <strong>latitude</strong> mede a distância angular ao norte ou sul da Linha do Equador (-90° a +90°). A <strong>longitude</strong> mede a distância a leste ou oeste do Meridiano de Greenwich (-180° a +180°). Veja nosso <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guia de Latitude e Longitude</a>.`
      },
      {
        question: "Qual coordenada é escrita primeiro?",
        answer: "Por convenção universal, a <strong>latitude é sempre informada primeiro</strong>: <code>(Latitude, Longitude)</code>. Em termos matemáticos, a latitude corresponde ao eixo Y e a longitude ao eixo X."
      },
      {
        question: "O que significam os sinais de positivo (+) e negativo (-)?",
        answer: "Latitudes positivas ficam no Hemisfério Norte e negativas no Hemisfério Sul. Longitudes positivas ficam a leste de Greenwich e negativas a oeste. Brasília localiza-se em <code>-15.79°</code> de latitude e <code>-47.88°</code> de longitude."
      },
      {
        question: "Quantas casas decimais são necessárias para precisão de um metro?",
        answer: `4 casas decimais atingem ~11 metros, <strong>5 casas chegam a ~1,1 metro</strong> e 6 casas alcançam 11 centímetros. Converta notações no <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a> e veja o comparativo <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Graus Decimais vs DMS</a>.`
      },
      {
        question: "Como descobrir as coordenadas de um endereço escrito?",
        answer: `Pesquise no mapa acima ou utilize nosso <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador Direto</a>.`
      },
      {
        question: "Como medir a distância entre duas coordenadas?",
        answer: `Acesse a nossa <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distância</a> para computar a rota ortodrômica mais curta na superfície da Terra.`
      }
    ],
    hi: (l) => [
      {
        question: "अक्षांश (Latitude) और देशांतर (Longitude) में क्या अंतर है?",
        answer: `<strong>अक्षांश</strong> भूमध्य रेखा से उत्तर या दक्षिण की कोणीय दूरी (-90° से +90°) मापता है। <strong>देशांतर</strong> ग्रीनविच प्राइम मेरिडियन से पूर्व या पश्चिम की दूरी (-180° से +180°) मापता है। विस्तृत विवरण हमारे <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">अक्षांश और देशांतर गाइड</a> में पढ़ें।`
      },
      {
        question: "निर्देशांक लिखते समय पहले अक्षांश आता है या देशांतर?",
        answer: "वैश्विक मानक के अनुसार हमेशा <strong>अक्षांश पहले लिखा जाता है</strong> और देशांतर बाद में: <code>(अक्षांश, देशांतर)</code>। गणितीय ग्राफ़ में अक्षांश Y-अक्ष और देशांतर X-अक्ष के समान होता है।"
      },
      {
        question: "धनात्मक (+) और ऋणात्मक (-) संख्याओं का क्या अर्थ है?",
        answer: "धनात्मक अक्षांश उत्तरी गोलार्ध को और ऋणात्मक दक्षिणी गोलार्ध को दर्शाता है। धनात्मक देशांतर पूर्वी गोलार्ध और ऋणात्मक पश्चिमी गोलार्ध को दर्शाता है। जैसे नई दिल्ली <code>+28.61°</code> N और <code>+77.20°</code> E पर स्थित है।"
      },
      {
        question: "मीटर स्तर की सटीकता के लिए दशमलव के कितने अंकों की आवश्यकता होती है?",
        answer: `4 दशमलव स्थानों से ~11 मीटर, <strong>5 दशमलव स्थानों से ~1.1 मीटर</strong> और 6 स्थानों से ~11 सेंटीमीटर की सटीकता मिलती है। प्रारूप बदलने के लिए <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">निर्देशांक कनवर्टर</a> देखें।`
      },
      {
        question: "किसी सड़क पते के अक्षांश और देशांतर कैसे खोजें?",
        answer: `नक्शे में खोजें या हमारे समर्पित <a href="${getLocalizedPath('/tools/geocoding/', l)}">जियोकोडर</a> में कोई भी पता या स्मारक नाम लिखें।`
      },
      {
        question: "दो निर्देशांकों के बीच दूरी कैसे नापें?",
        answer: `पृथ्वी के घुमाव को ध्यान में रखकर सटीक दूरी मापने के लिए हमारे <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">दूरी कैलकुलेटर</a> का उपयोग करें।`
      }
    ],
    id: (l) => [
      {
        question: "Apa perbedaan antara garis lintang (latitude) dan bujur (longitude)?",
        answer: `<strong>Lintang (Latitude)</strong> mengukur jarak sudut ke arah utara atau selatan Khatulistiwa (-90° hingga +90°). <strong>Bujur (Longitude)</strong> mengukur jarak sudut ke arah timur atau barat Meridian Utama Greenwich (-180° hingga +180°). Pelajari selengkapnya di <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Panduan Penjelasan Lintang & Bujur</a>.`
      },
      {
        question: "Dalam penulisan koordinat, lintang atau bujur yang ditulis lebih dulu?",
        answer: "Berdasarkan konvensi geospasial internasional, <strong>garis lintang selalu ditulis pertama</strong>, diikuti garis bujur: <code>(Lintang, Bujur)</code>. Pada bidang kartesius, lintang merepresentasikan sumbu Y dan bujur merepresentasikan sumbu X."
      },
      {
        question: "Apa arti angka koordinat bernilai positif (+) dan negatif (-)?",
        answer: "Lintang positif berada di Belahan Bumi Utara dan negatif di Belahan Bumi Selatan. Bujur positif berada di Belahan Bumi Timur dan negatif di Barat. Jakarta berada di koordinat lintang negatif (<code>-6.2088</code>) dan bujur positif (<code>106.8456</code>)."
      },
      {
        question: "Berapa banyak angka desimal yang dibutuhkan untuk akurasi meter?",
        answer: `4 angka desimal memberikan presisi ~11 meter, <strong>5 angka desimal mencapai ~1,1 meter</strong>, dan 6 desimal mencapai ~11 sentimeter. Konversikan ke format derajat-menit-detik lewat <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Konverter Koordinat</a> dan baca <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">perbandingan Derajat Desimal vs DMS</a>.`
      },
      {
        question: "Bagaimana cara mencari koordinat dari alamat tertulis?",
        answer: `Ketik nama tempat pada kolom pencarian di peta atau gunakan <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder Langsung</a>.`
      },
      {
        question: "Bagaimana cara menghitung jarak antara dua koordinat?",
        answer: `Buka <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Kalkulator Jarak</a> interaktif untuk menghitung rute lingkaran besar terpendek.`
      }
    ],
    ja: (l) => [
      {
        question: "緯度と経度の違いは何ですか？",
        answer: `<strong>緯度</strong>の線（緯線）は赤道から北または南への距離を表し、赤道の0°から両極の90°までの範囲をとります。<strong>経度</strong>の線（経線）はイギリス・グリニッジの本初子午線から東または西への距離を表し、0°から180°までの範囲をとります。これらを組み合わせることで、地球上のあらゆる地点を角度座標で表すことができます。詳しくは<a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">緯度と経度の解説ガイド</a>をご覧ください。`
      },
      {
        question: "地理座標では緯度と経度のどちらを先に書きますか？",
        answer: "国際的な慣例により、<strong>常に緯度を先に書き</strong>、その後に経度を書きます：<code>(緯度, 経度)</code>。たとえば自由の女神の座標は<code>40.6892, -74.0445</code>です。数学やGISの座標系では、緯度がY軸（縦軸）、経度がX軸（横軸）に対応します。"
      },
      {
        question: "正の座標値と負の座標値は何を意味しますか？",
        answer: "正の緯度は北半球（赤道の北）、負の緯度は南半球を表します。正の経度は東半球（本初子午線の東）、負の経度は西半球（本初子午線の西）を表します。たとえばオーストラリアのシドニーは負の緯度（<code>-33.8688</code>）と正の経度（<code>151.2093</code>）を持ちます。"
      },
      {
        question: "メートル単位の精度を得るには小数点以下何桁必要ですか？",
        answer: `小数点以下の桁数が増えるほど空間精度が高まります：3桁で約111メートル、4桁で約11メートル、<strong>5桁で約1.1メートル</strong>、6桁で約0.11メートル（11センチメートル）まで特定できます。<a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">座標コンバーター</a>で十進度をDMSへ変換したり、<a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">DDとDMSの比較</a>で表記法を確認したりできます。`
      },
      {
        question: "住所から緯度と経度を調べるにはどうすればよいですか？",
        answer: `上部の検索バーで地図上の任意の住所を特定するか、専用の<a href="${getLocalizedPath('/tools/geocoding/', l)}">フォワードジオコーダー</a>を使って世界中の建物・ランドマーク・都市を検索してください。`
      },
      {
        question: "2つの緯度・経度地点間の距離を測るにはどうすればよいですか？",
        answer: `インタラクティブな<a href="${getLocalizedPath('/tools/distance-calculator/', l)}">距離計算ツール</a>を使用して、任意の2点の座標間の最短大圏距離と方位角を計算できます。`
      }
    ],
    it: (l) => [
      {
        question: "Qual è la differenza tra latitudine e longitudine?",
        answer: `Le linee di <strong>latitudine</strong> (paralleli) misurano la distanza a nord o a sud dell'Equatore, da 0° all'equatore fino a 90° ai poli. Le linee di <strong>longitudine</strong> (meridiani) misurano la distanza a est o a ovest dal Meridiano Fondamentale di Greenwich, in Inghilterra, da 0° a 180°. Insieme formano un sistema di coordinate angolari che copre ogni millimetro del globo. Scopri di più nella nostra <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guida a Latitudine e Longitudine</a>.`
      },
      {
        question: "Nelle coordinate geografiche si scrive prima la latitudine o la longitudine?",
        answer: "Per convenzione internazionale, <strong>la latitudine si scrive sempre per prima</strong>, seguita dalla longitudine: <code>(Latitudine, Longitudine)</code>. Ad esempio, le coordinate della Statua della Libertà sono <code>40.6892, -74.0445</code>. Nei sistemi matematici e GIS, la latitudine corrisponde all'asse Y (verticale) e la longitudine all'asse X (orizzontale)."
      },
      {
        question: "Cosa significano i numeri positivi e negativi nelle coordinate?",
        answer: "Le latitudini positive indicano l'emisfero settentrionale (a nord dell'Equatore), mentre quelle negative indicano l'emisfero meridionale. Le longitudini positive rappresentano l'emisfero orientale (a est del Meridiano Fondamentale), mentre quelle negative rappresentano l'emisfero occidentale (a ovest). Ad esempio, Sydney, in Australia, ha latitudine negativa (<code>-33.8688</code>) e longitudine positiva (<code>151.2093</code>)."
      },
      {
        question: "Quante cifre decimali servono per una precisione al metro?",
        answer: `Ogni cifra decimale aumenta la precisione spaziale: 3 cifre decimali equivalgono a ~111 metri; 4 cifre decimali offrono ~11 metri; <strong>5 cifre decimali arrivano a ~1,1 metri</strong>; 6 cifre decimali risolvono la posizione fino a ~0,11 metri (11 centimetri). Puoi convertire i gradi decimali in Gradi Minuti Secondi con il nostro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertitore di Coordinate</a> e confrontare le notazioni in <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">DD vs DMS</a>.`
      },
      {
        question: "Come posso trovare latitudine e longitudine di un indirizzo stradale?",
        answer: `Puoi usare la barra di ricerca in alto per individuare qualsiasi indirizzo sulla mappa oppure utilizzare il nostro <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificatore Diretto</a> dedicato per cercare edifici, monumenti e città in tutto il mondo.`
      },
      {
        question: "Come posso misurare la distanza tra due punti di latitudine e longitudine?",
        answer: `Usa il nostro <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calcolatore di Distanza</a> interattivo per calcolare la distanza sferica ortodromica più breve e il rilevamento bussola tra due coppie di coordinate.`
      }
    ],
    ru: (l) => [
      {
        question: "В чём разница между широтой и долготой?",
        answer: `Линии <strong>широты</strong> (параллели) измеряют расстояние к северу или югу от экватора в диапазоне от 0° на экваторе до 90° на полюсах. Линии <strong>долготы</strong> (меридианы) измеряют расстояние к востоку или западу от Гринвичского нулевого меридиана в диапазоне от 0° до 180°. Вместе они образуют угловую систему координат, охватывающую каждую точку земного шара. Подробнее читайте в <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Руководстве по широте и долготе</a>.`
      },
      {
        question: "Что указывается первым в географических координатах: широта или долгота?",
        answer: "По международной договорённости <strong>широта всегда указывается первой</strong>, а затем долгота: <code>(Широта, Долгота)</code>. Например, координаты Статуи Свободы — <code>40.6892, -74.0445</code>. В математических и GIS-системах координат широта соответствует оси Y (вертикальной), а долгота — оси X (горизонтальной)."
      },
      {
        question: "Что означают положительные и отрицательные значения координат?",
        answer: "Положительная широта соответствует Северному полушарию (к северу от экватора), отрицательная — Южному. Положительная долгота обозначает Восточное полушарие (к востоку от нулевого меридиана), отрицательная — Западное. Например, у Сиднея (Австралия) отрицательная широта (<code>-33.8688</code>) и положительная долгота (<code>151.2093</code>)."
      },
      {
        question: "Сколько знаков после запятой нужно для точности до метра?",
        answer: `Каждый десятичный знак повышает пространственную точность: 3 знака дают ~111 метров; 4 знака — ~11 метров; <strong>5 знаков обеспечивают точность ~1,1 метра</strong>; а 6 знаков определяют положение с точностью ~0,11 метра (11 сантиметров). Перевести десятичные градусы в DMS можно с помощью <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Конвертера координат</a>, а сравнить форматы — в статье <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">DD против DMS</a>.`
      },
      {
        question: "Как найти широту и долготу для почтового адреса?",
        answer: `Воспользуйтесь строкой поиска выше, чтобы отметить любой адрес на карте, или откройте наш <a href="${getLocalizedPath('/tools/geocoding/', l)}">Прямой геокодер</a> для поиска зданий, памятников и городов по всему миру.`
      },
      {
        question: "Как измерить расстояние между двумя точками по широте и долготе?",
        answer: `Используйте наш интерактивный <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Калькулятор расстояний</a>, чтобы вычислить кратчайшее ортодромическое расстояние по сфере и азимут между любыми двумя парами координат.`
      }
    ]
  },

  'address-finder': {
    en: (l) => [
      {
        question: "How does the Address Finder locate my street address from GPS?",
        answer: `The tool captures your device's latitude and longitude via the browser Geolocation API and queries the OpenStreetMap Nominatim spatial database. Nominatim applies <strong>reverse geocoding</strong> algorithms to match your coordinates against building polygons, property boundaries, and interpolated road centerlines.`
      },
      {
        question: "Why does the detected house number sometimes differ from my actual building?",
        answer: "Consumer GPS signals typically carry a 3 to 8 meter error radius. Additionally, mapping databases use road centerline address interpolation, estimating door numbers between known cross-streets. If the address appears one building off, click directly on your building footprint on the map to snap to the exact property."
      },
      {
        question: "Can I find the address of a location without sharing my live GPS?",
        answer: `Yes! You do not need to share your location. Simply type any known latitude and longitude into the coordinate box, or click anywhere on the interactive map. For looking up coordinates from written names, use our <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder</a>.`
      },
      {
        question: "What is the difference between Address Finder and Reverse Geocoding?",
        answer: `Address Finder provides an interactive visual map with point-and-click address resolution, while the <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Reverse Geocoder</a> offers a fast numeric interface for typing coordinates directly. Learn how both algorithms work in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "Is my address or location history stored on your servers?",
        answer: `No. All geolocation requests are processed client-side in your browser. Coordinates are transmitted securely over encrypted HTTPS directly to open geocoding servers without storing your IP or location. Read our transparent <a href="${getLocalizedPath('/privacy/', l)}">Privacy Policy</a>.`
      },
      {
        question: "How can I share my discovered street address with others?",
        answer: `Click the <strong>Copy Address</strong> button, generate a scannable map pin with our <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">Location QR Code Generator</a>, or send an interactive map link via our <a href="${getLocalizedPath('/share-location/', l)}">Share Location Tool</a>.`
      }
    ],
    es: (l) => [
      {
        question: "¿Cómo determina el Buscador de Dirección mi calle y número?",
        answer: `Obtiene la latitud y longitud de su terminal mediante la API del navegador y consulta el índice espacial de OpenStreetMap Nominatim. Aplica algoritmos de <strong>geocodificación inversa</strong> para cruzar coordenadas con polígonos catastrales y viales.`
      },
      {
        question: "¿Por qué el número detectado a veces difiere de mi portal físico?",
        answer: "El GPS estándar tiene una tolerancia de 3 a 8 metros. Además, los mapas emplean interpolación lineal de numeración entre esquinas. Si el número no es exacto, haga clic directamente sobre el tejado de su edificio en el mapa."
      },
      {
        question: "¿Puedo consultar una dirección sin activar los permisos de ubicación?",
        answer: `Sí. Puede escribir cualquier coordenada en la casilla o hacer clic en cualquier lugar del mapa. Si desea el proceso inverso (obtener coordenadas a partir de una dirección), use el <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador</a>.`
      },
      {
        question: "¿Qué diferencia existe con el Geocodificador Inverso?",
        answer: `El Buscador de Dirección añade un mapa interactivo para seleccionar puntos visualmente, mientras que el <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificador Inverso</a> permite introducir coordenadas numéricas de forma directa. Revise nuestra comparativa <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificación vs Inversa</a>.`
      },
      {
        question: "¿Se guardan mis direcciones o historial en sus servidores?",
        answer: `No. El cálculo se ejecuta directamente en su navegador y no almacenamos registros de su ubicación ni dirección física. Consulte nuestra <a href="${getLocalizedPath('/privacy/', l)}">Política de Privacidad</a>.`
      },
      {
        question: "¿Cómo puedo compartir la dirección encontrada?",
        answer: `Copie el texto con un clic, cree un pin móvil con el <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">Código QR de Ubicación</a> o comparta un enlace en <a href="${getLocalizedPath('/share-location/', l)}">Compartir Ubicación</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Comment le localisateur d'adresse retrouve-t-il mon adresse exacte ?",
        answer: `L'outil récupère la latitude et la longitude de votre terminal via l'API Geolocation puis interroge la base de données Nominatim d'OpenStreetMap. L'algorithme de <strong>géocodage inverse</strong> associe vos coordonnées aux emprises de bâtiments et aux axes de voirie.`
      },
      {
        question: "Pourquoi le numéro de voie est-il parfois légèrement décalé ?",
        answer: "La précision GPS des smartphones est généralement de 3 à 8 mètres. De plus, les plans cadastraux calculent souvent les numéros par interpolation linéaire le long de la rue. Cliquez simplement sur votre bâtiment sur la carte pour affiner."
      },
      {
        question: "Puis-je rechercher une adresse sans activer mon GPS ?",
        answer: `Absolument. Saisissez manuellement des coordonnées dans le champ prévu ou cliquez n'importe où sur la carte. Pour faire l'inverse (chercher un lieu par son nom), utilisez le <a href="${getLocalizedPath('/tools/geocoding/', l)}">Géocodeur Direct</a>.`
      },
      {
        question: "Quelle est la différence avec l'outil de géocodage inverse ?",
        answer: `Le localisateur d'adresse offre une carte dynamique Leaflet interactive, alors que le <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Géocodage Inverse</a> est une interface textuelle rapide. Comparez les deux dans <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Géocodage Direct vs Inverse</a>.`
      },
      {
        question: "Mes adresses et coordonnées sont-elles enregistrées ?",
        answer: `Non. Aucune information de localisation n'est collectée ni stockée sur nos serveurs. Consultez notre <a href="${getLocalizedPath('/privacy/', l)}">Politique de Confidentialité</a>.`
      },
      {
        question: "Comment partager cette adresse facilement ?",
        answer: `Copiez l'adresse d'un clic, générez un code scannable avec notre <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">QR Code de Localisation</a> ou partagez un repère via <a href="${getLocalizedPath('/share-location/', l)}">Partager Ma Position</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Wie ermittelt der Adressen-Finder meine Anschrift per GPS?",
        answer: `Das System erfasst Breite und Länge über Ihren Browser und gleicht diese mit der OpenStreetMap-Nominatim-Datenbank ab. Mithilfe von <strong>Reverse Geocoding</strong> werden die Geokoordinaten Straßenzügen und Katasterflächen zugeordnet.`
      },
      {
        question: "Warum weicht die Hausnummer manchmal minimal ab?",
        answer: "Handy-GPS-Sensoren weisen typischerweise 3 bis 8 Meter Toleranz auf. Zudem nutzen Adressdatenbanken oft Straßenachsen-Interpolation zwischen Kreuzungen. Klicken Sie direkt auf das gewünschte Gebäude auf der Karte für exakten Abgleich."
      },
      {
        question: "Kann ich Adressen auch ohne GPS-Freigabe ermitteln?",
        answer: `Ja. Sie können beliebige Koordinaten manuell eingeben oder direkt auf die Karte klicken. Zur reinen Textsuche nutzen Sie unseren <a href="${getLocalizedPath('/tools/geocoding/', l)}">Vorwärts-Geocoder</a>.`
      },
      {
        question: "Was ist der Unterschied zum Reverse Geocoder?",
        answer: `Der Adressen-Finder bietet eine visuelle interaktive Karte, während der <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Rückwärts-Geocoder</a> für reine Texteingabe ausgelegt ist. Lesen Sie <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geokodierung vs. Rückwärts-Geokodierung</a>.`
      },
      {
        question: "Werden meine Standortdaten oder Adressen gespeichert?",
        answer: `Nein. Alle Vorgänge laufen clientseitig im Browser ab, ohne jegliche Speicherung auf Webservern. Details in unserer <a href="${getLocalizedPath('/privacy/', l)}">Datenschutzerklärung</a>.`
      },
      {
        question: "Wie kann ich die ermittelte Adresse weitergeben?",
        answer: `Kopieren Sie den Text per Klick, erstellen Sie einen Wegpunkt-Code mit dem <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">Standort-QR-Code</a> oder teilen Sie einen Link mit <a href="${getLocalizedPath('/share-location/', l)}">Standort Teilen</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "Como o Localizador de Endereço descobre a rua e o número?",
        answer: `A ferramenta lê a latitude e longitude do seu dispositivo via API do navegador e consulta a base OpenStreetMap Nominatim por <strong>geocodificação reversa</strong>, mapeando o ponto para vias e polígonos prediais.`
      },
      {
        question: "Por que o número predial às vezes apresenta pequena variação?",
        answer: "O GPS civil possui margem de erro de 3 a 8 metros. Além disso, bases de dados usam interpolação métrica ao longo da via. Clique diretamente no telhado do seu prédio no mapa para ajustar."
      },
      {
        question: "Posso encontrar um endereço sem ativar a localização do celular?",
        answer: `Sim. Digite quaisquer coordenadas ou clique em qualquer ponto do mapa. Para converter nomes de lugares em coordenadas, use o <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador</a>.`
      },
      {
        question: "Qual a diferença para o Geocodificador Reverso?",
        answer: `O localizador possui mapa visual para clicar, enquanto o <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificador Reverso</a> é voltado para digitação rápida de coordenadas. Compare em <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificação Direta vs Reversa</a>.`
      },
      {
        question: "O meu endereço fica registrado nos seus servidores?",
        answer: `Não. Todo o processamento é feito no cliente via HTTPS e não guardamos logs de endereços. Veja nossa <a href="${getLocalizedPath('/privacy/', l)}">Política de Privacidade</a>.`
      },
      {
        question: "Como compartilhar o endereço encontrado?",
        answer: `Copie o endereço com um botão, gere um pin com o <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">QR Code de Localização</a> ou envie o link em <a href="${getLocalizedPath('/share-location/', l)}">Compartilhar Localização</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "पता खोजक GPS से मेरा सड़क का पता कैसे पहचानता है?",
        answer: `यह टूल आपके डिवाइस के अक्षांश और देशांतर को OpenStreetMap की वैश्विक निर्देशिका से मिलाता है। <strong>रिवर्स जियोकोडिंग</strong> तकनीक के ज़रिए यह निकटतम सड़क, भवन और पिन कोड की पहचान करता है।`
      },
      {
        question: "दर्ज मकान नंबर कभी-कभी थोड़ा अलग क्यों दिखता है?",
        answer: "स्मार्टफ़ोन GPS में 3 से 8 मीटर तक की सामान्य त्रुटि हो सकती है। इसके अलावा मानचित्र डेटाबेस दो मोड़ों के बीच पते का अनुमान लगाते हैं। सटीक पते के लिए नक्शे पर अपनी इमारत पर सीधे क्लिक करें।"
      },
      {
        question: "क्या बिना लोकेशन अनुमति दिए किसी जगह का पता जाना जा सकता है?",
        answer: `हाँ। आप बॉक्स में कोई भी अक्षांश और देशांतर लिख सकते हैं या सीधे नक्शे पर क्लिक कर सकते हैं। पते से निर्देशांक खोजने के लिए हमारे <a href="${getLocalizedPath('/tools/geocoding/', l)}">जियोकोडर</a> का उपयोग करें।`
      },
      {
        question: "पता खोजक और रिवर्स जियोकोडर में क्या अंतर है?",
        answer: `पता खोजक में इंटरैक्टिव नक्शा मिलता है, जबकि <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">रिवर्स जियोकोडर</a> सीधे संख्यात्मक निर्देशांक दर्ज करने के लिए है। तुलनात्मक जानकारी <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">जियोकोडिंग बनाम रिवर्स जियोकोडिंग</a> में पढ़ें।`
      },
      {
        question: "क्या मेरा पता या लोकेशन सर्वर पर सुरक्षित रखी जाती है?",
        answer: `नहीं। हम कोई भी लोकेशन डेटा सर्वर पर स्टोर नहीं करते। पूरी प्रक्रिया आपके ब्राउज़र में सीधे होती है। विवरण के लिए हमारी <a href="${getLocalizedPath('/privacy/', l)}">गोपनीयता नीति</a> पढ़ें।`
      },
      {
        question: "मिले हुए पते को दूसरों के साथ कैसे साझा करें?",
        answer: `पते को कॉपी करें, <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">लोकेशन QR कोड</a> से स्कैन कोड बनाएं या <a href="${getLocalizedPath('/share-location/', l)}">लोकेशन साझा करें</a> टूल से लिंक भेजें।`
      }
    ],
    id: (l) => [
      {
        question: "Bagaimana Pencari Alamat mengetahui alamat jalan dari GPS?",
        answer: `Alat ini mengambil koordinat lintang dan bujur perangkat Anda dan mengirim kueri ke indeks OpenStreetMap Nominatim. Melalui <strong>reverse geocoding</strong>, koordinat dicocokkan dengan data poligon gedung dan garis jalan.`
      },
      {
        question: "Mengapa nomor rumah terkadang sedikit berbeda dari nomor fisik?",
        answer: "Sinyal GPS ponsel memiliki toleransi wajar 3 hingga 8 meter. Peta digital juga menggunakan interpolasi penomoran jalan. Jika nomor bergeser, klik langsung pada gedung Anda di peta untuk hasil tepat."
      },
      {
        question: "Bisakah mencari alamat tanpa mengaktifkan izin GPS?",
        answer: `Tentu saja. Anda dapat mengetik koordinat apa saja atau mengeklik lokasi mana pun di peta. Untuk mencari koordinat dari teks alamat, buka <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder Langsung</a>.`
      },
      {
        question: "Apa bedanya Pencari Alamat dengan Reverse Geocoder?",
        answer: `Pencari Alamat dilengkapi peta interaktif, sedangkan <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Reverse Geocoder</a> ditujukan untuk kueri koordinat teks secara cepat. Pelajari selengkapnya di <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "Apakah riwayat alamat saya disimpan di server?",
        answer: `Tidak. Permintaan diproses langsung di peramban Anda dan tidak pernah disimpan di basis data server kami. Baca <a href="${getLocalizedPath('/privacy/', l)}">Kebijakan Privasi</a> kami.`
      },
      {
        question: "Bagaimana cara membagikan alamat yang ditemukan?",
        answer: `Salin alamat dengan satu klik, buat kode pin dengan <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">QR Code Lokasi</a>, atau kirim tautan peta via <a href="${getLocalizedPath('/share-location/', l)}">Bagi Lokasi</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "住所ファインダーはGPSからどのように住所を特定しますか？",
        answer: `このツールはブラウザのGeolocation API経由で端末の緯度・経度を取得し、OpenStreetMapのNominatim空間データベースに問い合わせます。Nominatimは<strong>リバースジオコーディング</strong>のアルゴリズムを用いて、座標を建物のポリゴン、敷地の境界、補間された道路中心線と照合します。`
      },
      {
        question: "検出された番地が実際の建物と異なることがあるのはなぜですか？",
        answer: "一般向けGPS信号には通常3〜8メートルの誤差半径があります。さらに、地図データベースは道路中心線に沿った番地補間を使い、交差する通り同士の間で戸番号を推定します。表示された住所が隣の建物になっている場合は、地図上の実際の建物枠を直接クリックして正確な位置に合わせてください。"
      },
      {
        question: "現在のGPSを共有せずに住所を検索できますか？",
        answer: `はい。位置情報を共有する必要はありません。座標ボックスに任意の緯度・経度を入力するか、インタラクティブな地図上の任意の場所をクリックするだけで検索できます。住所や地名から座標を調べる場合は、<a href="${getLocalizedPath('/tools/geocoding/', l)}">ジオコーダー</a>をご利用ください。`
      },
      {
        question: "住所ファインダーとリバースジオコーディングの違いは何ですか？",
        answer: `住所ファインダーはクリック操作で住所を調べられるインタラクティブな視覚マップを提供するのに対し、<a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">リバースジオコーダー</a>は座標を直接入力するための高速な数値インターフェースを提供します。両者の仕組みの違いは<a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">ジオコーディングとリバースジオコーディングの比較</a>で解説しています。`
      },
      {
        question: "自分の住所や位置情報の履歴はサーバーに保存されますか？",
        answer: `いいえ。位置情報のリクエストはすべてお使いのブラウザ内（クライアント側）で処理されます。座標は暗号化されたHTTPS経由で公開ジオコーディングサーバーへ直接送信され、IPアドレスや位置情報は保存されません。詳しくは<a href="${getLocalizedPath('/privacy/', l)}">プライバシーポリシー</a>をご覧ください。`
      },
      {
        question: "見つけた住所を他の人と共有するにはどうすればよいですか？",
        answer: `<strong>住所をコピー</strong>ボタンをクリックするか、<a href="${getLocalizedPath('/tools/location-qr-code/', l)}">位置情報QRコードジェネレーター</a>で読み取り可能な地図ピンを作成するか、<a href="${getLocalizedPath('/share-location/', l)}">位置情報共有ツール</a>でインタラクティブな地図リンクを送信できます。`
      }
    ],
    it: (l) => [
      {
        question: "Come fa Trova Indirizzo a ricavare il mio indirizzo stradale dal GPS?",
        answer: `Lo strumento acquisisce la latitudine e la longitudine del dispositivo tramite la Geolocation API del browser e interroga il database spaziale OpenStreetMap Nominatim. Nominatim applica algoritmi di <strong>geocodifica inversa</strong> per abbinare le coordinate ai poligoni degli edifici, ai confini catastali e alle assi stradali interpolate.`
      },
      {
        question: "Perché il numero civico rilevato a volte differisce dal mio edificio reale?",
        answer: "I segnali GPS di uso comune presentano in genere un raggio di errore di 3–8 metri. Inoltre, i database cartografici utilizzano l'interpolazione dei numeri civici lungo l'asse stradale, stimando il civico tra gli incroci noti. Se l'indirizzo risulta spostato di un edificio, fai clic direttamente sulla sagoma del tuo edificio sulla mappa per agganciare la posizione esatta."
      },
      {
        question: "Posso trovare l'indirizzo di un luogo senza condividere il mio GPS in tempo reale?",
        answer: `Sì! Non è necessario condividere la tua posizione. Digita semplicemente una latitudine e longitudine note nel riquadro delle coordinate oppure fai clic in un punto qualsiasi della mappa interattiva. Per cercare le coordinate partendo da nomi o indirizzi scritti, usa il nostro <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificatore</a>.`
      },
      {
        question: "Qual è la differenza tra Trova Indirizzo e Geocodifica Inversa?",
        answer: `Trova Indirizzo offre una mappa visiva interattiva per individuare l'indirizzo con un clic, mentre il <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Geocodificatore Inverso</a> fornisce un'interfaccia numerica rapida per inserire direttamente le coordinate. Scopri come funzionano entrambi gli algoritmi in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodifica vs Geocodifica Inversa</a>.`
      },
      {
        question: "Il mio indirizzo o la cronologia delle posizioni vengono salvati sui vostri server?",
        answer: `No. Tutte le richieste di geolocalizzazione vengono elaborate lato client nel tuo browser. Le coordinate vengono trasmesse in modo sicuro tramite HTTPS crittografato direttamente ai server pubblici di geocodifica senza memorizzare il tuo IP o la tua posizione. Consulta la nostra <a href="${getLocalizedPath('/privacy/', l)}">Informativa sulla Privacy</a>.`
      },
      {
        question: "Come posso condividere con altri l'indirizzo stradale trovato?",
        answer: `Fai clic sul pulsante <strong>Copia Indirizzo</strong>, genera un pin scansionabile con il nostro <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">Generatore QR Code Posizione</a> oppure invia un link interattivo alla mappa tramite il nostro strumento <a href="${getLocalizedPath('/share-location/', l)}">Condividi Posizione</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Как «Поиск адреса» определяет мой почтовый адрес по GPS?",
        answer: `Инструмент получает широту и долготу вашего устройства через браузерный API Geolocation и отправляет запрос в пространственную базу данных OpenStreetMap Nominatim. Nominatim применяет алгоритмы <strong>обратного геокодирования</strong>, сопоставляя координаты с контурами зданий, границами участков и интерполированными осевыми линиями дорог.`
      },
      {
        question: "Почему обнаруженный номер дома иногда отличается от моего реального здания?",
        answer: "Бытовые GPS-приёмники обычно имеют погрешность от 3 до 8 метров. Кроме того, картографические базы используют интерполяцию номеров домов вдоль линии улицы между известными перекрёстками. Если адрес указан сдвигом на одно здание, просто нажмите прямо на контур вашего дома на карте для точной привязки."
      },
      {
        question: "Можно ли найти адрес места, не передавая свои текущие координаты GPS?",
        answer: `Да! Делиться своим местоположением необязательно. Просто введите любую известную широту и долготу в поле координат или нажмите на любую точку интерактивной карты. Чтобы найти координаты по названию или адресу, используйте наш <a href="${getLocalizedPath('/tools/geocoding/', l)}">Геокодер</a>.`
      },
      {
        question: "В чём разница между «Поиском адреса» и «Обратным геокодированием»?",
        answer: `«Поиск адреса» предоставляет интерактивную карту для выбора точки кликом, тогда как <a href="${getLocalizedPath('/tools/reverse-geocoding/', l)}">Обратный геокодер</a> предлагает быстрый числовой интерфейс для прямого ввода координат. Узнайте, как работают оба алгоритма, в статье <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Геокодирование против обратного геокодирования</a>.`
      },
      {
        question: "Сохраняются ли мой адрес или история местоположений на ваших серверах?",
        answer: `Нет. Все запросы геолокации обрабатываются на стороне клиента в вашем браузере. Координаты передаются по защищённому протоколу HTTPS напрямую на открытые серверы геокодирования без сохранения вашего IP-адреса или местоположения. Ознакомьтесь с нашей <a href="${getLocalizedPath('/privacy/', l)}">Политикой конфиденциальности</a>.`
      },
      {
        question: "Как поделиться найденным адресом с другими?",
        answer: `Нажмите кнопку <strong>Копировать адрес</strong>, создайте сканируемую метку карты в <a href="${getLocalizedPath('/tools/location-qr-code/', l)}">Генераторе QR-кода местоположения</a> или отправьте ссылку на интерактивную карту через <a href="${getLocalizedPath('/share-location/', l)}">Поделиться местоположением</a>.`
      }
    ]
  },

  'reverse-geocoding': {
    en: (l) => [
      {
        question: "What is reverse geocoding and how does it work?",
        answer: `<strong>Reverse geocoding</strong> is the computational process of converting geographic coordinates (latitude and longitude) into a human-readable postal address. A reverse geocoding engine queries spatial indices of administrative polygons, building footprints, and street networks to identify the closest match. Read our comprehensive analysis in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "What coordinate format does this tool accept?",
        answer: `The tool expects standard <strong>Decimal Degrees (DD)</strong> under the WGS 84 datum (e.g. <code>48.8584, 2.2945</code>). If your coordinates are in Degrees Minutes Seconds or UTM, use our <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Coordinate Converter</a> to reformat them before reverse geocoding.`
      },
      {
        question: "What happens if coordinates fall in oceans, lakes, or unmapped wilderness?",
        answer: "When coordinates fall into bodies of water, offshore regions, or unpopulated wilderness where no roads exist, the engine returns the closest administrative entity—such as the territorial sea boundary, coastal bay, island name, or municipality—or an 'unmapped area' status."
      },
      {
        question: "How does reverse geocoding differ from forward geocoding?",
        answer: `Forward geocoding converts text addresses into coordinates, whereas reverse geocoding converts coordinates into text addresses. Use our <a href="${getLocalizedPath('/tools/geocoding/', l)}">Forward Geocoder</a> if you already have an address and need coordinates.`
      },
      {
        question: "How accurate is coordinate-to-address resolution?",
        answer: "Resolution depends on local open-data cadastral records. In major metropolitan areas, accuracy routinely pinpoints rooftop and entrance house numbers. In rural areas, the nearest road segment or village centroid is returned."
      },
      {
        question: "Can I check my current physical address using this tool?",
        answer: `Yes, click <strong>Use My Location</strong> to query your device's live coordinates, or explore our dedicated <a href="${getLocalizedPath('/address/', l)}">What Is My Current Address?</a> diagnostic page.`
      }
    ],
    es: (l) => [
      {
        question: "¿Qué es la geocodificación inversa y cómo funciona?",
        answer: `La <strong>geocodificación inversa</strong> es el proceso informático que transforma coordenadas de latitud y longitud en una dirección postal con calle, ciudad y código postal. Consulte los detalles técnicos en <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificación vs Inversa</a>.`
      },
      {
        question: "¿Qué formato de coordenadas se debe introducir?",
        answer: `Se introducen en <strong>Grados Decimales (DD)</strong> (ej. <code>48.8584, 2.2945</code>). Si tiene coordenadas en formato sexagesimal DMS o UTM, transfórmelas previamente con nuestro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a>.`
      },
      {
        question: "¿Qué ocurre si las coordenadas se sitúan en el mar o zonas remotas?",
        answer: "Si las coordenadas caen en aguas abiertas o selvas sin calles, el sistema devuelve la demarcación administrativa más próxima (país, región o bahía) o indica zona no urbanizada."
      },
      {
        question: "¿Cuál es la diferencia con la geocodificación directa?",
        answer: `La directa pasa de texto a coordenadas numéricas, mientras que la inversa pasa de números a texto de dirección. Si necesita coordenadas desde un nombre, use el <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador Directo</a>.`
      },
      {
        question: "¿Qué nivel de exactitud se consigue en el número de calle?",
        answer: "En urbes consolidadas la precisión llega al portal o edificio. En zonas agrícolas o rurales abiertas se devuelve el tramo de carretera o cabecera municipal más cercana."
      },
      {
        question: "¿Puedo averiguar la dirección física de mi propio móvil?",
        answer: `Sí, pulse <strong>Usar Mi Ubicación</strong> o visite nuestra página especializada <a href="${getLocalizedPath('/address/', l)}">Mi Dirección Actual</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Qu'est-ce que le géocodage inverse et comment fonctionne-t-il ?",
        answer: `Le <strong>géocodage inverse</strong> transforme des coordonnées géographiques chiffrées (latitude et longitude) en une adresse postale lisible par l'homme. Consultez notre comparatif technique <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Géocodage Direct vs Inverse</a>.`
      },
      {
        question: "Quel format de coordonnées est accepté par l'outil ?",
        answer: `L'outil attend des <strong>Degrés Décimaux (DD)</strong> (ex. <code>48.8584, 2.2945</code>). Si vous possédez des valeurs en DMS ou UTM, convertissez-les d'abord via le <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertisseur de Coordonnées</a>.`
      },
      {
        question: "Que se passe-t-il si les coordonnées pointent dans l'océan ?",
        answer: "En zone maritime ou dans un désert non répertorié par les services postaux, le moteur renvoie la circonscription administrative la plus proche (territoire maritime, commune côtière)."
      },
      {
        question: "En quoi diffère-t-il du géocodage direct ?",
        answer: `Le géocodage direct trouve les coordonnées d'une adresse textuelle, alors que l'inverse trouve l'adresse depuis les coordonnées. Pour l'opération directe, testez notre <a href="${getLocalizedPath('/tools/geocoding/', l)}">Géocodeur Direct</a>.`
      },
      {
        question: "Quelle est la précision au numéro de rue ?",
        answer: "Dans les agglomérations pourvues d'un cadastre numérique complet, la précision est au bâtiment près. En milieu rural, le centroïde du hameau ou la route principale est retenu."
      },
      {
        question: "Puis-je vérifier l'adresse actuelle de mon terminal ?",
        answer: `Oui, cliquez sur <strong>Utiliser Ma Position</strong> ou ouvrez notre page diagnostic dédiée <a href="${getLocalizedPath('/address/', l)}">Mon Adresse Actuelle</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Was ist Reverse Geocoding und wie funktioniert es?",
        answer: `<strong>Reverse Geocoding</strong> bezeichnet die Umwandlung numerischer Koordinaten (Breite und Länge) in eine lesbare Postanschrift. Das System gleicht Koordinaten mit Straßenkatastern ab. Lesen Sie unseren Leitfaden <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Vorwärts- vs. Rückwärts-Geokodierung</a>.`
      },
      {
        question: "Welches Koordinatenformat wird vorausgesetzt?",
        answer: `Standardmäßig <strong>Dezimalgrad (DD)</strong> (z.B. <code>52.5200, 13.4050</code>). Für GMS- oder UTM-Werte nutzen Sie zuvor den <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Koordinaten-Konverter</a>.`
      },
      {
        question: "Was geschieht bei Koordinaten im Meer oder unbewohntem Gebiet?",
        answer: "Befindet sich der Punkt auf See oder im Gebirge ohne Straßenausbau, meldet das System die nächstgelegene Gebietskörperschaft oder Gemeinde."
      },
      {
        question: "Wie unterscheidet sich die Vorwärts-Geokodierung?",
        answer: `Vorwärts-Geokodierung macht aus Adressen Koordinaten, Rückwärts-Geokodierung aus Koordinaten Adressen. Für Ortsnamensuchen nutzen Sie den <a href="${getLocalizedPath('/tools/geocoding/', l)}">Vorwärts-Geocoder</a>.`
      },
      {
        question: "Wie exakt ist die Ermittlung der Hausnummer?",
        answer: "In städtischen Gebieten mit detaillierten Geodaten wird oft die exakte Gebäudeadresse getroffen. Auf dem Land wird der Straßenabschnitt interpoliert."
      },
      {
        question: "Kann ich die Adresse meines aktuellen Standorts abfragen?",
        answer: `Klicken Sie auf <strong>Meinen Standort nutzen</strong> oder prüfen Sie die Daten auf <a href="${getLocalizedPath('/address/', l)}">Meine Aktuelle Adresse</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "O que é geocodificação reversa e como ela funciona?",
        answer: `A <strong>geocodificação reversa</strong> converte coordenadas geográficas (latitude e longitude) em um endereço postal com logradouro, bairro e CEP. Veja os detalhes em <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificação Direta vs Reversa</a>.`
      },
      {
        question: "Qual formato de coordenadas é aceito?",
        answer: `A ferramenta processa <strong>Graus Decimais (DD)</strong> (ex: <code>-23.5505, -46.6333</code>). Caso tenha dados em DMS ou UTM, utilize antes o nosso <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a>.`
      },
      {
        question: "O que acontece com coordenadas em alto-mar ou florestas?",
        answer: "Se o ponto cair em corpos d'água ou áreas sem vias urbanas, o serviço indica a jurisdição territorial mais próxima ou área desabitada."
      },
      {
        question: "Qual a diferença para a geocodificação direta?",
        answer: `A direta converte nomes e endereços em números de coordenadas. Para esse fluxo, consulte o <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador Direto</a>.`
      },
      {
        question: "Qual a precisão alcançada para números residenciais?",
        answer: "Em centros urbanos a identificação atinge a fachada do imóvel. Em áreas periféricas ou estradas rurais, aponta o trecho rodoviário."
      },
      {
        question: "Posso descobrir o endereço físico atual do meu aparelho?",
        answer: `Sim, clique em <strong>Usar Minha Localização</strong> ou abra a página especializada <a href="${getLocalizedPath('/address/', l)}">Meu Endereço Atual</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "रिवर्स जियोकोडिंग क्या है और यह कैसे काम करती है?",
        answer: `<strong>रिवर्स जियोकोडिंग</strong> संख्यात्मक भौगोलिक निर्देशांकों (अक्षांश और देशांतर) को पढ़ने योग्य सड़क के पते में बदलने की प्रक्रिया है। तुलनात्मक जानकारी <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">फ़ॉरवर्ड बनाम रिवर्स जियोकोडिंग</a> में पढ़ें।`
      },
      {
        question: "टूल में निर्देशांक किस प्रारूप में दर्ज करने होते हैं?",
        answer: `मानक <strong>दशमलव डिग्री (DD)</strong> (जैसे <code>28.6139, 77.2090</code>) में दर्ज करें। यदि निर्देशांक DMS या UTM में हैं, तो पहले <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">निर्देशांक कनवर्टर</a> का उपयोग करें।`
      },
      {
        question: "यदि निर्देशांक समुद्र या जंगल में हों तो क्या परिणाम मिलता है?",
        answer: "यदि कोई सड़क या इमारत मौजूद न हो, तो सिस्टम निकटतम प्रशासनिक क्षेत्र, तटीय क्षेत्र या नजदीकी कस्बे का नाम प्रदर्शित करता है।"
      },
      {
        question: "फ़ॉरवर्ड जियोकोडिंग और रिवर्स जियोकोडिंग में क्या अंतर है?",
        answer: `फ़ॉरवर्ड प्रक्रिया पते से निर्देशांक बनाती है, जबकि रिवर्स प्रक्रिया निर्देशांक से पता निकालती है। पते से निर्देशांक खोजने के लिए <a href="${getLocalizedPath('/tools/geocoding/', l)}">जियोकोडर</a> देखें।`
      },
      {
        question: "मकान नंबर की पहचान कितनी सटीक होती है?",
        answer: "शहरी क्षेत्रों में जहाँ भवन मानचित्रण पूर्ण है, वहां सटीक इमारत मिल जाती है। ग्रामीण सड़कों पर निकटतम सड़क मार्ग दिखाया जाता है।"
      },
      {
        question: "क्या मैं अपने फ़ोन का वर्तमान पता जान सकता हूँ?",
        answer: `हाँ, <strong>मेरा स्थान उपयोग करें</strong> पर क्लिक करें या सीधे <a href="${getLocalizedPath('/address/', l)}">मेरा वर्तमान पता</a> पेज पर जाएं।`
      }
    ],
    id: (l) => [
      {
        question: "Apa itu reverse geocoding dan bagaimana cara kerjanya?",
        answer: `<strong>Reverse geocoding</strong> adalah proses mengubah koordinat geografis (lintang dan bujur) menjadi alamat pos lengkap yang dapat dibaca manusia. Baca perbandingan teknis di <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "Format koordinat apa yang didukung alat ini?",
        answer: `Gunakan format <strong>Derajat Desimal (DD)</strong> standar WGS 84 (mis. <code>-6.2088, 106.8456</code>). Untuk konversi dari format DMS atau kisi UTM, gunakan <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Konverter Koordinat</a>.`
      },
      {
        question: "Apa yang terjadi jika koordinat berada di laut atau hutan belantara?",
        answer: "Jika tidak ada jalan atau bangunan berpenghuni, sistem akan menampilkan wilayah administratif terdekat (wilayah perairan, teluk, atau kecamatan terdekat)."
      },
      {
        question: "Apa bedanya dengan geocoding biasa?",
        answer: `Geocoding langsung mengubah alamat tertulis menjadi koordinat numerik. Untuk mencari koordinat dari nama tempat, buka <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder Langsung</a>.`
      },
      {
        question: "Seberapa akurat penentuan nomor jalan yang dihasilkan?",
        answer: "Di area perkotaan besar dengan data geospasial matang, presisi mencapai gedung spesifik. Di daerah pedesaan, perkiraan jalan terdekat akan digunakan."
      },
      {
        question: "Bisakah memeriksa alamat fisik perangkat saya sekarang?",
        answer: `Ya, klik <strong>Gunakan Lokasi Saya</strong> atau kunjungi laman diagnostik <a href="${getLocalizedPath('/address/', l)}">Alamat Saya Sekarang</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "リバースジオコーディングとは何ですか？どのような仕組みですか？",
        answer: `<strong>リバースジオコーディング</strong>とは、地理座標（緯度・経度）を人間が読める住所へ変換する計算処理です。リバースジオコーディングエンジンは行政区域のポリゴン、建物の外形、道路網の空間インデックスを検索し、最も近い一致箇所を特定します。詳しい分析は<a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">ジオコーディングとリバースジオコーディングの比較</a>をご覧ください。`
      },
      {
        question: "このツールはどの座標形式に対応していますか？",
        answer: `このツールはWGS 84測地系の標準的な<strong>十進度（DD）</strong>（例：<code>48.8584, 2.2945</code>）を想定しています。座標が度分秒（DMS）やUTM形式の場合は、リバースジオコーディングを行う前に<a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">座標コンバーター</a>で形式を変換してください。`
      },
      {
        question: "座標が海、湖、または未整備の自然地帯にある場合はどうなりますか？",
        answer: "座標が水域、沿岸沖、または道路のない無人地帯にある場合、エンジンは最も近い行政上の区分（領海境界、湾、島名、自治体名など）または「未マッピング地域」というステータスを返します。"
      },
      {
        question: "リバースジオコーディングとフォワードジオコーディングの違いは何ですか？",
        answer: `フォワードジオコーディングはテキストの住所を座標に変換し、リバースジオコーディングは座標をテキストの住所に変換します。すでに住所がわかっていて座標が必要な場合は、<a href="${getLocalizedPath('/tools/geocoding/', l)}">フォワードジオコーダー</a>をご利用ください。`
      },
      {
        question: "座標から住所への変換精度はどのくらいですか？",
        answer: "精度は地域のオープンデータ地籍情報の整備状況に依存します。主要都市圏では建物や入口の番地まで正確に特定できることが多い一方、農村部や郊外では最寄りの道路区間や集落の中心点が返されます。"
      },
      {
        question: "このツールで現在の実際の住所を確認できますか？",
        answer: `はい。<strong>現在地を使用</strong>をクリックして端末のリアルタイム座標を照会するか、専用の<a href="${getLocalizedPath('/address/', l)}">現在の住所を確認</a>ページをご利用ください。`
      }
    ],
    it: (l) => [
      {
        question: "Che cos'è la geocodifica inversa e come funziona?",
        answer: `La <strong>geocodifica inversa</strong> è il processo computazionale che converte coordinate geografiche (latitudine e longitudine) in un indirizzo postale leggibile. Un motore di geocodifica inversa interroga indici spaziali di poligoni amministrativi, sagome di edifici e reti stradali per identificare la corrispondenza più vicina. Leggi la nostra analisi completa in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodifica vs Geocodifica Inversa</a>.`
      },
      {
        question: "Quale formato di coordinate accetta questo strumento?",
        answer: `Lo strumento richiede il formato standard <strong>Gradi Decimali (DD)</strong> nel datum WGS 84 (es. <code>48.8584, 2.2945</code>). Se le tue coordinate sono in Gradi Minuti Secondi o UTM, usa il nostro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertitore di Coordinate</a> per riformattarle prima di eseguire la geocodifica inversa.`
      },
      {
        question: "Cosa succede se le coordinate cadono in oceani, laghi o aree selvagge non mappate?",
        answer: "Quando le coordinate ricadono in specchi d'acqua, zone al largo o aree disabitate prive di strade, il motore restituisce l'entità amministrativa più vicina — come il confine delle acque territoriali, una baia costiera, il nome di un'isola o il comune — oppure lo stato 'area non mappata'."
      },
      {
        question: "In cosa differisce la geocodifica inversa da quella diretta?",
        answer: `La geocodifica diretta converte gli indirizzi testuali in coordinate, mentre la geocodifica inversa converte le coordinate in indirizzi testuali. Se disponi già di un indirizzo e hai bisogno delle coordinate, usa il nostro <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificatore Diretto</a>.`
      },
      {
        question: "Quanto è precisa la conversione da coordinate a indirizzo?",
        answer: "La risoluzione dipende dai dati catastali aperti locali. Nelle principali aree metropolitane l'accuratezza individua regolarmente il tetto e il numero civico d'ingresso. Nelle zone rurali viene restituito il tratto stradale più vicino o il centroide del centro abitato."
      },
      {
        question: "Posso controllare il mio indirizzo fisico attuale con questo strumento?",
        answer: `Sì, fai clic su <strong>Usa la mia posizione</strong> per interrogare le coordinate in tempo reale del dispositivo oppure visita la nostra pagina diagnostica dedicata <a href="${getLocalizedPath('/address/', l)}">Qual è il mio indirizzo attuale?</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Что такое обратное геокодирование и как оно работает?",
        answer: `<strong>Обратное геокодирование</strong> — это вычислительный процесс преобразования географических координат (широты и долготы) в понятный человеку почтовый адрес. Движок обратного геокодирования обращается к пространственным индексам административных границ, контуров зданий и дорожных сетей для поиска ближайшего совпадения. Подробный разбор читайте в статье <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Геокодирование против обратного геокодирования</a>.`
      },
      {
        question: "Какой формат координат принимает этот инструмент?",
        answer: `Инструмент принимает стандартные <strong>десятичные градусы (DD)</strong> в системе WGS 84 (например, <code>48.8584, 2.2945</code>). Если ваши координаты заданы в формате DMS или UTM, предварительно преобразуйте их с помощью нашего <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Конвертера координат</a>.`
      },
      {
        question: "Что произойдёт, если координаты попадут в океан, озеро или ненанесённую дикую местность?",
        answer: "Если координаты попадают на водоём, прибрежную акваторию или безлюдную территорию без дорог, движок возвращает ближайший административный объект (например, границу территориальных вод, залив, название острова или муниципалитет) либо статус «неразмеченная область»."
      },
      {
        question: "Чем обратное геокодирование отличается от прямого?",
        answer: `Прямое геокодирование преобразует текстовый адрес в координаты, а обратное — координаты в текстовый адрес. Если у вас уже есть адрес и нужны координаты, воспользуйтесь нашим <a href="${getLocalizedPath('/tools/geocoding/', l)}">Прямым геокодером</a>.`
      },
      {
        question: "Насколько точно преобразование координат в адрес?",
        answer: "Точность зависит от полноты местных открытых кадастровых данных. В крупных мегаполисах обычно определяются точные контуры зданий и номера домов. В сельской местности возвращается ближайший участок дороги или центр населённого пункта."
      },
      {
        question: "Могу ли я узнать свой текущий физический адрес с помощью этого инструмента?",
        answer: `Да, нажмите <strong>Моё местоположение</strong> для запроса текущих координат устройства или откройте специальную диагностическую страницу <a href="${getLocalizedPath('/address/', l)}">Какой у меня текущий адрес?</a>.`
      }
    ]
  },

  'geocoding': {
    en: (l) => [
      {
        question: "What is forward geocoding?",
        answer: `<strong>Forward geocoding</strong> is the process of translating human-written location descriptions—such as a street address, business landmark, ZIP code, or municipality—into geographic coordinates (latitude and longitude). Learn how it compares to reverse operations in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "What search query format delivers the most accurate geocoding results?",
        answer: "For maximum precision, include the full address hierarchy: street number, street name, city, province/state, postal code, and country (e.g., <code>1600 Amphitheatre Pkwy, Mountain View, CA 94043</code>). Including postal codes eliminates ambiguity."
      },
      {
        question: "Why do some place names return multiple search results?",
        answer: "Many cities and street names share identical titles across different regions (for example, there are dozens of cities named 'Springfield' across the United States). Our tool displays candidate matches so you can verify the intended state and country."
      },
      {
        question: "How do I convert geocoded coordinates to Degrees Minutes Seconds or UTM?",
        answer: `Copy the coordinates returned by the search and paste them into our <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Coordinate Converter</a> to instantly convert to nautical DMS or military UTM grids.`
      },
      {
        question: "Can I measure the distance between two geocoded addresses?",
        answer: `Yes! Copy the coordinates of your first and second destination, then open our <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Distance Calculator</a> to measure great-circle distance and flight bearing.`
      },
      {
        question: "How can I find the elevation above sea level of a geocoded location?",
        answer: `Paste your coordinates into our <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Elevation Finder</a> to calculate ground elevation, barometric pressure, and boiling point.`
      }
    ],
    es: (l) => [
      {
        question: "¿Qué es la geocodificación directa?",
        answer: `La <strong>geocodificación directa</strong> convierte descripciones textuales de lugares (direcciones, códigos postales o monumentos) en coordenadas matemáticas de latitud y longitud. Vea la comparativa en <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificación vs Inversa</a>.`
      },
      {
        question: "¿Cuál es la forma más precisa de escribir una dirección?",
        answer: "Indique la jerarquía completa: número de portal, nombre de vía, localidad, código postal y país (ej. <code>Gran Vía 28, 28013 Madrid, España</code>) para evitar ambigüedades."
      },
      {
        question: "¿Por qué algunos nombres muestran varios resultados?",
        answer: "Muchos nombres de ciudades o calles se repiten en diferentes provincias o países. La herramienta lista los candidatos más coincidentes para que elija el correcto."
      },
      {
        question: "¿Cómo pasar las coordenadas obtenidas a formato DMS o UTM?",
        answer: `Copie el resultado y péguelo en nuestro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a> para obtener Grados Minutos Segundos o proyección UTM.`
      },
      {
        question: "¿Puedo medir la distancia entre dos direcciones geocodificadas?",
        answer: `Sí, traslade las coordenadas obtenidas a nuestra <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distancia</a> para calcular la ruta ortodrómica.`
      },
      {
        question: "¿Cómo saber la altitud del lugar que he buscado?",
        answer: `Introduzca las coordenadas en nuestro <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Buscador de Altitud</a> para conocer los metros sobre el nivel del mar.`
      }
    ],
    fr: (l) => [
      {
        question: "Qu'est-ce que le géocodage direct ?",
        answer: `Le <strong>géocodage direct</strong> traduit une adresse écrite, un toponyme ou un code postal en coordonnées géographiques normalisées (latitude et longitude). Retrouvez l'explication dans <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Géocodage Direct vs Inverse</a>.`
      },
      {
        question: "Comment formuler sa recherche pour un résultat parfait ?",
        answer: "Fournissez l'adresse complète : numéro, nom de rue, code postal, ville et pays (ex. <code>55 Rue du Faubourg Saint-Honoré, 75008 Paris, France</code>)."
      },
      {
        question: "Pourquoi certains lieux affichent-ils plusieurs résultats ?",
        answer: "De nombreuses communes portent le même nom. La liste déroulante vous permet de sélectionner l'état ou le département visé."
      },
      {
        question: "Comment convertir ces résultats en degrés sexagésimaux (DMS) ou UTM ?",
        answer: `Copiez les coordonnées obtenues dans notre <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertisseur de Coordonnées</a>.`
      },
      {
        question: "Puis-je calculer la distance entre deux adresses géocodées ?",
        answer: `Oui, reportez les coordonnées dans notre <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculateur de Distance</a> pour afficher le tracé orthodromique.`
      },
      {
        question: "Comment connaître l'altitude du lieu trouvé ?",
        answer: `Saisissez les coordonnées dans notre <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Calculateur d'Altitude</a> pour obtenir la hauteur au-dessus du niveau de la mer.`
      }
    ],
    de: (l) => [
      {
        question: "Was ist Vorwärts-Geokodierung?",
        answer: `<strong>Vorwärts-Geokodierung</strong> übersetzt Textadressen, Ortsnamen oder Sehenswürdigkeiten in geografische Koordinaten (Breite und Länge). Lesen Sie <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Vorwärts- vs. Rückwärts-Geokodierung</a>.`
      },
      {
        question: "Wie formuliere ich eine Suchanfrage am besten?",
        answer: "Geben Sie die vollständige Anschrift an: Straße, Hausnummer, Postleitzahl, Ort und Land (z.B. <code>Unter den Linden 77, 10117 Berlin, Deutschland</code>)."
      },
      {
        question: "Warum gibt es bei manchen Suchanfragen mehrere Treffer?",
        answer: "Zahlreiche Ortsnamen existieren mehrfach. Die Trefferliste ermöglicht Ihnen die exakte Auswahl des passenden Standorts."
      },
      {
        question: "Wie rechne ich die Koordinaten in GMS oder UTM um?",
        answer: `Übertragen Sie die Werte in unseren <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Koordinaten-Konverter</a>.`
      },
      {
        question: "Kann ich die Entfernung zwischen zwei Geocoder-Ergebnissen berechnen?",
        answer: `Ja, nutzen Sie dafür unseren <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Entfernungsrechner</a> für Luftliniendistanzen.`
      },
      {
        question: "Wie ermittle ich die Geländehöhe des gesuchten Orts?",
        answer: `Fügen Sie die Koordinaten in unseren <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Höhenfinder</a> ein.`
      }
    ],
    pt: (l) => [
      {
        question: "O que é geocodificação direta?",
        answer: `A <strong>geocodificação direta</strong> traduz endereços de texto, bairros ou monumentos em coordenadas numéricas de latitude e longitude. Veja os detalhes em <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodificação Direta vs Reversa</a>.`
      },
      {
        question: "Qual o melhor formato para pesquisar um endereço?",
        answer: "Inclua logradouro, número, bairro, cidade, CEP e país (ex: <code>Av. Paulista 1578, Bela Vista, São Paulo - SP, Brasil</code>)."
      },
      {
        question: "Por que algumas buscas mostram mais de um resultado?",
        answer: "Existem diversas cidades com nomes idênticos no Brasil e no mundo. A lista permite escolher o estado e município corretos."
      },
      {
        question: "Como converter essas coordenadas para DMS ou UTM?",
        answer: `Copie os números para o nosso <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Conversor de Coordenadas</a>.`
      },
      {
        question: "Posso calcular a distância entre endereços geocodificados?",
        answer: `Sim, informe as coordenadas na nossa <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distância</a> para medir o trajeto.`
      },
      {
        question: "Como verificar a altitude do local encontrado?",
        answer: `Insira as coordenadas no <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Localizador de Altitude</a> para ver a altura sobre o nível do mar.`
      }
    ],
    hi: (l) => [
      {
        question: "फ़ॉरवर्ड जियोकोडिंग क्या है?",
        answer: `<strong>फ़ॉरवर्ड जियोकोडिंग</strong> किसी पते, स्थान या पिन कोड को अक्षांश और देशांतर निर्देशांकों में बदलने की तकनीक है। तुलनात्मक जानकारी <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">फ़ॉरवर्ड बनाम रिवर्स जियोकोडिंग</a> में पढ़ें।`
      },
      {
        question: "सटीक परिणाम पाने के लिए पता कैसे लिखें?",
        answer: "पूरा पता लिखें: मकान नंबर, सड़क का नाम, शहर, राज्य और पिन कोड (जैसे <code>राजपथ, इंडिया गेट, नई दिल्ली 110001, भारत</code>)।"
      },
      {
        question: "कुछ खोजों में एक से अधिक परिणाम क्यों दिखते हैं?",
        answer: "कई शहरों या मोहल्लों के नाम समान होते हैं। सूची आपको सही राज्य या जिले का चयन करने में मदद करती है।"
      },
      {
        question: "प्राप्त निर्देशांकों को DMS या UTM में कैसे बदलें?",
        answer: `निर्देशांक कॉपी करें और हमारे <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">निर्देशांक कनवर्टर</a> में पेस्ट करें।`
      },
      {
        question: "क्या दो पतों के बीच हवाई दूरी नापी जा सकती है?",
        answer: `हाँ, निर्देशांकों को हमारे <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">दूरी कैलकुलेटर</a> में डालकर सीधी दूरी मापें।`
      },
      {
        question: "किसी स्थान की समुद्र तल से ऊंचाई कैसे जानें?",
        answer: `निर्देशांकों को हमारे <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">ऊंचाई खोजक</a> में दर्ज करें।`
      }
    ],
    id: (l) => [
      {
        question: "Apa itu forward geocoding?",
        answer: `<strong>Forward geocoding</strong> adalah proses mengubah teks nama tempat, jalan, atau kode pos menjadi koordinat numerik lintang dan bujur. Pelajari perbedaannya di <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocoding vs Reverse Geocoding</a>.`
      },
      {
        question: "Format pencarian apa yang memberikan hasil paling tepat?",
        answer: "Cantumkan nama jalan, nomor, kelurahan/kecamatan, kota, kode pos, dan negara (mis. <code>Jl. M.H. Thamrin No. 1, Jakarta Pusat, Indonesia</code>)."
      },
      {
        question: "Mengapa pencarian terkadang menampilkan beberapa hasil pilihan?",
        answer: "Banyak nama kota atau jalan yang serupa di berbagai provinsi. Daftar pilihan memudahkan Anda memastikan wilayah yang benar."
      },
      {
        question: "Bagaimana cara mengubah koordinat ke format DMS atau UTM?",
        answer: `Salin koordinat ke <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Konverter Koordinat</a> untuk konversi instan.`
      },
      {
        question: "Bisakah mengukur jarak antara dua alamat yang digeocode?",
        answer: `Bisa, masukkan kedua titik koordinat ke dalam <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Kalkulator Jarak</a> kami.`
      },
      {
        question: "Bagaimana mengetahui ketinggian elevasi tempat yang dicari?",
        answer: `Masukkan hasil koordinat ke <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Pencari Elevasi</a> untuk melihat meter di atas permukaan laut.`
      }
    ],
    ja: (l) => [
      {
        question: "フォワードジオコーディングとは何ですか？",
        answer: `<strong>フォワードジオコーディング</strong>とは、住所、店舗や施設名、郵便番号、自治体名など人間が書いた場所の記述を、地理座標（緯度・経度）へ変換する処理です。リバース処理との違いは<a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">ジオコーディングとリバースジオコーディングの比較</a>で学べます。`
      },
      {
        question: "最も正確なジオコーディング結果を得るにはどのような形式で検索すればよいですか？",
        answer: "最大限の精度を得るには、番地・道路名・市区町村・都道府県/州・郵便番号・国名までの完全な階層を含めて入力してください（例：<code>1600 Amphitheatre Pkwy, Mountain View, CA 94043</code>）。郵便番号を含めると曖昧さがなくなります。"
      },
      {
        question: "同じ地名で複数の検索結果が返されることがあるのはなぜですか？",
        answer: "多くの都市名や通り名は地域を越えて同じ名前を共有しています（たとえばアメリカには「Springfield」という都市が数十か所あります）。このツールでは候補を一覧表示するため、目的の州や国を確認して選択できます。"
      },
      {
        question: "ジオコーディングされた座標を度分秒（DMS）やUTMに変換するにはどうすればよいですか？",
        answer: `検索で得られた座標をコピーし、<a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">座標コンバーター</a>に貼り付けることで、航海用のDMS形式や軍事用UTMグリッドへ即座に変換できます。`
      },
      {
        question: "ジオコーディングした2つの住所間の距離を測れますか？",
        answer: `はい。1つ目と2つ目の目的地の座標をコピーし、<a href="${getLocalizedPath('/tools/distance-calculator/', l)}">距離計算ツール</a>を開くと大圏距離と飛行方位角を測定できます。`
      },
      {
        question: "ジオコーディングした地点の海抜標高を調べるにはどうすればよいですか？",
        answer: `座標を<a href="${getLocalizedPath('/tools/elevation-finder/', l)}">標高ファインダー</a>に貼り付けると、地盤の標高・気圧・水の沸点を計算できます。`
      }
    ],
    it: (l) => [
      {
        question: "Che cos'è la geocodifica diretta?",
        answer: `La <strong>geocodifica diretta</strong> è il processo di traduzione di descrizioni di luogo scritte da esseri umani — come un indirizzo stradale, un punto di interesse, un codice postale o un comune — in coordinate geografiche (latitudine e longitudine). Scopri le differenze con le operazioni inverse in <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Geocodifica vs Geocodifica Inversa</a>.`
      },
      {
        question: "Quale formato di ricerca offre i risultati di geocodifica più precisi?",
        answer: "Per la massima precisione, includi l'intera gerarchia dell'indirizzo: numero civico, nome della via, città, provincia/stato, codice postale e paese (es. <code>1600 Amphitheatre Pkwy, Mountain View, CA 94043</code>). L'inserimento del codice postale elimina ogni ambiguità."
      },
      {
        question: "Perché alcuni nomi di luogo restituiscono più risultati di ricerca?",
        answer: "Molte città e strade condividono lo stesso nome in regioni diverse (ad esempio, negli Stati Uniti esistono decine di città chiamate 'Springfield'). Il nostro strumento mostra i risultati candidati così puoi verificare lo stato e il paese corretti."
      },
      {
        question: "Come posso convertire le coordinate geocodificate in Gradi Minuti Secondi o UTM?",
        answer: `Copia le coordinate restituite dalla ricerca e incollale nel nostro <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Convertitore di Coordinate</a> per convertirle istantaneamente nel formato nautico DMS o nelle griglie militari UTM.`
      },
      {
        question: "Posso misurare la distanza tra due indirizzi geocodificati?",
        answer: `Sì! Copia le coordinate della prima e della seconda destinazione, quindi apri il nostro <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calcolatore di Distanza</a> per misurare la distanza ortodromica e il rilevamento di rotta.`
      },
      {
        question: "Come posso trovare l'altitudine sul livello del mare di un luogo geocodificato?",
        answer: `Incolla le coordinate nel nostro <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Trova Altitudine</a> per calcolare l'elevazione del terreno, la pressione barometrica e il punto di ebollizione.`
      }
    ],
    ru: (l) => [
      {
        question: "Что такое прямое геокодирование?",
        answer: `<strong>Прямое геокодирование</strong> — это процесс преобразования текстовых описаний местоположения (почтового адреса, названия организации, индекса или населённого пункта) в географические координаты (широту и долготу). Сравнение с обратным процессом доступно в статье <a href="${getLocalizedPath('/comparisons/geocoding-vs-reverse-geocoding/', l)}">Геокодирование против обратного геокодирования</a>.`
      },
      {
        question: "Какой формат поискового запроса даёт наиболее точные результаты геокодирования?",
        answer: "Для максимальной точности указывайте полную структуру адреса: номер дома, название улицы, город, регион/штат, почтовый индекс и страну (например, <code>1600 Amphitheatre Pkwy, Mountain View, CA 94043</code>). Почтовый индекс помогает исключить неоднозначность."
      },
      {
        question: "Почему по некоторым названиям мест возвращается сразу несколько результатов?",
        answer: "Многие города и улицы в разных регионах носят одинаковые названия (например, в США есть десятки городов с названием «Springfield»). Наш инструмент отображает все подходящие варианты, чтобы вы могли выбрать нужный регион и страну."
      },
      {
        question: "Как перевести найденные координаты в градусы, минуты, секунды (DMS) или UTM?",
        answer: `Скопируйте полученные при поиске координаты и вставьте их в наш <a href="${getLocalizedPath('/tools/coordinate-converter/', l)}">Конвертер координат</a>, чтобы мгновенно перевести их в навигационный формат DMS или военную сетку UTM.`
      },
      {
        question: "Можно ли измерить расстояние между двумя геокодированными адресами?",
        answer: `Да! Скопируйте координаты первой и второй точек, а затем откройте наш <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Калькулятор расстояний</a>, чтобы измерить расстояние по дуге большого круга и азимут.`
      },
      {
        question: "Как определить высоту над уровнем моря для геокодированного места?",
        answer: `Вставьте координаты в наш <a href="${getLocalizedPath('/tools/elevation-finder/', l)}">Поиск высоты</a>, чтобы рассчитать высоту местности, атмосферное давление и температуру кипения воды.`
      }
    ]
  },

  'distance-calculator': {
    en: (l) => [
      {
        question: "What is the Haversine formula and how does it calculate distance?",
        answer: "The <strong>Haversine formula</strong> calculates the great-circle distance between two points on a spherical Earth given their latitudes and longitudes. It accounts for the curvature of the Earth by computing the spherical arc between coordinates using trigonometry."
      },
      {
        question: "Is this distance as the crow flies or driving road distance?",
        answer: "This tool calculates <strong>straight-line geodetic distance</strong> ('as the crow flies'). It represents the absolute shortest spatial path between two geographic points across the surface of the globe, rather than street network turn-by-turn routes."
      },
      {
        question: "How does Earth's curvature affect distance calculations?",
        answer: `On a flat 2D map projection, straight lines are distorted by projection skew (such as Mercator stretching). Great-circle calculation follows the true curved surface of the Earth, which is why commercial flight paths appear curved on flat maps. Learn coordinate basics in <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Latitude & Longitude Explained</a>.`
      },
      {
        question: "What does the 'Bearing' angle mean?",
        answer: "The <strong>Bearing</strong> (forward azimuth) indicates the initial compass heading in degrees (0° to 360°) needed to travel from Point A toward Point B along the great-circle path. Because great-circle tracks curve across meridians, the bearing gradually shifts as you travel along the route."
      },
      {
        question: "How accurate is this spherical calculation compared to an ellipsoid model?",
        answer: "The Haversine formula assumes a spherical Earth with an average radius of 6,371 km. Worldwide, this yields an accuracy margin within <strong>0.3% to 0.5%</strong> compared to complex ellipsoidal geodesics (such as Vincenty's equations)."
      },
      {
        question: "How can I set Point A and Point B easily?",
        answer: `You can click anywhere on the interactive map to place Point A and Point B, use <strong>Use My Location</strong> for your current satellite position, or look up coordinates with our <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder</a>.`
      }
    ],
    es: (l) => [
      {
        question: "¿Qué es la fórmula de Haversine y cómo calcula la distancia?",
        answer: "La <strong>fórmula del semiverseno (Haversine)</strong> determina la distancia ortodrómica sobre la superficie de una esfera a partir de las latitudes y longitudes de ambos puntos, respetando la curvatura terrestre."
      },
      {
        question: "¿La distancia calculada es en línea recta o por carretera?",
        answer: "Calcula la <strong>distancia geodésica en línea recta</strong> ('a vuelo de pájaro'). Representa la trayectoria más corta posible entre dos puntos sobre el globo, no la distancia por carretera de tráfico rodado."
      },
      {
        question: "¿Cómo afecta la curvatura del planeta a la medición?",
        answer: `Los mapas planos distorsionan las distancias por deformación cartográfica. El cálculo de círculo máximo sigue el relieve esférico real, motivo por el cual las rutas aéreas transoceánicas se ven curvadas en mapas planos. Consulte nuestra guía <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Latitud y Longitud Explicadas</a>.`
      },
      {
        question: "¿Qué representa el ángulo de rumbo (Bearing)?",
        answer: "El <strong>rumbo de navegación</strong> expresa la dirección de brújula en grados (0° a 360°) para iniciar el trayecto desde el Punto A hacia el Punto B a lo largo del arco ortodrómico."
      },
      {
        question: "¿Qué precisión tiene el modelo esférico?",
        answer: "Con un radio medio terrestre de 6.371 km, la fórmula de Haversine presenta un margen de error de tan solo <strong>0,3% a 0,5%</strong> frente a modelos elipsoidales complejos como Vincenty."
      },
      {
        question: "¿Cómo fijar los Puntos A y B fácilmente?",
        answer: `Haga clic dos veces sobre el mapa interactivo, use el botón de geolocalización o busque lugares con el <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Qu'est-ce que la formule de Haversine ?",
        answer: "La <strong>formule de Haversine</strong> détermine la distance du grand cercle (orthodromie) entre deux points de coordonnées géographiques à la surface d'une sphère terrestre."
      },
      {
        question: "S'agit-il d'une distance à vol d'oiseau ou routière ?",
        answer: "C'est une <strong>distance orthodromique à vol d'oiseau</strong>, soit le plus court chemin physique à la surface du globe, et non un itinéraire routier automobile."
      },
      {
        question: "Comment la courbure de la Terre influence-t-elle le calcul ?",
        answer: `Les projections planes déforment les distances aux hautes latitudes. Le calcul sphérique épouse la véritable forme courbe du globe. Découvrez les coordonnées dans notre <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guide Latitude et Longitude</a>.`
      },
      {
        question: "Que signifie le cap (Bearing) indiqué ?",
        answer: "Le <strong>cap initial</strong> est la direction angulaire au compas (0° à 360°) à suivre au départ du point A pour rejoindre le point B."
      },
      {
        question: "Quelle est la précision par rapport à un ellipsoïde ?",
        answer: "Basée sur un rayon terrestre moyen de 6 371 km, la formule garantit une justesse à <strong>0,3 % près</strong> par rapport aux équations d'ellipsoïde géodésique."
      },
      {
        question: "Comment définir les points A et B facilement ?",
        answer: `Cliquez directement sur la carte interactive, activez votre géolocalisation ou trouvez des coordonnées via le <a href="${getLocalizedPath('/tools/geocoding/', l)}">Géocodeur</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Was ist die Haversine-Formel?",
        answer: "Die <strong>Haversine-Formel</strong> berechnet die Großkreisdistanz zwischen zwei Koordinatenpaaren auf einer Kugel unter Berücksichtigung der Erdkrümmung."
      },
      {
        question: "Handelt es sich um Luftlinie oder Straßenstrecke?",
        answer: "Es ist die <strong>geodätische Luftlinie</strong> ('wie die Taube fliegt') – der kürzeste Weg auf der Erdoberfläche, nicht die Fahrtstrecke auf Straßen."
      },
      {
        question: "Welchen Einfluss hat die Erdkrümmung?",
        answer: `Flache Karten verzerren Distanzen stark. Die Großkreisberechnung folgt der sphärischen Realität der Erde. Mehr in unserem <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Ratgeber zu Breiten- und Längengraden</a>.`
      },
      {
        question: "Was bedeutet die Peilung (Bearing)?",
        answer: "Die <strong>Peilung</strong> gibt den Kompasskurs in Grad (0° bis 360°) an, den man am Startpunkt A einschlagen muss, um Punkt B anzusteuern."
      },
      {
        question: "Wie genau ist die Berechnung?",
        answer: "Mit einem Erdradius von 6.371 km liegt die Abweichung weltweit bei nur <strong>0,3 % bis 0,5 %</strong> gegenüber komplexen Ellipsoidmodellen."
      },
      {
        question: "Wie lege ich die Punkte A und B fest?",
        answer: `Klicken Sie auf die Karte, nutzen Sie Ihren aktuellen GPS-Standort oder suchen Sie Orte mit dem <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "O que é a fórmula de Haversine?",
        answer: "A <strong>fórmula de Haversine</strong> calcula a distância ortodrômica de círculo máximo entre dois pares de coordenadas sobre a superfície esférica da Terra."
      },
      {
        question: "A distância é em linha reta ou percurso por rodovia?",
        answer: "Trata-se de <strong>distância geodésica em linha reta</strong> ('em linha reta / voo de pássaro'), que representa a rota espacial mais curta no globo, e não o trajeto de carro."
      },
      {
        question: "Como a curvatura da Terra afeta a medição?",
        answer: `Mapas planos distorcem distâncias continentais. O cálculo ortodrômico segue o formato real do planeta. Entenda os conceitos em <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Latitude e Longitude Explicadas</a>.`
      },
      {
        question: "O que significa o azimute/rumo (Bearing)?",
        answer: "O <strong>rumo</strong> indica a direção da bússola em graus (0° a 360°) no ponto de partida A para seguir rumo ao ponto de chegada B."
      },
      {
        question: "Qual a precisão do cálculo?",
        answer: "Considerando o raio médio de 6.371 km, a margem de erro situa-se em apenas <strong>0,3% a 0,5%</strong> frente a cálculos elipsoidais como Vincenty."
      },
      {
        question: "Como definir os pontos A e B com facilidade?",
        answer: `Basta clicar duas vezes no mapa, usar o sensor GPS do celular ou pesquisar coordenadas com o <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificador</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "हैवरसाइन (Haversine) सूत्र क्या है?",
        answer: "<strong>हैवरसाइन सूत्र</strong> पृथ्वी की गोलाकार वक्रता को ध्यान में रखते हुए दो बिंदुओं के अक्षांश और देशांतर के आधार पर उनके बीच सबसे छोटी हवाई दूरी की गणना करता है।"
      },
      {
        question: "क्या यह सीधी हवाई दूरी है या सड़क की दूरी?",
        answer: "यह <strong>सीधी हवाई दूरी (As the crow flies)</strong> है, जो पृथ्वी की सतह पर दो स्थानों के बीच का सबसे छोटा भूगणितीय मार्ग है, न कि सड़क का रास्ता।"
      },
      {
        question: "पृथ्वी की वक्रता दूरी को कैसे प्रभावित करती है?",
        answer: `समतल नक्शे दूरियों को विकृत करते हैं। ग्रेट-सर्कल गणना पृथ्वी की वास्तविक गोलाई के अनुसार सही दूरी मापती है। विस्तार से पढ़ें <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">अक्षांश और देशांतर गाइड</a>।`
      },
      {
        question: "बेयरिंग (Bearing / दिशा कोण) का क्या अर्थ है?",
        answer: "<strong>बेयरिंग</strong> बिंदु A से बिंदु B की ओर यात्रा शुरू करने के लिए आवश्यक कंपास दिशा (0° से 360°) को दर्शाती है।"
      },
      {
        question: "गणना की सटीकता कितनी होती है?",
        answer: "6,371 किमी के औसत पृथ्वी अर्धव्यास के साथ, हैवरसाइन सूत्र <strong>0.3% से 0.5%</strong> की उच्च सटीकता प्रदान करता है।"
      },
      {
        question: "बिंदु A और B कैसे सेट करें?",
        answer: `नक्शे पर दो बार क्लिक करें, अपना लाइव GPS चुनें या <a href="${getLocalizedPath('/tools/geocoding/', l)}">जियोकोडर</a> से पते खोजें।`
      }
    ],
    id: (l) => [
      {
        question: "Apa itu formula Haversine?",
        answer: "<strong>Formula Haversine</strong> menghitung jarak lingkaran besar terpendek antara dua koordinat pada permukaan bola bumi dengan mempertimbangkan kelengkungan bumi."
      },
      {
        question: "Apakah ini jarak garis lurus atau jarak rute jalan raya?",
        answer: "Ini adalah <strong>jarak geodetik garis lurus</strong> (jarak udara terpendek), bukan rute mengemudi kendaraan melalui jaringan jalan."
      },
      {
        question: "Bagaimana kelengkungan bumi memengaruhi perhitungan jarak?",
        answer: `Peta datar mendistorsi jarak pada rentang panjang. Perhitungan lingkaran besar mengikuti permukaan lengkung bumi sesungguhnya. Baca konsepnya di <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Penjelasan Lintang dan Bujur</a>.`
      },
      {
        question: "Apa arti sudut 'Bearing' pada hasil?",
        answer: "<strong>Bearing</strong> adalah arah sudut kompas dalam derajat (0° hingga 360°) dari Titik A menuju Titik B pada awal rute."
      },
      {
        question: "Seberapa akurat perhitungan model bola ini?",
        answer: "Dengan rata-rata radius bumi 6.371 km, tingkat kesalahannya hanya sekitar <strong>0,3% hingga 0,5%</strong> dibanding kalkulasi elipsoid rumit."
      },
      {
        question: "Bagaimana cara menentukan Titik A dan Titik B?",
        answer: `Klik langsung dua titik pada peta interaktif, gunakan GPS perangkat Anda, atau cari lokasi dengan <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocoder</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "ハバーサインの公式とは何ですか？どのように距離を計算しますか？",
        answer: "<strong>ハバーサインの公式（Haversine formula）</strong>は、球面として近似した地球上の2点の緯度と経度から大圏距離を計算する公式です。三角関数を使って座標間の球面上の弧を算出することで、地球の曲率を考慮した距離を求めます。"
      },
      {
        question: "この距離は直線距離ですか？それとも道路の走行距離ですか？",
        answer: "このツールは<strong>直線的な測地距離</strong>（いわゆる鳥の飛行距離）を計算します。道路網に沿ったルート案内ではなく、地球表面上で2つの地理座標を結ぶ絶対的な最短空間経路を表します。"
      },
      {
        question: "地球の曲率は距離計算にどのように影響しますか？",
        answer: `平面の2D地図投影法では、メルカトル図法のような歪みによって直線が引き伸ばされます。大圏距離の計算は地球の本来の曲面に沿うため、商用航空機の航路は平面地図上では曲線のように描かれます。座標の基礎は<a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">緯度と経度の解説</a>で学べます。`
      },
      {
        question: "「方位角（Bearing）」とは何を意味しますか？",
        answer: "<strong>方位角（Bearing）</strong>（前方方位角）は、大圏経路に沿って地点Aから地点Bへ向かう際の出発時の方位を角度（0°〜360°）で示します。大圏航路は経線を横切る際に曲がるため、移動するにつれて方位角も徐々に変化します。"
      },
      {
        question: "この球面計算は楕円体モデルと比べてどのくらい正確ですか？",
        answer: "ハバーサインの公式は平均半径6,371 kmの球体として地球を仮定しています。世界全体で見て、複雑な楕円体測地計算（Vincentyの公式など）と比較して<strong>0.3%〜0.5%以内</strong>の誤差精度が得られます。"
      },
      {
        question: "地点Aと地点Bを簡単に設定するにはどうすればよいですか？",
        answer: `インタラクティブな地図上の任意の場所をクリックして地点Aと地点Bを配置するか、<strong>現在地を使用</strong>で現在の衛星位置を入力するか、<a href="${getLocalizedPath('/tools/geocoding/', l)}">ジオコーダー</a>で座標を検索できます。`
      }
    ],
    it: (l) => [
      {
        question: "Che cos'è la formula dell'emisenoverso (Haversine) e come calcola la distanza?",
        answer: "La <strong>formula di Haversine</strong> calcola la distanza ortodromica (circolo massimo) tra due punti su una Terra sferica a partire da latitudine e longitudine. Tiene conto della curvatura terrestre calcolando l'arco sferico tra le coordinate tramite la trigonometria."
      },
      {
        question: "Questa distanza è in linea d'aria o stradale?",
        answer: "Questo strumento calcola la <strong>distanza geodetica in linea retta</strong> (in linea d'aria). Rappresenta il percorso spaziale più breve assoluto tra due punti geografici sulla superficie del globo, e non l'itinerario stradale curva per curva."
      },
      {
        question: "In che modo la curvatura terrestre influisce sul calcolo della distanza?",
        answer: `Su una proiezione cartografica piana in 2D, le linee rette risultano distorte dall'alterazione della proiezione (come l'allungamento di Mercatore). Il calcolo ortodromico segue la reale superficie curva della Terra, motivo per cui le rotte aeree commerciali appaiono curve sulle mappe piatte. Scopri le basi delle coordinate in <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Guida a Latitudine e Longitudine</a>.`
      },
      {
        question: "Cosa significa l'angolo di 'Rilevamento' (Bearing)?",
        answer: "Il <strong>Rilevamento</strong> (azimut diretto) indica la rotta iniziale della bussola in gradi (da 0° a 360°) necessaria per viaggiare dal Punto A al Punto B lungo la traiettoria ortodromica. Poiché le rotte di circolo massimo si curvano attraverso i meridiani, il rilevamento cambia gradualmente lungo il percorso."
      },
      {
        question: "Quanto è preciso questo calcolo sferico rispetto a un modello ellissoidale?",
        answer: "La formula di Haversine ipotizza una Terra sferica con un raggio medio di 6,371 km. A livello mondiale, ciò garantisce un margine di precisione entro lo <strong>0.3%–0.5%</strong> rispetto alle complesse geodetiche ellissoidali (come le equazioni di Vincenty)."
      },
      {
        question: "Come posso impostare facilmente il Punto A e il Punto B?",
        answer: `Puoi fare clic in un punto qualsiasi della mappa interattiva per posizionare il Punto A e il Punto B, usare <strong>Usa la mia posizione</strong> per la tua posizione satellitare attuale oppure cercare le coordinate con il nostro <a href="${getLocalizedPath('/tools/geocoding/', l)}">Geocodificatore</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Что такое формула гаверсинусов и как она вычисляет расстояние?",
        answer: "<strong>Формула гаверсинусов</strong> вычисляет ортодромическое расстояние (по дуге большого круга) между двумя точками на сферической модели Земли по их широте и долготе. Она учитывает кривизну планеты, рассчитывая сферическую дугу с помощью тригонометрии."
      },
      {
        question: "Это расстояние по прямой или по автомобильным дорогам?",
        answer: "Этот инструмент рассчитывает <strong>геодезическое расстояние по прямой</strong> («по воздуху»). Оно представляет собой абсолютно кратчайший путь между двумя точками на поверхности земного шара, а не маршрут по дорожной сети с поворотами."
      },
      {
        question: "Как кривизна Земли влияет на расчёт расстояния?",
        answer: `На плоской двумерной проекции карты прямые линии искажаются (например, из-за растяжения в проекции Меркатора). Расчёт по большому кругу учитывает реальную изогнутую поверхность Земли — именно поэтому авиамаршруты выглядят изогнутыми на плоских картах. Основы координат описаны в статье <a href="${getLocalizedPath('/guides/latitude-and-longitude-explained/', l)}">Объяснение широты и долготы</a>.`
      },
      {
        question: "Что означает угол «Азимут» (Bearing)?",
        answer: "<strong>Азимут</strong> (прямой азимут) показывает начальный компасный курс в градусах (от 0° до 360°), необходимый для движения из точки A в точку B по дуге большого круга. Поскольку такая дуга пересекает меридианы под меняющимся углом, курс постепенно изменяется по мере движения."
      },
      {
        question: "Насколько точен этот сферический расчёт по сравнению с эллипсоидной моделью?",
        answer: "Формула гаверсинусов принимает Землю за сферу со средним радиусом 6,371 km. В мировом масштабе это обеспечивает точность в пределах <strong>0.3%–0.5%</strong> по сравнению со сложными эллипсоидными геодезическими вычислениями (такими как формулы Винсенти)."
      },
      {
        question: "Как проще всего задать точки A и B?",
        answer: `Вы можете нажать на любую точку интерактивной карты, чтобы установить точки A и B, нажать <strong>Моё местоположение</strong> для подстановки текущих спутниковых координат или найти нужные координаты через наш <a href="${getLocalizedPath('/tools/geocoding/', l)}">Геокодер</a>.`
      }
    ]
  },

  'coordinate-converter': {
    en: (l) => [
      {
        question: "How do I convert Degrees Minutes Seconds (DMS) to Decimal Degrees (DD)?",
        answer: `Use the standard mathematical formula: <code>Decimal Degrees = Degrees + (Minutes / 60) + (Seconds / 3600)</code>. If the coordinate is South or West, multiply by -1. For a detailed breakdown and conversion examples, explore our <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Decimal Degrees vs DMS Comparison</a>.`
      },
      {
        question: "What is Universal Transverse Mercator (UTM) and how does it work?",
        answer: `<strong>UTM</strong> projects the Earth onto a flat 2D Cartesian plane by dividing the globe into 60 longitudinal zones of 6 degrees each. Positions are expressed in meters using Easting and Northing coordinates. Read our complete guide to <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">UTM Coordinates and Geodetic Datums</a>.`
      },
      {
        question: "What is MGRS (Military Grid Reference System)?",
        answer: "<strong>MGRS</strong> is the NATO military coordinate standard derived from UTM and UPS. It expresses positions as a Grid Zone Designator (e.g. <code>43R</code>), a 100,000-meter square identification (e.g. <code>XQ</code>), followed by numerical Easting and Northing values."
      },
      {
        question: "What are Google Plus Codes and Geohashes?",
        answer: "Plus Codes (Open Location Code) and Geohashes are compact alphanumeric codes representing grid squares on Earth. They provide universal addresses in areas without street names or formal postal infrastructure."
      },
      {
        question: "How many decimal places are required for meter-level accuracy?",
        answer: "4 decimal places achieve ~11 meters resolution; <strong>5 decimal places resolve down to ~1.1 meters</strong>; and 6 decimal places achieve ~11 centimeters resolution."
      },
      {
        question: "How do I view converted coordinates on a map or find the street address?",
        answer: `Open our <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Latitude Longitude Finder</a> to see the coordinates pinned on an interactive map, or use the <a href="${getLocalizedPath('/tools/address-finder/', l)}">Address Finder</a> to look up the physical building address.`
      }
    ],
    es: (l) => [
      {
        question: "¿Cómo convertir Grados Minutos Segundos (DMS) a Grados Decimales (DD)?",
        answer: `Aplique la fórmula: <code>Grados Decimales = Grados + (Minutos / 60) + (Segundos / 3600)</code>. En hemisferios Sur u Oeste, el resultado es negativo. Revise nuestra <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">comparativa Grados Decimales vs DMS</a>.`
      },
      {
        question: "¿Qué es la proyección UTM y para qué se utiliza?",
        answer: `El sistema <strong>UTM</strong> divide el planeta en 60 husos cilíndricos de 6 grados de longitud, expresando posiciones métricas en Coordenadas X (Easting) e Y (Northing). Aprenda más en <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Coordenadas UTM y Datums</a>.`
      },
      {
        question: "¿Qué es el sistema militar MGRS?",
        answer: "<strong>MGRS</strong> es el estándar militar de la OTAN basado en UTM. Identifica zonas cuadrangulares de 100.000 metros seguidas de coordenadas métricas."
      },
      {
        question: "¿Qué son los códigos Plus Code y Geohash?",
        answer: "Son códigos alfanuméricos compactos que representan celdas espaciales en la Tierra, facilitando direcciones abiertas en regiones sin nombres de calle oficiales."
      },
      {
        question: "¿Cuántos decimales se precisan para precisión métrica?",
        answer: "Con 4 decimales se alcanzan ~11 metros, con <strong>5 decimales ~1,1 metros</strong> y con 6 decimales ~11 centímetros."
      },
      {
        question: "¿Cómo ver las coordenadas en un mapa o saber la dirección?",
        answer: `Abra el <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Buscador de Latitud y Longitud</a> para situar el pin o el <a href="${getLocalizedPath('/tools/address-finder/', l)}">Buscador de Dirección</a> para extraer la calle.`
      }
    ],
    fr: (l) => [
      {
        question: "Comment convertir des Degrés Minutes Secondes (DMS) en Degrés Décimaux (DD) ?",
        answer: `Utilisez la formule : <code>Degrés Décimaux = Degrés + (Minutes / 60) + (Secondes / 3600)</code>. Multipliez par -1 pour les hémisphères Sud et Ouest. Consultez notre <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">comparatif Degrés Décimaux vs DMS</a>.`
      },
      {
        question: "Qu'est-ce que le système UTM et à quoi sert-il ?",
        answer: `Le système <strong>UTM</strong> projette la surface terrestre sur un plan 2D découpé en 60 fuseaux de 6 degrés de longitude, exprimant les coordonnées en mètres métriques. Lisez notre guide <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Coordonnées UTM et Datums</a>.`
      },
      {
        question: "Qu'est-ce que le système MGRS militaire ?",
        answer: "Le standard <strong>MGRS</strong> de l'OTAN découpe le quadrillage UTM en carrés de 100 kilomètres identifiés par des lettres, suivis de coordonnées métriques."
      },
      {
        question: "À quoi servent les Plus Codes et les Geohashes ?",
        answer: "Ce sont des encodages alphanumériques ouverts qui attribuent un identifiant de géolocalisation unique même en l'absence d'adresses postales formelles."
      },
      {
        question: "Combien de décimales pour une précision au mètre ?",
        answer: "4 décimales donnent ~11 mètres, <strong>5 décimales donnent ~1,1 mètre</strong> et 6 décimales descendent à ~11 centimètres."
      },
      {
        question: "Comment situer les coordonnées sur une carte ou trouver l'adresse ?",
        answer: `Ouvrez notre <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Traceur de Latitude et Longitude</a> ou cherchez l'adresse postale dans le <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localisateur d'Adresse</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Wie rechnet man GMS in Dezimalgrad (DD) um?",
        answer: `Formel: <code>Dezimalgrad = Grad + (Minuten / 60) + (Sekunden / 3600)</code>. Bei Süd oder West wird der Wert negativ. Mehr in unserem Vergleich <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Dezimalgrad vs. GMS</a>.`
      },
      {
        question: "Was ist das UTM-System und wie funktioniert es?",
        answer: `Das <strong>UTM-System</strong> unterteilt die Erde in 60 Längenzonen zu je 6 Grad und projiziert Punkte metrisch in Ost- und Nordwerte. Lesen Sie unseren Leitfaden <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">UTM-Koordinaten und Datums</a>.`
      },
      {
        question: "Was bedeutet MGRS (Military Grid Reference System)?",
        answer: "<strong>MGRS</strong> ist das militärische NATO-Gitternetz basierend auf UTM. Es kennzeichnet Zonen mit 100-km-Quadraten und numerischen Koordinaten."
      },
      {
        question: "Was sind Google Plus Codes und Geohashes?",
        answer: "Alphanumerische Codes, die Gitterfelder auf der Erde repräsentieren und als offene Adressen ohne Straßennamen fungieren."
      },
      {
        question: "Wie viele Nachkommastellen für Meter-Genauigkeit?",
        answer: "4 Dezimalstellen bieten ca. 11 Meter, <strong>5 Stellen ca. 1,1 Meter</strong> und 6 Stellen 11 Zentimeter Genauigkeit."
      },
      {
        question: "Wie überprüfe ich Koordinaten auf der Karte?",
        answer: `Nutzen Sie den <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Breiten- und Längengrad-Finder</a> für die Kartenansicht oder den <a href="${getLocalizedPath('/tools/address-finder/', l)}">Adressen-Finder</a> für die Postadresse.`
      }
    ],
    pt: (l) => [
      {
        question: "Como converter Graus Minutos Segundos (DMS) para Graus Decimais (DD)?",
        answer: `Use a fórmula: <code>Graus Decimais = Graus + (Minutos / 60) + (Segundos / 3600)</code>. No Sul ou Oeste, o valor é negativo. Veja o comparativo em <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Graus Decimais vs DMS</a>.`
      },
      {
        question: "O que é o sistema UTM e quando utilizá-lo?",
        answer: `O <strong>UTM</strong> projeta a Terra em um plano 2D dividido em 60 fusos de 6 graus de longitude, usando coordenadas métricas em Leste (Easting) e Norte (Northing). Leia nosso guia <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Coordenadas UTM e Datums</a>.`
      },
      {
        question: "O que é o sistema militar MGRS?",
        answer: "O <strong>MGRS</strong> é o padrão militar da OTAN derivado do UTM, dividindo regiões em quadrados de 100 km com códigos alfanuméricos."
      },
      {
        question: "O que são Plus Codes e Geohashes?",
        answer: "São códigos compactos que representam áreas no mapa, servindo de endereço em regiões sem nomes formais de ruas."
      },
      {
        question: "Quantas casas decimais geram precisão métrica?",
        answer: "4 casas alcançam ~11 metros, <strong>5 casas decimais garantem ~1,1 metro</strong> e 6 casas chegam a 11 centímetros."
      },
      {
        question: "Como ver essas coordenadas no mapa ou achar o endereço?",
        answer: `Abra o <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Localizador de Latitude e Longitude</a> ou consulte o <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localizador de Endereço</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "DMS (डिग्री मिनट सेकंड) को दशमलव डिग्री (DD) में कैसे बदलें?",
        answer: `सूत्र: <code>दशमलव डिग्री = डिग्री + (मिनट / 60) + (सेकंड / 3600)</code>। दक्षिण या पश्चिम के लिए मान ऋणात्मक होता है। तुलना पढ़ें: <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">दशमलव डिग्री बनाम DMS</a>।`
      },
      {
        question: "UTM निर्देशांक प्रणाली क्या है?",
        answer: `<strong>UTM</strong> पृथ्वी को 60 जोनों में बांटकर समतल ग्रिड पर मीटर में निर्देशांक व्यक्त करती है। विस्तृत गाइड: <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">UTM निर्देशांक और डेटम</a>।`
      },
      {
        question: "MGRS सैन्य ग्रिड प्रणाली क्या है?",
        answer: "<strong>MGRS</strong> नाटो सेनाओं द्वारा उपयोग किया जाने वाला ग्रिड सिस्टम है जो UTM पर आधारित 100 किमी के ब्लॉक बनाता है।"
      },
      {
        question: "Plus Code और Geohash क्या होते हैं?",
        answer: "ये अक्षरों और संख्याओं के संक्षिप्त कोड होते हैं जो बिना सड़क पते वाले क्षेत्रों में सटीक डिजिटल पता प्रदान करते हैं।"
      },
      {
        question: "मीटर स्तर की शुद्धता के लिए कितने दशमलव चाहिए?",
        answer: "4 दशमलव से ~11 मीटर, <strong>5 दशमलव से ~1.1 मीटर</strong> और 6 दशमलव से ~11 सेंटीमीटर की सटीकता मिलती है।"
      },
      {
        question: "बदले हुए निर्देशांकों को नक्शे या पते पर कैसे देखें?",
        answer: `नक्शे पर देखने के लिए <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">अक्षांश और देशांतर खोजक</a> और पते के लिए <a href="${getLocalizedPath('/tools/address-finder/', l)}">सड़क पता खोजक</a> देखें।`
      }
    ],
    id: (l) => [
      {
        question: "Bagaimana cara mengubah DMS ke Derajat Desimal (DD)?",
        answer: `Gunakan rumus: <code>Derajat Desimal = Derajat + (Menit / 60) + (Detik / 3600)</code>. Di belahan Selatan atau Barat hasilnya negatif. Baca ulasannya di <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Derajat Desimal vs DMS</a>.`
      },
      {
        question: "Apa itu proyeksi UTM dan bagaimana fungsinya?",
        answer: `Sistem <strong>UTM</strong> membagi bumi menjadi 60 zona bujur selebar 6 derajat dan memetakan koordinat dalam satuan meter (Easting & Northing). Baca selengkapnya di <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Koordinat UTM & Datum Geodesi</a>.`
      },
      {
        question: "Apa itu sistem militer MGRS?",
        answer: "<strong>MGRS</strong> adalah standar militer NATO yang diturunkan dari proyeksi UTM, mengidentifikasi bujur sangkar 100.000 meter dengan kode alfanumerik."
      },
      {
        question: "Apa fungsi Google Plus Code dan Geohash?",
        answer: "Keduanya adalah kode pengenal spasial ringkas yang berfungsi sebagai alamat terbuka di area terpencil tanpa nama jalan resmi."
      },
      {
        question: "Berapa angka desimal yang dibutuhkan untuk akurasi meter?",
        answer: "4 desimal memberikan presisi ~11 meter, <strong>5 desimal mencapai ~1,1 meter</strong>, dan 6 desimal mencapai ~11 sentimeter."
      },
      {
        question: "Bagaimana cara melihat koordinat pada peta atau memeriksa alamatnya?",
        answer: `Gunakan <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Pencari Lintang dan Bujur</a> untuk melihat pin peta atau <a href="${getLocalizedPath('/tools/address-finder/', l)}">Pencari Alamat</a> untuk menemukan alamat jalan.`
      }
    ],
    ja: (l) => [
      {
        question: "度分秒（DMS）を十進度（DD）に変換するにはどうすればよいですか？",
        answer: `標準の計算式を使用します：<code>十進度 = 度 + (分 / 60) + (秒 / 3600)</code>。座標が南緯（South）または西経（West）の場合は -1 を掛けます。詳しい解説と変換例は<a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">十進度（DD）とDMSの比較</a>をご覧ください。`
      },
      {
        question: "ユニバーサル横メルカトル（UTM）とは何ですか？どのような仕組みですか？",
        answer: `<strong>UTM</strong>は地球を経度6度ごとに60のゾーンに分割し、平面の2D直交座標系へ投影する図法です。位置は東距（Easting）と北距（Northing）のメートル単位で表されます。詳しくは<a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">UTM座標と測地系ガイド</a>をご覧ください。`
      },
      {
        question: "MGRS（軍事グリッド参照システム）とは何ですか？",
        answer: "<strong>MGRS</strong>はUTMとUPSから派生したNATOの軍事座標標準です。グリッドゾーン識別子（例：<code>43R</code>）、100,000メートル四方の区画識別子（例：<code>XQ</code>）、それに続く数値の東距（Easting）と北距（Northing）で位置を表します。"
      },
      {
        question: "Google Plus CodesやGeohashとは何ですか？",
        answer: "Plus Codes（Open Location Code）とGeohashは、地球上のグリッド区画を表す短い英数字コードです。道路名や正式な郵便インフラが整備されていない地域でも共通の住所として機能します。"
      },
      {
        question: "メートル単位の精度を得るには小数点以下何桁必要ですか？",
        answer: "小数点以下4桁で約11メートルの分解能、<strong>5桁で約1.1メートル</strong>、6桁で約11センチメートルの分解能が得られます。"
      },
      {
        question: "変換後の座標を地図上で確認したり住所を調べたりするにはどうすればよいですか？",
        answer: `インタラクティブな地図上にピンを立てて確認するには<a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">緯度・経度ファインダー</a>を、実際の建物住所を調べるには<a href="${getLocalizedPath('/tools/address-finder/', l)}">住所ファインダー</a>をご利用ください。`
      }
    ],
    it: (l) => [
      {
        question: "Come converto i Gradi Minuti Secondi (DMS) in Gradi Decimali (DD)?",
        answer: `Usa la formula matematica standard: <code>Gradi Decimali = Gradi + (Minuti / 60) + (Secondi / 3600)</code>. Se la coordinata è Sud o Ovest, moltiplica per -1. Per una spiegazione dettagliata ed esempi di conversione, consulta <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Confronto Gradi Decimali vs DMS</a>.`
      },
      {
        question: "Che cos'è la proiezione Universal Transverse Mercator (UTM) e come funziona?",
        answer: `<strong>UTM</strong> proietta la Terra su un piano cartesiano 2D dividendo il globo in 60 fusi longitudinali di 6 gradi ciascuno. Le posizioni sono espresse in metri tramite coordinate Est (Easting) e Nord (Northing). Leggi la nostra guida completa su <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Coordinate UTM e Datum Geodetici</a>.`
      },
      {
        question: "Che cos'è il sistema MGRS (Military Grid Reference System)?",
        answer: "<strong>MGRS</strong> è lo standard militare NATO derivato da UTM e UPS. Esprime le posizioni con un designatore di zona di griglia (es. <code>43R</code>), l'identificativo di un quadrato di 100,000 metri (es. <code>XQ</code>) seguito dai valori numerici di Easting e Northing."
      },
      {
        question: "Cosa sono i Google Plus Codes e i Geohash?",
        answer: "Plus Codes (Open Location Code) e Geohash sono codici alfanumerici compatti che identificano quadrati di griglia sulla Terra. Offrono indirizzi universali in aree prive di nomi stradali o infrastrutture postali formali."
      },
      {
        question: "Quante cifre decimali sono richieste per una precisione al metro?",
        answer: "4 cifre decimali raggiungono ~11 metri di risoluzione; <strong>5 cifre decimali scendono a ~1,1 metri</strong>; e 6 cifre decimali raggiungono ~11 centimetri di risoluzione."
      },
      {
        question: "Come posso visualizzare le coordinate convertite su una mappa o trovare l'indirizzo?",
        answer: `Apri il nostro <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Trova Latitudine e Longitudine</a> per vedere il pin su una mappa interattiva oppure usa <a href="${getLocalizedPath('/tools/address-finder/', l)}">Trova Indirizzo</a> per risalire all'indirizzo fisico dell'edificio.`
      }
    ],
    ru: (l) => [
      {
        question: "Как перевести градусы, минуты, секунды (DMS) в десятичные градусы (DD)?",
        answer: `Используйте стандартную формулу: <code>Десятичные градусы = Градусы + (Минуты / 60) + (Секунды / 3600)</code>. Для южной широты и западной долготы умножьте результат на -1. Подробный разбор и примеры перевода приведены в статье <a href="${getLocalizedPath('/comparisons/decimal-degrees-vs-dms/', l)}">Сравнение десятичных градусов и DMS</a>.`
      },
      {
        question: "Что такое Универсальная поперечная проекция Меркатора (UTM) и как она работает?",
        answer: `<strong>UTM</strong> проецирует Землю на плоскую двумерную декартову плоскость, разделяя планету на 60 продольных зон по 6 градусов каждая. Положение задаётся в метрах с помощью координат Easting (восток) и Northing (север). Читайте наше подробное руководство <a href="${getLocalizedPath('/guides/utm-coordinates-and-datums/', l)}">Координаты UTM и геодезические датумы</a>.`
      },
      {
        question: "Что такое MGRS (Военная система координатной сетки)?",
        answer: "<strong>MGRS</strong> — это военный стандарт координат NATO, основанный на UTM и UPS. Положение записывается как обозначение зоны сетки (например, <code>43R</code>), код квадрата 100,000 метров (например, <code>XQ</code>) и числовые значения Easting и Northing."
      },
      {
        question: "Что такое Google Plus Codes и Geohash?",
        answer: "Plus Codes (Open Location Code) и Geohash — это компактные буквенно-цифровые коды, обозначающие квадраты сетки на поверхности Земли. Они служат универсальными адресами в местах без названий улиц и официальной почтовой системы."
      },
      {
        question: "Сколько знаков после запятой требуется для точности до метра?",
        answer: "4 знака после запятой дают точность ~11 метров; <strong>5 знаков — до ~1,1 метра</strong>; а 6 знаков обеспечивают разрешение до ~11 сантиметров."
      },
      {
        question: "Как посмотреть преобразованные координаты на карте или узнать адрес улицы?",
        answer: `Откройте <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Поиск широты и долготы</a>, чтобы увидеть метку на интерактивной карте, или используйте <a href="${getLocalizedPath('/tools/address-finder/', l)}">Поиск адреса</a> для определения физического адреса здания.`
      }
    ]
  },

  'elevation-finder': {
    en: (l) => [
      {
        question: "What is the difference between elevation and altitude?",
        answer: "<strong>Elevation</strong> refers to the vertical height of a physical ground location or landmark above mean sea level (MSL). <strong>Altitude</strong> describes the vertical distance of an airborne object (such as an airplane, drone, or weather balloon) above ground level (AGL) or above sea level (AMSL)."
      },
      {
        question: "How does this tool calculate elevation above sea level?",
        answer: "The tool queries digital elevation models derived from satellite radar topography (NASA SRTM) and open topographical datasets calibrated against the Earth Gravitational Model (EGM96) geoid for your exact latitude and longitude."
      },
      {
        question: "Why does smartphone GPS altitude differ from topographic map elevation?",
        answer: `Smartphone GNSS chips calculate height relative to the mathematical WGS 84 reference ellipsoid, which differs from mean sea level (orthometric height) by tens of meters due to gravitational undulation. Learn how satellite receivers work in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">How GPS Location Works</a>.`
      },
      {
        question: "How does elevation affect air pressure and boiling water?",
        answer: "As elevation increases, atmospheric air column weight decreases. Atmospheric pressure drops by approximately 12 hPa per 100 meters at lower elevations. Consequently, water boils at lower temperatures (for example, ~93°C at 2,000 meters altitude versus 100°C at sea level)."
      },
      {
        question: "How accurate is satellite radar elevation data?",
        answer: "SRTM satellite elevation data achieves vertical accuracy within <strong>5 to 10 meters</strong> across most populated continents. In extremely steep mountain cliffs, canyon edges, or dense rainforests, slight radar shadow variance may occur."
      },
      {
        question: "How can I measure the distance and slope between two elevations?",
        answer: `Retrieve the elevation for both locations, then use our <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Distance Calculator</a> to measure the horizontal ground distance and compute slope grade percentage.`
      }
    ],
    es: (l) => [
      {
        question: "¿Cuál es la diferencia entre elevación y altitud?",
        answer: "La <strong>elevación</strong> es la altura de un punto del terreno sobre el nivel medio del mar. La <strong>altitud</strong> es la distancia vertical de un objeto en vuelo (avión o dron) respecto al suelo o al mar."
      },
      {
        question: "¿Cómo calcula esta herramienta la elevación sobre el mar?",
        answer: "Consulta modelos digitales de terreno derivados de la misión de radar satelital NASA SRTM calibrados sobre el geoide gravimétrico terrestre EGM96."
      },
      {
        question: "¿Por qué la altitud del móvil difiere de la del mapa topográfico?",
        answer: `Los chips GPS miden alturas sobre el elipsoide matemático WGS 84, que puede discrepar decenas de metros respecto al nivel medio del mar. Vea los fundamentos en <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cómo funciona el GPS</a>.`
      },
      {
        question: "¿Cómo influye la altitud en la presión y el agua hirviendo?",
        answer: "A mayor altura, la presión atmosférica se reduce. Por ello el agua hierve a menor temperatura en las montañas (~93°C a 2.000 metros de altitud frente a 100°C al nivel del mar)."
      },
      {
        question: "¿Qué precisión tienen los datos topográficos satelitales?",
        answer: "El modelo SRTM ofrece una precisión vertical típica de <strong>5 a 10 metros</strong> en la inmensa mayoría de regiones continentales."
      },
      {
        question: "¿Cómo medir la distancia y desnivel entre dos cumbres?",
        answer: `Obtenga la elevación de ambos puntos y use nuestra <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distancia</a> para conocer la distancia horizontal y calcular la pendiente.`
      }
    ],
    fr: (l) => [
      {
        question: "Quelle est la différence entre élévation et altitude ?",
        answer: "L'<strong>élévation</strong> correspond à la hauteur d'un lieu physique au sol par rapport au niveau moyen de la mer. L'<strong>altitude</strong> mesure la hauteur d'un mobile dans les airs (avion, montgolfière) au-dessus du sol ou de la mer."
      },
      {
        question: "Comment l'altitude est-elle calculée par cet outil ?",
        answer: "L'outil interroge les modèles numériques de terrain de la mission radar SRTM de la NASA, calés sur le géoïde gravitationnel EGM96."
      },
      {
        question: "Pourquoi l'altitude GPS du smartphone diffère-t-elle de la carte IGN ?",
        answer: `Le récepteur GPS calcule une hauteur géométrique au-dessus de l'ellipsoïde WGS 84, différent du niveau de la mer réel de plusieurs mètres. Lisez <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Comment fonctionne le GPS</a>.`
      },
      {
        question: "Comment l'altitude affecte-t-elle la pression et l'ébullition de l'eau ?",
        answer: "En altitude, la colonne d'air pèse moins lourd : la pression baisse et l'eau bout à température plus basse (~93°C à 2 000 m contre 100°C au niveau de la mer)."
      },
      {
        question: "Quelle est la précision des mesures d'élévation ?",
        answer: "La justesse verticale des données SRTM est généralement comprise entre <strong>5 et 10 mètres</strong> sur les continents."
      },
      {
        question: "Comment mesurer le dénivelé et la distance entre deux points ?",
        answer: `Relevez l'élévation des deux repères et calculez la distance horizontale avec notre <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculateur de Distance</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Was ist der Unterschied zwischen Höhe über NN und Flughöhe?",
        answer: "Die <strong>Geländehöhe (Elevation)</strong> ist die Höhe eines Bodenpunkts über dem Meeresspiegel (Normalnull). Die <strong>Flughöhe (Altitude)</strong> beschreibt die Höhe eines fliegenden Objekts über Grund oder Meeresspiegel."
      },
      {
        question: "Wie berechnet das Tool die Geländehöhe?",
        answer: "Das Werkzeug nutzt digitale Höhenmodelle der NASA-SRTM-Radarmission, kalibriert auf das Schwerefeld-Geoid EGM96."
      },
      {
        question: "Warum weicht die GPS-Höhe des Smartphones von topografischen Karten ab?",
        answer: `GPS-Sensoren messen Höhen über dem mathematischen WGS-84-Ellipsoid, welches durch Geoidundulationen vom wahren Meeresspiegel abweicht. Details in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Wie GPS funktioniert</a>.`
      },
      {
        question: "Wie wirkt sich die Höhe auf Luftdruck und Siedepunkt aus?",
        answer: "Mit steigender Höhe sinkt der barometrische Luftdruck, weshalb Wasser im Hochgebirge bei niedrigeren Temperaturen kocht (~93°C auf 2.000 m Höhe)."
      },
      {
        question: "Wie genau sind die Höhendaten?",
        answer: "Die vertikale Genauigkeit der SRTM-Radardaten liegt in den meisten Gebieten bei <strong>5 bis 10 Metern</strong>."
      },
      {
        question: "Wie messe ich Distanz und Steigung zwischen zwei Punkten?",
        answer: `Bestimmen Sie die Höhe beider Punkte und nutzen Sie den <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Entfernungsrechner</a> für die Distanzmessung.`
      }
    ],
    pt: (l) => [
      {
        question: "Qual a diferença entre elevação e altitude?",
        answer: "A <strong>elevação</strong> mede a cota do terreno em relação ao nível médio do mar (MSL). A <strong>altitude</strong> mede a altura de um objeto aéreo (aeronave, drone) em relação à superfície ou ao mar."
      },
      {
        question: "Como a ferramenta calcula a elevação sobre o nível do mar?",
        answer: "Consulta modelos digitais de elevação derivados da missão de radar NASA SRTM calibrados no geoide EGM96."
      },
      {
        question: "Por que a altitude do GPS do celular difere das cartas topográficas?",
        answer: `O chip GNSS mede a altura sobre o elipsoide WGS 84, que apresenta ondulação em relação ao nível do mar verdadeiro. Veja em <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Como funciona o GPS</a>.`
      },
      {
        question: "Como a altitude afeta a pressão e a fervura da água?",
        answer: "Quanto maior a altitude, menor a pressão do ar, fazendo com que a água ferva a temperaturas mais baixas (~93°C a 2.000 metros de altitude)."
      },
      {
        question: "Qual a precisão dos dados de satélite?",
        answer: "O modelo SRTM atinge precisão vertical de <strong>5 a 10 metros</strong> na maior parte dos continentes."
      },
      {
        question: "Como medir a distância e desnível entre dois pontos?",
        answer: `Consulte a elevação de ambos e use a nossa <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calculadora de Distância</a> para calcular a distância e a inclinação da rota.`
      }
    ],
    hi: (l) => [
      {
        question: "एलिवेशन (Elevation) और अल्टीट्यूड (Altitude) में क्या अंतर है?",
        answer: "<strong>एलिवेशन</strong> ज़मीनी स्थान की समुद्र तल से ऊंचाई को कहते हैं। <strong>अल्टीट्यूड</strong> हवा में उड़ने वाली किसी वस्तु (जैसे विमान या ड्रोन) की ऊंचाई को दर्शाता है।"
      },
      {
        question: "यह टूल समुद्र तल से ऊंचाई की गणना कैसे करता है?",
        answer: "यह टूल नासा के SRTM सैटेलाइट रडार टोपोग्राफी मॉडल और EGM96 गुरुत्वाकर्षण डेटम से ऊंचाई डेटा प्राप्त करता है।"
      },
      {
        question: "फ़ोन की GPS ऊंचाई और टोपोग्राफिक मैप की ऊंचाई में अंतर क्यों होता है?",
        answer: `फ़ोन का GPS चिप गणितीय WGS 84 दीर्घवृत्त से ऊंचाई मापता है, जो वास्तविक समुद्र तल से कई मीटर अलग हो सकता है। पढ़ें <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPS कैसे काम करता है</a>।`
      },
      {
        question: "ऊंचाई का वायुदाब और पानी उबलने पर क्या प्रभाव पड़ता है?",
        answer: "ऊंचाई बढ़ने पर वायुमंडलीय दबाव घटता है, जिससे पानी कम तापमान पर उबलने लगता है (जैसे 2,000 मीटर पर ~93°C बनाम समुद्र तट पर 100°C)।"
      },
      {
        question: "सैटेलाइट ऊंचाई डेटा कितना सटीक होता है?",
        answer: "SRTM रडार मॉडल अधिकांश मैदानी और मध्यम इलाकों में <strong>5 से 10 मीटर</strong> की ऊर्ध्वाधर सटीकता देता है।"
      },
      {
        question: "दो स्थानों के बीच दूरी और ढलान कैसे नापें?",
        answer: `दोनों स्थानों की ऊंचाई नोट करें और क्षैतिज दूरी जानने के लिए हमारे <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">दूरी कैलकुलेटर</a> का उपयोग करें।`
      }
    ],
    id: (l) => [
      {
        question: "Apa perbedaan antara elevasi dan altitude?",
        answer: "<strong>Elevasi</strong> merujuk pada ketinggian titik daratan di atas permukaan laut rata-rata (MSL). <strong>Altitude</strong> mengukur ketinggian objek terbang (seperti pesawat atau drone) di atas tanah atau laut."
      },
      {
        question: "Bagaimana alat ini menghitung elevasi di atas permukaan laut?",
        answer: "Alat ini mengakses model elevasi digital dari misi radar satelit NASA SRTM yang diselaraskan dengan model geoid bumi EGM96."
      },
      {
        question: "Mengapa ketinggian GPS ponsel berbeda dari peta topografi resmi?",
        answer: `GPS ponsel mengukur ketinggian di atas elipsoid WGS 84, yang memiliki selisih undulasi geoid puluhan meter dari permukaan laut sebenarnya. Pelajari di <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cara Kerja GPS</a>.`
      },
      {
        question: "Bagaimana ketinggian memengaruhi tekanan udara dan titik didih air?",
        answer: "Semakin tinggi elevasi, semakin rendah tekanan udara. Akibatnya, air mendidih pada suhu lebih rendah (~93°C pada ketinggian 2.000 meter)."
      },
      {
        question: "Seberapa akurat data elevasi radar satelit ini?",
        answer: "Secara umum, data radar SRTM memiliki akurasi vertikal dalam kisaran <strong>5 hingga 10 meter</strong> di sebagian besar daratan bumi."
      },
      {
        question: "Bagaimana cara mengukur jarak dan selisih kemiringan antartitik?",
        answer: `Catat ketinggian kedua lokasi lalu gunakan <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Kalkulator Jarak</a> untuk menghitung jarak horizontal dan persentase tanjakan.`
      }
    ],
    ja: (l) => [
      {
        question: "標高（elevation）と高度（altitude）の違いは何ですか？",
        answer: "<strong>標高（Elevation）</strong>は、地上の地点やランドマークの平均海面（MSL）からの垂直高さを指します。<strong>高度（Altitude）</strong>は、航空機・ドローン・気象気球など空中の物体が対地（AGL）または平均海面（AMSL）からどれだけ高い位置にあるかを示します。"
      },
      {
        question: "このツールは海抜標高をどのように計算していますか？",
        answer: "このツールは、指定された緯度・経度に対して地球重力モデル（EGM96）のジオイドに校正された、衛星レーダー地形データ（NASA SRTM）およびオープン地形データ由来の数値標高モデル（DEM）を参照しています。"
      },
      {
        question: "スマートフォンのGPS高度が地形図の標高と異なるのはなぜですか？",
        answer: `スマートフォンのGNSSチップは数学的なWGS 84参照楕円体を基準に高さを計算するため、重力の起伏により平均海面（正標高）と数十メートルの差が生じます。衛星受信機の仕組みは<a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPSの仕組み</a>で解説しています。`
      },
      {
        question: "標高は気圧や水の沸点にどのように影響しますか？",
        answer: "標高が高くなると大気柱の重さが減少し、低高度域では100メートル上昇するごとに気圧が約12 hPa低下します。その結果、水はより低い温度で沸騰します（たとえば海面の100°Cに対し、標高2,000メートルでは約93°C）。"
      },
      {
        question: "衛星レーダーによる標高データはどのくらい正確ですか？",
        answer: "NASA SRTMなどの衛星標高データは、居住地域の大陸の大部分で<strong>5〜10メートル</strong>の垂直精度を達成しています。ただし極めて急峻な崖や峡谷の縁、密林地帯ではレーダーの影によるわずかな誤差が生じることがあります。"
      },
      {
        question: "2つの標高地点間の距離や勾配を測るにはどうすればよいですか？",
        answer: `両地点の標高を取得した後、<a href="${getLocalizedPath('/tools/distance-calculator/', l)}">距離計算ツール</a>で水平距離を測定することで、勾配率（%）を算出できます。`
      }
    ],
    it: (l) => [
      {
        question: "Qual è la differenza tra elevazione e altitudine?",
        answer: "Con <strong>elevazione</strong> si intende l'altezza verticale di un punto fisico al suolo o di un rilievo rispetto al livello medio del mare (MSL). Con <strong>altitudine</strong> si indica la distanza verticale di un oggetto in volo (come un aereo, un drone o un pallone meteorologico) rispetto al suolo (AGL) o al livello del mare (AMSL)."
      },
      {
        question: "Come calcola questo strumento l'altitudine sul livello del mare?",
        answer: "Lo strumento interroga modelli digitali di elevazione ricavati dalla topografia radar satellitare (NASA SRTM) e dataset topografici aperti calibrati rispetto al geoide Earth Gravitational Model (EGM96) per la tua esatta latitudine e longitudine."
      },
      {
        question: "Perché l'altitudine GPS dello smartphone differisce dalla quota sulle mappe topografiche?",
        answer: `I chip GNSS degli smartphone calcolano l'altezza rispetto all'ellissoide matematico di riferimento WGS 84, che si discosta dal livello medio del mare (quota ortometrica) di decine di metri a causa dell'ondulazione gravitazionale. Scopri come funzionano i ricevitori satellitari in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Come funziona il GPS</a>.`
      },
      {
        question: "In che modo l'altitudine influisce sulla pressione atmosferica e sull'ebollizione dell'acqua?",
        answer: "All'aumentare della quota diminuisce il peso della colonna d'aria atmosferica. La pressione scende di circa 12 hPa ogni 100 metri alle quote inferiori. Di conseguenza, l'acqua bolle a temperature più basse (ad esempio, ~93°C a 2,000 metri contro 100°C al livello del mare)."
      },
      {
        question: "Quanto sono precisi i dati di elevazione radar satellitare?",
        answer: "I dati satellitari SRTM raggiungono una precisione verticale compresa tra <strong>5 e 10 metri</strong> sulla maggior parte dei continenti abitati. In presenza di pareti rocciose molto ripide, bordi di canyon o foreste pluviali fitte possono verificarsi lievi variazioni dovute all'ombra radar."
      },
      {
        question: "Come posso misurare la distanza e la pendenza tra due quote?",
        answer: `Rileva la quota di entrambe le località, quindi utilizza il nostro <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Calcolatore di Distanza</a> per misurare la distanza orizzontale sul terreno e calcolare la percentuale di pendenza.`
      }
    ],
    ru: (l) => [
      {
        question: "В чём разница между высотой местности (elevation) и высотой полёта (altitude)?",
        answer: "<strong>Высота местности (Elevation)</strong> — это вертикальная высота точки на земле или ориентира относительно среднего уровня моря (MSL). <strong>Высота полёта (Altitude)</strong> описывает вертикальное расстояние воздушного объекта (самолёта, дрона или метеозонда) над поверхностью земли (AGL) или над уровнем моря (AMSL)."
      },
      {
        question: "Как этот инструмент вычисляет высоту над уровнем моря?",
        answer: "Инструмент обращается к цифровым моделям рельефа, созданным по данным спутниковой радарной топографии (NASA SRTM) и открытым топографическим базам, откалиброванным по геоиду Earth Gravitational Model (EGM96) для ваших точных широты и долготы."
      },
      {
        question: "Почему высота по GPS смартфона отличается от высоты на топографических картах?",
        answer: `GNSS-чипы смартфонов вычисляют высоту относительно математического эллипсоида WGS 84, который из-за гравитационных аномалий отличается от среднего уровня моря (ортометрической высоты) на десятки метров. Подробнее о работе спутниковых приёмников читайте в <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Как работает GPS</a>.`
      },
      {
        question: "Как высота влияет на атмосферное давление и температуру кипения воды?",
        answer: "С ростом высоты уменьшается масса воздушного столба. На небольших высотах атмосферное давление падает примерно на 12 hPa каждые 100 метров. Поэтому вода закипает при более низкой температуре (например, при ~93°C на высоте 2,000 метров против 100°C на уровне моря)."
      },
      {
        question: "Насколько точны спутниковые радарные данные о высоте?",
        answer: "Данные спутниковой съёмки SRTM обеспечивают вертикальную точность <strong>от 5 до 10 метров</strong> на большей части населённых континентов. На очень крутых горных склонах, краях каньонов и в густых тропических лесах возможны небольшие погрешности из-за радарной тени."
      },
      {
        question: "Как измерить расстояние и уклон между двумя высотными точками?",
        answer: `Определите высоту обеих точек, а затем используйте наш <a href="${getLocalizedPath('/tools/distance-calculator/', l)}">Калькулятор расстояний</a> для вычисления горизонтального расстояния и процента уклона.`
      }
    ]
  },

  'gps-accuracy': {
    en: (l) => [
      {
        question: "What does the GPS accuracy radius (in meters) mean?",
        answer: `The accuracy value reported by your device represents a <strong>95% circular error probable (CEP) confidence radius</strong>. If the tool reports ±4.2 meters, there is a 95% statistical likelihood that your true physical location lies within a circle of 4.2 meters around the pin. Learn how satellite constellations govern this in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">How GPS Works</a>.`
      },
      {
        question: "Why is GPS accuracy significantly worse indoors or in city centers?",
        answer: "GPS satellite signals are low-power microwave transmissions (~1.5 GHz) that cannot penetrate reinforced concrete, metal roofs, or dense building structures. In cities, signals bounce off glass facades (multipath reflection), causing receiver timing delays."
      },
      {
        question: "What is Dilution of Precision (HDOP/PDOP)?",
        answer: `<strong>Horizontal Dilution of Precision (HDOP)</strong> measures the geometric spread of visible satellites across the sky. When satellites are evenly distributed from horizon to zenith, HDOP is low (&lt; 1.5) and precision is highest. Check our <a href="${getLocalizedPath('/glossary/', l)}">Geospatial Glossary</a> for DOP definitions.`
      },
      {
        question: "What is the difference between single-band and dual-band (L1 + L5) GPS?",
        answer: "Older receivers use only the legacy L1 civilian frequency. Modern flagship smartphones feature dual-band GNSS (L1 + L5 frequencies), which enables the hardware to calculate and eliminate ionospheric signal delays, achieving sub-meter accuracy outdoors."
      },
      {
        question: "How can I improve my device's GPS accuracy right now?",
        answer: `Step outside with an unobstructed sky view, enable 'High Accuracy' in system settings, keep Wi-Fi enabled for Assisted GPS beaconing, and hold still for 30 seconds. Follow all actionable steps in our comprehensive guide: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">How to Improve GPS Accuracy</a>.`
      },
      {
        question: "How does GPS positioning differ from IP geolocation?",
        answer: `GPS relies on satellite atomic clocks for meter-level physical fixes. IP geolocation merely maps your internet router's network hub, which can be off by 10 to 50 kilometers. Compare both technologies in our guide to <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs IP Location</a>.`
      }
    ],
    es: (l) => [
      {
        question: "¿Qué significa el radio de precisión GPS en metros?",
        answer: `Indica un <strong>radio de confianza del 95%</strong> (CEP). Si marca ±4 metros, hay un 95% de probabilidad estadística de que su posición real se encuentre dentro de un círculo de 4 metros alrededor del punto. Lea <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cómo funciona el GPS</a>.`
      },
      {
        question: "¿Por qué la precisión empeora en interiores o ciudades con rascacielos?",
        answer: "Las ondas satelitales no atraviesan hormigón armado ni tejados metálicos. En calles estrechas, las señales rebotan en fachadas acristaladas (error por trayectos múltiples), retrasando la sincronización."
      },
      {
        question: "¿Qué es la dilución de la precisión (HDOP/PDOP)?",
        answer: `El <strong>HDOP</strong> mide la distribución geométrica de los satélites visibles en el cielo. Cuanto más repartidos estén en la bóveda celeste, menor es el valor (&lt; 1,5) y mayor la exactitud. Consulte nuestro <a href="${getLocalizedPath('/glossary/', l)}">Glosario de Geodesia</a>.`
      },
      {
        question: "¿Qué diferencia el GPS de doble frecuencia (L1 + L5)?",
        answer: "El GPS tradicional solo sintoniza la banda L1. Los teléfonos modernos con doble banda (L1 y L5) corrigen las interferencias de la ionosfera, logrando precisiones inferiores a un metro."
      },
      {
        question: "¿Cómo puedo mejorar la precisión de mi GPS ahora mismo?",
        answer: `Salga a cielo abierto, active el modo 'Alta Precisión' en ajustes del móvil y mantenga encendido el Wi-Fi para A-GPS. Siga el tutorial completo en <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Cómo mejorar la precisión GPS</a>.`
      },
      {
        question: "¿En qué se diferencia el GPS de la ubicación por dirección IP?",
        answer: `El GPS calcula su posición con satélites espaciales con margen métrico. La IP localiza el centro de red del proveedor, errando por decenas de kilómetros. Lea <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Ubicación IP</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Que signifie le rayon de précision GPS en mètres ?",
        answer: `Il exprime un <strong>rayon de confiance à 95 %</strong>. Si l'outil indique ±4 mètres, il y a 95 % de probabilité que votre position physique réelle se situe dans un cercle de 4 mètres. Découvrez les principes dans notre guide <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Comment fonctionne le GPS</a>.`
      },
      {
        question: "Pourquoi la précision baisse-t-elle en ville ou en intérieur ?",
        answer: "Les ondes radio des satellites ne traversent pas le béton armé. En ville, les signaux se réfléchissent sur les façades des immeubles (trajets multiples), faussant la mesure."
      },
      {
        question: "Qu'est-ce que la dilution de précision (HDOP) ?",
        answer: `L'<strong>HDOP</strong> mesure la répartition géométrique des satellites visibles dans le ciel. Plus les satellites sont dispersés, plus l'HDOP est faible (&lt; 1,5) et la mesure précise. Voir notre <a href="${getLocalizedPath('/glossary/', l)}">Glossaire Géodésique</a>.`
      },
      {
        question: "Quelle différence entre GPS simple et double fréquence (L1 + L5) ?",
        answer: "Le GPS classique n'utilise que la fréquence L1. Les téléphones récents à double bande (L1 + L5) éliminent les réfractions atmosphériques et atteignent une précision sous-métrique."
      },
      {
        question: "Comment améliorer la précision de mon GPS immédiatement ?",
        answer: `Placez-vous sous un ciel dégagé, activez la localisation haute précision et gardez le Wi-Fi actif pour l'A-GPS. Suivez nos conseils dans <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Comment améliorer la précision GPS</a>.`
      },
      {
        question: "Quelle différence entre GPS et géolocalisation IP ?",
        answer: `Le GPS relève votre position par satellites avec une justesse métrique. L'IP localise le centre serveur de votre fournisseur avec des kilomètres d'écart. Lisez <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Localisation IP</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Was bedeutet der Genauigkeitsradius in Metern?",
        answer: `Der Wert beziffert einen <strong>95%-Wahrscheinlichkeitsradius</strong> (CEP). Zeigt das Gerät ±4 Meter, befindet sich Ihr Standort mit 95%iger Sicherheit innerhalb dieses Umkreises. Mehr in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Wie GPS funktioniert</a>.`
      },
      {
        question: "Warum ist die Genauigkeit in Gebäuden oder Städten schlechter?",
        answer: "Satellitensignale werden durch Betonwände stark gedämpft. In Straßenschluchten reflektieren Glasfassaden die Funkwellen (Mehrwegeffekte), was Laufzeitfehler erzeugt."
      },
      {
        question: "Was bedeutet Dilution of Precision (HDOP)?",
        answer: `Der <strong>HDOP-Wert</strong> beschreibt die geometrische Verteilung der empfangbaren Satelliten am Himmel. Je weiter sie auseinanderstehen, desto geringer ist der HDOP (&lt; 1,5) und desto höher die Präzision. Siehe unser <a href="${getLocalizedPath('/glossary/', l)}">Geodaten-Glossar</a>.`
      },
      {
        question: "Was ist der Vorteil von Dual-Frequency-GPS (L1 + L5)?",
        answer: "Herkömmliche Geräte empfangen nur das L1-Signal. Moderne Dual-Band-Smartphones nutzen L1 und L5 gleichzeitig, um ionosphärische Verzögerungen zu korrigieren."
      },
      {
        question: "Wie kann ich die GPS-Genauigkeit sofort verbessern?",
        answer: `Gehen Sie ins Freie, aktivieren Sie 'Hohe Genauigkeit' in den Geräteeinstellungen und lassen Sie WLAN für A-GPS eingeschaltet. Anleitung: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">GPS-Genauigkeit verbessern</a>.`
      },
      {
        question: "Wie unterscheidet sich GPS von der IP-Ortung?",
        answer: `GPS liefert metergeneue Satellitenkoordinaten. Die IP-Ortung zeigt lediglich den Serverstandort des Internetanbieters mit Kilometern Abweichung. Vergleich: <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs. IP-Standort</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "O que significa o raio de precisão em metros?",
        answer: `Representa um <strong>raio de confiança probabilística de 95%</strong> (CEP). Um valor de ±4 metros significa 95% de certeza estatística de que você está dentro desse círculo. Leia <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Como funciona o GPS</a>.`
      },
      {
        question: "Por que a precisão cai dentro de prédios ou centros urbanos?",
        answer: "As ondas de satélite não cruzam lajes de concreto. Entre arranha-céus, os sinais sofrem reflexão nas fachadas (multicaminho), gerando atrasos de sincronização."
      },
      {
        question: "O que é Diluição de Precisão (HDOP)?",
        answer: `O <strong>HDOP</strong> mede a dispersão geométrica dos satélites visíveis. Quanto mais espalhados pelo céu, menor o valor (&lt; 1,5) e maior a estabilidade. Consulte o nosso <a href="${getLocalizedPath('/glossary/', l)}">Glossário de Geodésia</a>.`
      },
      {
        question: "Qual a vantagem do GPS de dupla frequência (L1 + L5)?",
        answer: "Aparelhos com tecnologia GNSS de frequência dupla (L1 e L5) conseguem neutralizar distorções da atmosfera, atingindo precisão submétrica ao ar livre."
      },
      {
        question: "Como melhorar a precisão do GPS agora mesmo?",
        answer: `Vá para um local ao ar livre, ative o modo 'Alta Precisão' nas configurações do celular e mantenha o Wi-Fi ligado para o A-GPS. Confira o guia: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Como melhorar a precisão do GPS</a>.`
      },
      {
        question: "Qual a diferença entre GPS e localização por IP?",
        answer: `O GPS capta dados orbitais diretos com precisão métrica. A localização por IP mapeia o roteador do provedor com vários quilômetros de margem. Leia <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Localização IP</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "मीटर में GPS सटीकता दायरे का क्या अर्थ है?",
        answer: `यह <strong>95% विश्वास अंतराल (Confidence Radius)</strong> दर्शाता है। यदि दायरा ±4 मीटर है, तो 95% संभावना है कि आप उस 4 मीटर के दायरे में ही मौजूद हैं। पढ़ें <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPS कैसे काम करता है</a>।`
      },
      {
        question: "कमरे के भीतर या ऊँची इमारतों में सटीकता क्यों कम हो जाती है?",
        answer: "सैटेलाइट तरंगें कंक्रीट की दीवारों को पार नहीं कर पातीं। शहरों में इमारतें सिग्नलों को परावर्तित (Multipath reflection) करती हैं, जिससे रिसीवर की गणना में देरी होती है।"
      },
      {
        question: "HDOP (Dilution of Precision) क्या है?",
        answer: `<strong>HDOP</strong> आकाश में दिखाई देने वाले सैटेलाइटों के ज्यामितीय फैलाव को मापता है। सैटेलाइट जितने फैले होंगे, HDOP उतना कम (&lt; 1.5) और सटीकता उतनी ही अधिक होगी। विवरण हमारे <a href="${getLocalizedPath('/glossary/', l)}">ग्लोसरी</a> में देखें।`
      },
      {
        question: "ड्यूल-बैंड (L1 + L5) GPS के क्या लाभ हैं?",
        answer: "ड्यूल-बैंड GPS तकनीक दोनों आवृत्तियों से सिग्नल लेकर वायुमंडलीय त्रुटियों को समाप्त करती है, जिससे 1 मीटर से भी कम का सटीक दायरा मिलता है।"
      },
      {
        question: "GPS सटीकता को तुरंत कैसे सुधारें?",
        answer: `खुले आसमान के नीचे जाएं, फ़ोन में 'हाई एक्यूरेसी' मोड चालू करें और Wi-Fi ऑन रखें। हमारा ट्यूटोरियल पढ़ें: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">GPS सटीकता कैसे बढ़ाएं</a>।`
      },
      {
        question: "GPS और IP लोकेशन में क्या मुख्य अंतर है?",
        answer: `GPS सीधे सैटेलाइट से मीटर स्तर की वास्तविक स्थिति लेता है, जबकि IP लोकेशन इंटरनेट केंद्र से कई किलोमीटर दूर हो सकती है। पढ़ें <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS बनाम IP लोकेशन</a>।`
      }
    ],
    id: (l) => [
      {
        question: "Apa arti radius akurasi GPS dalam meter?",
        answer: `Angka tersebut menunjukkan <strong>radius keyakinan statistik 95%</strong> (CEP). Jika tertulis ±4 meter, artinya 95% kemungkinan posisi fisik Anda berada dalam lingkaran 4 meter tersebut. Pelajari di <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Cara Kerja GPS</a>.`
      },
      {
        question: "Mengapa akurasi GPS menurun drastis di dalam ruangan atau pusat kota?",
        answer: "Sinyal radio satelit tidak dapat menembus struktur beton tebal. Di area gedung pencakar langit, sinyal memantul pada dinding kaca (multipath) sehingga mengacaukan perhitungan waktu tiba sinyal."
      },
      {
        question: "Apa itu Dilution of Precision (HDOP)?",
        answer: `<strong>HDOP</strong> mengukur sebaran geometris satelit di langit. Semakin merata posisi satelit di cakrawala, semakin rendah nilai HDOP (&lt; 1,5) dan semakin tinggi ketepatan posisinya. Lihat <a href="${getLocalizedPath('/glossary/', l)}">Glosarium Geodesi</a>.`
      },
      {
        question: "Apa keunggulan GPS frekuensi ganda (L1 + L5)?",
        answer: "Ponsel dengan GNSS dual-band menerima sinyal L1 dan L5 sekaligus untuk mengeliminasi distorsi ionosfer, menghasilkan akurasi hingga di bawah 1 meter di ruang terbuka."
      },
      {
        question: "Bagaimana cara meningkatkan akurasi GPS ponsel sekarang?",
        answer: `Keluarlah ke ruang terbuka dengan langit cerah, nyalakan mode 'Akurasi Tinggi' di pengaturan lokasi, dan aktifkan Wi-Fi untuk A-GPS. Ikuti panduan kami: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Cara Meningkatkan Akurasi GPS</a>.`
      },
      {
        question: "Apa perbedaan antara akurasi GPS dan geolokasi IP?",
        answer: `GPS terhubung langsung ke konstelasi satelit dengan presisi meter. Sedangkan lokasi IP memetakan server ISP Anda yang bisa meleset berkilo-kilo meter. Baca ulasan di <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Lokasi IP</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "GPS精度半径（メートル単位）とは何を意味しますか？",
        answer: `端末が報告する精度値は<strong>95%確率円誤差（CEP）の信頼半径</strong>を表します。たとえば「±4.2メートル」と表示された場合、実際の物理的位置がピンの周囲4.2メートルの円内に存在する確率が統計的に95%であることを意味します。衛星コンステレーションの仕組みは<a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">GPSの仕組み</a>で解説しています。`
      },
      {
        question: "屋内や都市中心部でGPS精度が大幅に悪化するのはなぜですか？",
        answer: "GPS衛星信号は微弱なマイクロ波送信（約1.5 GHz）であり、鉄筋コンクリート、金属屋根、密集した建物構造を通り抜けられません。都市部では信号がガラス壁面で反射（マルチパス反射）し、受信機のタイミング遅延を引き起こします。"
      },
      {
        question: "精度低下率（HDOP/PDOP）とは何ですか？",
        answer: `<strong>水平精度低下率（HDOP）</strong>は、空に見える衛星の幾何学的な広がりを測る指標です。衛星が地平線から天頂まで均等に配置されているとHDOPは低く（&lt; 1.5）、測位精度が最も高くなります。DOPの定義は<a href="${getLocalizedPath('/glossary/', l)}">地理空間用語集</a>でご確認ください。`
      },
      {
        question: "シングルバンドGPSとデュアルバンド（L1 + L5）GPSの違いは何ですか？",
        answer: "古い受信機は従来のL1民間周波数のみを使用します。最新のフラッグシップスマートフォンはデュアルバンドGNSS（L1 + L5周波数）に対応しており、電離層による信号遅延を計算して除去できるため、屋外でサブメートル級の精度を実現します。"
      },
      {
        question: "今すぐ端末のGPS精度を高めるにはどうすればよいですか？",
        answer: `空が開けた屋外に出て、システム設定で「高精度」を有効にし、Assisted GPSの補助測位のためにWi-Fiをオンにしたまま30秒ほど静止してください。具体的な改善手順は<a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">GPS精度を改善する方法</a>をご覧ください。`
      },
      {
        question: "GPS測位はIPジオロケーションとどのように異なりますか？",
        answer: `GPSは衛星の原子時計を使ってメートル単位の物理的位置を特定します。一方、IPジオロケーションはインターネットルーターのネットワーク拠点を参照するだけのため、10〜50キロメートルほどずれることがあります。両技術の比較は<a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPSとIP位置情報の比較</a>をご覧ください。`
      }
    ],
    it: (l) => [
      {
        question: "Cosa significa il raggio di precisione GPS (in metri)?",
        answer: `Il valore di precisione riportato dal dispositivo rappresenta un <strong>raggio di confidenza del 95% dell'errore circolare probabile (CEP)</strong>. Se lo strumento indica ±4.2 metri, esiste il 95% di probabilità statistica che la tua reale posizione fisica si trovi entro un cerchio di 4.2 metri attorno al pin. Scopri come le costellazioni satellitari influenzano questo valore in <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Come funziona il GPS</a>.`
      },
      {
        question: "Perché la precisione GPS è molto peggiore al chiuso o nei centri urbani?",
        answer: "I segnali satellitari GPS sono trasmissioni a microonde a bassa potenza (~1.5 GHz) che non riescono a penetrare il cemento armato, i tetti metallici o le strutture edilizie dense. Nelle città i segnali rimbalzano sulle facciate in vetro (riflessione multipath), causando ritardi di temporizzazione nel ricevitore."
      },
      {
        question: "Che cos'è la Diluizione della Precisione (HDOP/PDOP)?",
        answer: `La <strong>Diluizione Orizzontale della Precisione (HDOP)</strong> misura la distribuzione geometrica dei satelliti visibili nel cielo. Quando i satelliti sono distribuiti uniformemente dall'orizzonte allo zenit, l'HDOP è basso (&lt; 1.5) e la precisione è massima. Consulta il nostro <a href="${getLocalizedPath('/glossary/', l)}">Glossario Geospaziale</a> per le definizioni di DOP.`
      },
      {
        question: "Qual è la differenza tra GPS a banda singola e doppia banda (L1 + L5)?",
        answer: "I ricevitori più vecchi utilizzano solo la storica frequenza civile L1. I moderni smartphone di fascia alta integrano GNSS a doppia banda (frequenze L1 + L5), che consente all'hardware di calcolare ed eliminare i ritardi ionosferici del segnale, raggiungendo una precisione inferiore al metro all'aperto."
      },
      {
        question: "Come posso migliorare subito la precisione GPS del mio dispositivo?",
        answer: `Esci all'aperto con visuale libera sul cielo, attiva 'Alta precisione' nelle impostazioni di sistema, mantieni il Wi-Fi acceso per il supporto Assisted GPS e resta fermo per 30 secondi. Segui tutti i passaggi pratici nella nostra guida completa: <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Come migliorare la precisione GPS</a>.`
      },
      {
        question: "In cosa differisce il posizionamento GPS dalla geolocalizzazione IP?",
        answer: `Il GPS si affida agli orologi atomici dei satelliti per rilevamenti fisici al metro. La geolocalizzazione IP mappa semplicemente il nodo di rete del tuo router internet, con uno scarto che può andare da 10 a 50 chilometri. Confronta entrambe le tecnologie nella guida <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS vs Posizione IP</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Что означает радиус точности GPS (в метрах)?",
        answer: `Значение точности, передаваемое вашим устройством, представляет собой <strong>доверительный радиус вероятной круговой ошибки (CEP) 95%</strong>. Если инструмент показывает ±4.2 метра, это означает, что с вероятностью 95% ваше фактическое местоположение находится в пределах круга радиусом 4.2 метра вокруг метки. О том, как на это влияют спутниковые группировки, читайте в <a href="${getLocalizedPath('/guides/how-gps-location-works/', l)}">Как работает GPS</a>.`
      },
      {
        question: "Почему точность GPS значительно хуже в помещениях и в центре города?",
        answer: "Спутниковые сигналы GPS — это маломощное микроволновое излучение (~1.5 GHz), которое не проходит сквозь железобетон, металлические крыши и плотную застройку. В городах сигналы отражаются от стеклянных фасадов (многолучевое отражение), вызывая задержки расчёта времени в приёмнике."
      },
      {
        question: "Что такое геометрический фактор снижения точности (HDOP/PDOP)?",
        answer: `<strong>Горизонтальное снижение точности (HDOP)</strong> измеряет геометрический разброс видимых спутников по небу. Когда спутники равномерно распределены от горизонта до зенита, HDOP низок (&lt; 1.5), а точность максимальна. Определения DOP смотрите в нашем <a href="${getLocalizedPath('/glossary/', l)}">Геопространственном глоссарии</a>.`
      },
      {
        question: "В чём разница между однодиапазонным и двухдиапазонным (L1 + L5) GPS?",
        answer: "Более старые приёмники используют только классическую гражданскую частоту L1. Современные флагманские смартфоны поддерживают двухдиапазонный GNSS (частоты L1 + L5), что позволяет вычислять и устранять ионосферные задержки сигнала и достигать субметровой точности на открытом воздухе."
      },
      {
        question: "Как прямо сейчас улучшить точность GPS на моём устройстве?",
        answer: `Выйдите на открытое место с хорошим обзором неба, включите режим «Высокая точность» в настройках системы, оставьте Wi-Fi включённым для работы Assisted GPS и постойте неподвижно 30 секунд. Все практические рекомендации собраны в руководстве <a href="${getLocalizedPath('/guides/improve-gps-accuracy/', l)}">Как улучшить точность GPS</a>.`
      },
      {
        question: "Чем GPS-позиционирование отличается от геолокации по IP?",
        answer: `GPS опирается на атомные часы спутников и даёт физическую точность до метра. Геолокация по IP лишь определяет сетевой узел вашего интернет-провайдера, что может давать погрешность от 10 до 50 километров. Сравните обе технологии в статье <a href="${getLocalizedPath('/comparisons/gps-vs-ip-location/', l)}">GPS против геолокации по IP</a>.`
      }
    ]
  },

  'location-qr-code': {
    en: (l) => [
      {
        question: "Which map format should I choose for my Location QR Code?",
        answer: "<strong>Google Maps</strong> is ideal for general public sharing as it opens seamlessly in Android and iOS web browsers. <strong>Apple Maps</strong> is perfect for iPhone-centric audiences. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) is an open international standard (RFC 5870) that prompts the user's operating system to launch their default navigation app (Google Maps, Apple Maps, OsmAnd, or Waze)."
      },
      {
        question: "Does scanning a location QR code require an active internet connection?",
        answer: "If the QR code contains a <strong>Geo URI</strong> (<code>geo:lat,lng</code>), offline navigation apps with pre-downloaded maps (such as OsmAnd, Organic Maps, or saved Google Maps areas) can navigate without cellular data. Standard web URLs require an internet connection to load online map tiles."
      },
      {
        question: "What are best practices for printing a Location QR Code?",
        answer: "Print at a minimum size of <strong>2 x 2 cm (0.8 x 0.8 inches)</strong> for close handheld scanning, or at least 10 x 10 cm for storefront posters. Maintain strong contrast (black code on clean white paper) and ensure quiet zone borders around the matrix."
      },
      {
        question: "Is any personal data, analytics, or tracking embedded in the QR code?",
        answer: `None. The generated QR code contains solely the static geographic URI or map URL. It contains no tracking pixels, redirect intermediaries, or user identifiers. Read our <a href="${getLocalizedPath('/privacy/', l)}">Privacy Policy</a>.`
      },
      {
        question: "How can I share my real-time GPS coordinates directly without a QR code?",
        answer: `You can copy exact coordinates using our <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">GPS Coordinates Finder</a> or create an instant mobile sharing link via our <a href="${getLocalizedPath('/share-location/', l)}">Share Location Tool</a>.`
      },
      {
        question: "How do I find the latitude and longitude coordinates to encode?",
        answer: `You can use our <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Latitude Longitude Finder</a> to click anywhere on an interactive world map, or look up a physical street address with our <a href="${getLocalizedPath('/tools/address-finder/', l)}">Address Finder</a>.`
      }
    ],
    es: (l) => [
      {
        question: "¿Qué formato debo elegir para mi código QR de ubicación?",
        answer: "<strong>Google Maps</strong> es el más versátil en Android e iOS. <strong>Apple Maps</strong> abre navegación directa en iPhone. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) es un estándar abierto que permite al usuario abrir su aplicación de navegación preferida."
      },
      {
        question: "¿Se necesita conexión a internet para escanear y abrir el código?",
        answer: "Con el formato <strong>Geo URI</strong>, aplicaciones con mapas descargados (como OsmAnd o mapas guardados sin conexión) funcionan sin internet. Los enlaces web requieren datos móviles para cargar el callejero."
      },
      {
        question: "¿Cuáles son las recomendaciones para imprimir el código QR?",
        answer: "Imprima con un tamaño mínimo de <strong>2 x 2 cm</strong> para lectura cercana. Asegure alto contraste (negro sobre blanco) y conserve un margen blanco limpio alrededor."
      },
      {
        question: "¿Se incluye algún rastreo o dato personal en el código?",
        answer: `Ninguno. El código QR contiene únicamente el texto de las coordenadas o el enlace geográfico estático, sin intermediarios ni analítica de seguimiento. Vea nuestra <a href="${getLocalizedPath('/privacy/', l)}">Política de Privacidad</a>.`
      },
      {
        question: "¿Cómo compartir coordenadas directamente sin código QR?",
        answer: `Puede copiar sus números en el <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Buscador de Coordenadas GPS</a> o generar un enlace en <a href="${getLocalizedPath('/share-location/', l)}">Compartir Ubicación</a>.`
      },
      {
        question: "¿Cómo localizar las coordenadas exactas que deseo codificar?",
        answer: `Haga clic en el mapa del <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Buscador de Latitud y Longitud</a> o consulte una dirección en el <a href="${getLocalizedPath('/tools/address-finder/', l)}">Buscador de Dirección</a>.`
      }
    ],
    fr: (l) => [
      {
        question: "Quel format cartographique choisir pour le QR Code ?",
        answer: "<strong>Google Maps</strong> est universel pour le grand public. <strong>Apple Maps</strong> s'ouvre directement sur iPhone. Le format <strong>Geo URI</strong> (<code>geo:lat,lng</code>) est un standard ouvert (RFC 5870) qui laisse le smartphone ouvrir l'application GPS de son choix."
      },
      {
        question: "L'ouverture du QR Code nécessite-t-elle une connexion internet ?",
        answer: "Avec le protocole <strong>Geo URI</strong>, les applications hors-ligne (comme OsmAnd ou cartes enregistrées) fonctionnent sans réseau. Les liens web classiques nécessitent une connexion internet."
      },
      {
        question: "Quelles sont les bonnes pratiques d'impression du QR Code ?",
        answer: "Imprimez à une taille minimale de <strong>2 x 2 cm</strong> pour une lecture facile à la main. Garantissez un contraste noir sur blanc net sans reflets."
      },
      {
        question: "Le code QR contient-il des traceurs ou données personnelles ?",
        answer: `Aucun. Le QR code ne stocke que la chaîne de coordonnées géographiques ou l'URL statique, sans traceur ni redirection. Consultez notre <a href="${getLocalizedPath('/privacy/', l)}">Politique de Confidentialité</a>.`
      },
      {
        question: "Comment partager mes coordonnées sans passer par un QR Code ?",
        answer: `Copiez vos données via le <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Détecteur de Coordonnées GPS</a> ou créez un lien direct sur <a href="${getLocalizedPath('/share-location/', l)}">Partager Ma Position</a>.`
      },
      {
        question: "Comment identifier les coordonnées précises à encoder ?",
        answer: `Pointez sur la carte avec le <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Traceur de Latitude et Longitude</a> ou saisissez une adresse dans le <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localisateur d'Adresse</a>.`
      }
    ],
    de: (l) => [
      {
        question: "Welches Format sollte ich für den Standort-QR-Code wählen?",
        answer: "<strong>Google Maps</strong> eignet sich universell für Web-Nutzer. <strong>Apple Maps</strong> öffnet die native Karten-App auf iPhones. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) ist ein offener RFC-Standard, der die bevorzugte Navigations-App des Nutzers startet."
      },
      {
        question: "Wird zum Scannen eine Internetverbindung benötigt?",
        answer: "Bei Nutzung einer <strong>Geo URI</strong> können Offline-Navigations-Apps (wie OsmAnd oder vorab geladene Karten) den Wegpunkt völlig ohne Internet öffnen. Weblinks erfordern Datenempfang."
      },
      {
        question: "Was ist beim Drucken des QR-Codes zu beachten?",
        answer: "Mindestgröße von <strong>2 x 2 cm</strong> für Handzettel oder 10 x 10 cm für Aushänge. Auf hohen Kontrast (schwarz auf weiß) und ausreichend weiße Randabstände achten."
      },
      {
        question: "Werden Tracking-Daten oder persönliche Infos codiert?",
        answer: `Nein. Der generierte Code enthält ausschließlich die reine Geokoordinaten-URI ohne Weiterleitungen oder Analyseskripte. Siehe unsere <a href="${getLocalizedPath('/privacy/', l)}">Datenschutzerklärung</a>.`
      },
      {
        question: "Wie kann ich Koordinaten ohne QR-Code versenden?",
        answer: `Kopieren Sie Zahlenwerte im <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">GPS-Koordinaten-Finder</a> oder erstellen Sie einen Link unter <a href="${getLocalizedPath('/share-location/', l)}">Standort Teilen</a>.`
      },
      {
        question: "Wie finde ich die passenden Koordinaten für den Code?",
        answer: `Klicken Sie auf die Karte im <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Breiten- und Längengrad-Finder</a> oder nutzen Sie den <a href="${getLocalizedPath('/tools/address-finder/', l)}">Adressen-Finder</a>.`
      }
    ],
    pt: (l) => [
      {
        question: "Qual formato de mapa devo escolher para o QR Code?",
        answer: "<strong>Google Maps</strong> é compatível com todos os navegadores. <strong>Apple Maps</strong> abre direto no iOS. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) é um padrão aberto que aciona o aplicativo de mapas instalado no aparelho."
      },
      {
        question: "É preciso internet para ler e abrir o QR Code?",
        answer: "Com o formato <strong>Geo URI</strong>, aplicativos com mapas baixados offline abrem o ponto sem consumir dados. Links web necessitam de internet para carregar o mapa."
      },
      {
        question: "Quais as orientações para impressão do código?",
        answer: "Imprima com tamanho mínimo de <strong>2 x 2 cm</strong> para leitura em folhetos ou cartões. Mantenha fundo branco com alto contraste."
      },
      {
        question: "Existe algum rastreador embutido no código gerado?",
        answer: `Nenhum. O QR Code contém unicamente as coordenadas ou o endereço web estático, sem pixels de rastreamento. Consulte nossa <a href="${getLocalizedPath('/privacy/', l)}">Política de Privacidade</a>.`
      },
      {
        question: "Como compartilhar coordenadas diretamente sem QR Code?",
        answer: `Copie os números no <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Buscador de Coordenadas GPS</a> ou envie o link por <a href="${getLocalizedPath('/share-location/', l)}">Compartilhar Localização</a>.`
      },
      {
        question: "Como descobrir as coordenadas exatas para gerar o código?",
        answer: `Clique no mapa do <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Localizador de Latitude e Longitude</a> ou resolva o logradouro no <a href="${getLocalizedPath('/tools/address-finder/', l)}">Localizador de Endereço</a>.`
      }
    ],
    hi: (l) => [
      {
        question: "लोकेशन QR कोड के लिए कौन सा मैप प्रारूप चुनें?",
        answer: "<strong>गूगल मैप्स</strong> एंड्रॉइड और आईफोन दोनों पर आसानी से खुलता है। <strong>एप्पल मैप्स</strong> आईफोन के लिए आदर्श है। <strong>Geo URI</strong> (<code>geo:lat,lng</code>) एक खुला मानक है जो फ़ोन में मौजूद पसंदीदा मैप ऐप को खोलता है।"
      },
      {
        question: "क्या QR कोड स्कैन करने के लिए इंटरनेट कनेक्शन आवश्यक है?",
        answer: "यदि QR कोड में <strong>Geo URI</strong> है, तो ऑफ़लाइन मैप ऐप्स बिना इंटरनेट के भी रास्ता दिखा सकते हैं। वेब लिंक वाले कोड के लिए डेटा कनेक्शन चाहिए।"
      },
      {
        question: "लोकेशन QR कोड प्रिंट करने के सर्वोत्तम नियम क्या हैं?",
        answer: "न्यूनतम <strong>2 x 2 सेमी</strong> के आकार में प्रिंट करें। सफ़ेद पृष्ठभूमि पर गहरा काला रंग रखें ताकि स्कैनर तुरंत पढ़ सके।"
      },
      {
        question: "क्या QR कोड में कोई ट्रैकिंग या निजी डेटा होता है?",
        answer: `बिल्कुल नहीं। यह केवल सार्वजनिक निर्देशांक या मैप लिंक को एनकोड करता है। इसमें कोई ट्रैकिंग कोड नहीं होता। हमारी <a href="${getLocalizedPath('/privacy/', l)}">गोपनीयता नीति</a> पढ़ें।`
      },
      {
        question: "बिना QR कोड के लोकेशन कैसे शेयर करें?",
        answer: `सीधे निर्देशांक कॉपी करने के लिए <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">GPS निर्देशांक खोजक</a> या लिंक भेजने के लिए <a href="${getLocalizedPath('/share-location/', l)}">लोकेशन साझा करें</a> देखें।`
      },
      {
        question: "कोड बनाने के लिए सटीक निर्देशांक कैसे खोजें?",
        answer: `नक्शे पर क्लिक करने के लिए <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">अक्षांश और देशांतर खोजक</a> और सड़क पते के लिए <a href="${getLocalizedPath('/tools/address-finder/', l)}">सड़क पता खोजक</a> का उपयोग करें।`
      }
    ],
    id: (l) => [
      {
        question: "Format peta apa yang paling sesuai untuk QR Code lokasi saya?",
        answer: "<strong>Google Maps</strong> sangat ramah bagi pengguna Android dan web. <strong>Apple Maps</strong> langsung membuka peta bawaan iPhone. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) adalah standar terbuka yang memberi opsi kepada pengguna untuk memilih aplikasi peta favorit mereka."
      },
      {
        question: "Apakah memindai QR Code membutuhkan kuota internet?",
        answer: "Jika menggunakan format <strong>Geo URI</strong>, aplikasi navigasi offline dapat langsung membuka titik koordinat tanpa sambungan internet. Tautan web biasa membutuhkan kuota data."
      },
      {
        question: "Berapa ukuran cetak terbaik untuk QR Code lokasi?",
        answer: "Cetak dengan ukuran minimal <strong>2 x 2 cm</strong> untuk kartu undangan atau brosur. Gunakan kontras tinggi warna hitam di atas kertas putih bersih."
      },
      {
        question: "Apakah ada data pribadi atau pelacakan di dalam QR Code?",
        answer: `Tidak ada sama sekali. Kode QR hanya berisi teks koordinat statis murni tanpa perantara atau skrip pelacakan. Baca <a href="${getLocalizedPath('/privacy/', l)}">Kebijakan Privasi</a> kami.`
      },
      {
        question: "Bagaimana cara membagikan koordinat langsung tanpa QR Code?",
        answer: `Salin koordinat Anda lewat <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Pencari Koordinat GPS</a> atau buat tautan instan via <a href="${getLocalizedPath('/share-location/', l)}">Bagi Lokasi</a>.`
      },
      {
        question: "Bagaimana cara menemukan koordinat yang tepat untuk dimasukkan?",
        answer: `Pilih titik pada peta interaktif di <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Pencari Lintang dan Bujur</a> atau gunakan <a href="${getLocalizedPath('/tools/address-finder/', l)}">Pencari Alamat</a>.`
      }
    ],
    ja: (l) => [
      {
        question: "位置情報QRコードにはどの地図形式を選ぶべきですか？",
        answer: "<strong>Google Maps</strong>はAndroidやiOSのWebブラウザで問題なく開けるため一般公開での共有に最適です。<strong>Apple Maps</strong>はiPhoneユーザー中心の共有に適しています。<strong>Geo URI</strong>（<code>geo:lat,lng</code>）はオープンな国際標準（RFC 5870）で、OSがデフォルトのナビアプリ（Google Maps、Apple Maps、OsmAnd、Wazeなど）を起動するよう案内します。"
      },
      {
        question: "位置情報QRコードを読み取るにはインターネット接続が必要ですか？",
        answer: "QRコードに<strong>Geo URI</strong>（<code>geo:lat,lng</code>）が含まれている場合、事前に地図データをダウンロードしたオフラインナビアプリ（OsmAnd、Organic Maps、保存済みGoogle Mapsエリアなど）ならモバイルデータなしでナビゲーションできます。通常のWeb URL形式ではオンライン地図タイルを読み込むためインターネット接続が必要です。"
      },
      {
        question: "位置情報QRコードを印刷する際のベストプラクティスは何ですか？",
        answer: "手元でスキャンする場合は最小<strong>2 x 2 cm（0.8 x 0.8インチ）</strong>、店頭ポスターの場合は少なくとも10 x 10 cmで印刷してください。高いコントラスト（清潔な白紙に黒コード）を保ち、マトリクスの周囲に余白（クワイエットゾーン）を確保してください。"
      },
      {
        question: "QRコード内に個人情報や解析データ、トラッキングは埋め込まれますか？",
        answer: `いいえ。生成されるQRコードに含まれるのは静的な地理URIまたは地図URLのみです。トラッキングピクセル、中継リダイレクト、ユーザー識別子は一切含まれません。詳しくは<a href="${getLocalizedPath('/privacy/', l)}">プライバシーポリシー</a>をご覧ください。`
      },
      {
        question: "QRコードを使わずに現在のGPS座標を直接共有するにはどうすればよいですか？",
        answer: `<a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">GPS座標ファインダー</a>で正確な座標をコピーするか、<a href="${getLocalizedPath('/share-location/', l)}">位置情報共有ツール</a>でモバイル共有リンクを即座に作成できます。`
      },
      {
        question: "QRコードに埋め込む緯度・経度座標はどうやって見つけますか？",
        answer: `<a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">緯度・経度ファインダー</a>を使ってインタラクティブな世界地図の任意の場所をクリックするか、<a href="${getLocalizedPath('/tools/address-finder/', l)}">住所ファインダー</a>で実際の住所を調べてください。`
      }
    ],
    it: (l) => [
      {
        question: "Quale formato mappa dovrei scegliere per il mio QR Code Posizione?",
        answer: "<strong>Google Maps</strong> è ideale per la condivisione pubblica generale perché si apre senza problemi sui browser web Android e iOS. <strong>Apple Maps</strong> è perfetto per un pubblico che usa principalmente iPhone. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) è uno standard internazionale aperto (RFC 5870) che invita il sistema operativo a lanciare l'app di navigazione predefinita (Google Maps, Apple Maps, OsmAnd o Waze)."
      },
      {
        question: "La scansione di un QR code di posizione richiede una connessione internet attiva?",
        answer: "Se il QR code contiene un <strong>Geo URI</strong> (<code>geo:lat,lng</code>), le app di navigazione offline con mappe scaricate in precedenza (come OsmAnd, Organic Maps o aree salvate di Google Maps) possono navigare senza dati cellulari. I normali URL web richiedono invece una connessione internet per caricare i riquadri mappa online."
      },
      {
        question: "Quali sono le migliori pratiche per stampare un QR Code Posizione?",
        answer: "Stampa a una dimensione minima di <strong>2 x 2 cm (0.8 x 0.8 pollici)</strong> per la scansione ravvicinata da smartphone, oppure almeno 10 x 10 cm per i poster in vetrina. Mantieni un contrasto elevato (codice nero su carta bianca pulita) e lascia margini liberi (quiet zone) attorno alla matrice."
      },
      {
        question: "Nel QR code vengono inseriti dati personali, analytics o tracciamento?",
        answer: `Nessuno. Il QR code generato contiene esclusivamente l'URI geografico statico o l'URL della mappa. Non include pixel di tracciamento, reindirizzamenti intermedi o identificativi utente. Leggi la nostra <a href="${getLocalizedPath('/privacy/', l)}">Informativa sulla Privacy</a>.`
      },
      {
        question: "Come posso condividere direttamente le mie coordinate GPS in tempo reale senza QR code?",
        answer: `Puoi copiare le coordinate esatte tramite il nostro <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Trova Coordinate GPS</a> oppure creare un link di condivisione mobile istantaneo con il nostro strumento <a href="${getLocalizedPath('/share-location/', l)}">Condividi Posizione</a>.`
      },
      {
        question: "Come trovo le coordinate di latitudine e longitudine da codificare?",
        answer: `Puoi utilizzare il nostro <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Trova Latitudine e Longitudine</a> per fare clic in qualsiasi punto di una mappa mondiale interattiva oppure cercare un indirizzo fisico con il nostro <a href="${getLocalizedPath('/tools/address-finder/', l)}">Trova Indirizzo</a>.`
      }
    ],
    ru: (l) => [
      {
        question: "Какой формат карты лучше выбрать для QR-кода местоположения?",
        answer: "<strong>Google Maps</strong> идеально подходит для широкого публичного доступа, поскольку без проблем открывается в браузерах на Android и iOS. <strong>Apple Maps</strong> отлично подойдёт для аудитории, преимущественно использующей iPhone. <strong>Geo URI</strong> (<code>geo:lat,lng</code>) — это открытый международный стандарт (RFC 5870), который предлагает операционной системе открыть навигатор по умолчанию (Google Maps, Apple Maps, OsmAnd или Waze)."
      },
      {
        question: "Требуется ли подключение к интернету для сканирования QR-кода местоположения?",
        answer: "Если QR-код содержит <strong>Geo URI</strong> (<code>geo:lat,lng</code>), офлайн-навигаторы с заранее загруженными картами (например, OsmAnd, Organic Maps или сохранённые области Google Maps) могут прокладывать маршрут без мобильных данных. Для обычных веб-URL требуется интернет для загрузки онлайн-карты."
      },
      {
        question: "Каких правил следует придерживаться при печати QR-кода местоположения?",
        answer: "Печатайте код размером не менее <strong>2 x 2 cm (0.8 x 0.8 дюйма)</strong> для сканирования с близкого расстояния или минимум 10 x 10 cm для плакатов на витринах. Обеспечьте высокий контраст (чёрный код на чистой белой бумаге) и сохраняйте свободные поля вокруг матрицы."
      },
      {
        question: "Встраиваются ли в QR-код персональные данные, аналитика или трекеры?",
        answer: `Нет. Сгенерированный QR-код содержит исключительно статический географический URI или URL карты. В нём нет пикселей отслеживания, промежуточных перенаправлений или идентификаторов пользователя. Подробнее читайте в нашей <a href="${getLocalizedPath('/privacy/', l)}">Политике конфиденциальности</a>.`
      },
      {
        question: "Как поделиться текущими координатами GPS напрямую без QR-кода?",
        answer: `Вы можете скопировать точные координаты с помощью <a href="${getLocalizedPath('/tools/gps-coordinates/', l)}">Поиска координат GPS</a> или мгновенно создать ссылку для отправки с телефона в инструменте <a href="${getLocalizedPath('/share-location/', l)}">Поделиться местоположением</a>.`
      },
      {
        question: "Как найти широту и долготу для кодирования в QR-код?",
        answer: `Вы можете воспользоваться <a href="${getLocalizedPath('/tools/latitude-longitude/', l)}">Поиском широты и долготы</a>, чтобы выбрать любую точку на интерактивной карте мира, или найти физический адрес через <a href="${getLocalizedPath('/tools/address-finder/', l)}">Поиск адреса</a>.`
      }
    ]
  }
};

export function getToolFaqs(toolId: string, lang: SupportedLang | string): ToolFAQItem[] {
  const toolGroup = toolFaqsData[toolId];
  if (!toolGroup) return [];
  const currentLang = (lang in toolGroup ? lang : defaultLang) as SupportedLang;
  const builder = toolGroup[currentLang] || toolGroup[defaultLang];
  return builder ? builder(lang as SupportedLang) : [];
}
