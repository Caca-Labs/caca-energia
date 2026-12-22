const TRANSLATIONS = {
    es: {
        "avail.label": "DISPONIBLE",
        "avail.loading": "Consultando...",
        "avail.out_of_stock": "SIN STOCK (15min)",
        "avail.offline": "OFFLINE",
        "avail.energy_prefix": "⚡ ",
        "avail.energy_suffix": " ENERGY",

        "btn.bot": "🤖 Bot",
        "btn.info": "¿Qué es 238?",
        "btn.sr": "Super Representante",
        "btn.vender": "⚡ Vender energía",
        "btn.tools": "🔥 HERRAMIENTAS TRON",

        "header.title": "COMPRAR ENERGÍA TRON",
        "header.subtitle": "Envía el monto exacto a la dirección.<br>La energía se envía automáticamente a tu wallet.",

        "step1.label": "1. Selecciona el paquete:",
        "step1.pkg65": "1 envío ≈65K ⚡",
        "step1.pkg131": "2 envíos ≈131K ⚡",
        "step1.price_3": "3 TRX (15 min)",
        "step1.price_6": "6 TRX (15 min)",

        "step2.label": "2. Envía {price} desde la wallet que quiere recibir la energía:",
        "step2.deposit_label": "DIRECCIÓN DE DEPÓSITO",
        "step2.copy": "Copiar Dirección",
        "step2.copied": "✓ Dirección copiada",

        "compra.title": "VENDÉ TU ENERGÍA",
        "compra.p1": "Pagamos <strong>15.0 sun</strong> por unidad de energía.<br>Mínimo para operar: <strong>200.000</strong>.<br>Si tenés más, <strong>te compramos toda la energía que puedas delegar</strong>.<br>Pago calculado por <strong>30 minutos</strong> de uso.",
        "compra.p2": "<strong>Cómo funciona:</strong><br>- Poné tu wallet TRON.<br>- Analizamos cuánta energía podés delegar.<br>- Te decimos cuánto te pagamos por toda tu energía.<br>- Delegás la energía a nuestra wallet y tocás <strong>Ya realicé la delegación</strong>.",
        "compra.p3": "Tenés <strong>10 minutos</strong> para completar toda la operación.<br><strong>Importante:</strong> cada wallet puede vender una vez cada 24h.<br>El pago se envía a la misma wallet que pusiste.",
        "compra.btn": "🤖 Abrir Bot",

        "tools.badge": "ECOSISTEMA TRON",
        "tools.title": "HERRAMIENTAS<br><span class=\"accent\">TRON</span>",
        "tools.fav": "Caja de herramientas para la <strong>red TRON</strong>.",
        "tools.t1_title": "TExplorer",
        "tools.t1_desc": "Un explorador de bloques independiente. Rastrea transacciones y bloques sin depender de los exploradores tradicionales.",
        "tools.t1_btn": "ABRIR TEXPLORER",
        "tools.t2_title": "TxGhost",
        "tools.t2_desc": "Monitor TRC20 para <strong>BRST</strong>. Seguimiento en tiempo real de movimientos, alertas para la comunidad de brutus.finance.",
        "tools.t2_btn": "ABRIR TXGHOST",
        "tools.t3_title": "Cementerio de Estables",
        "tools.t3_desc": "Analiza si una dirección de TRON está bloqueada por Tether. Verifica el estado antes de mover fondos.",
        "tools.t3_btn": "ABRIR CEMENTERIO",

        "info.title": "¿QUÉ ES LA ENERGÍA EN LA RED TRON?",
        "info.intro": "En la red TRON, la energía es un recurso que se consume al ejecutar contratos inteligentes y transacciones. Se obtiene congelando TRX (staking) o alquilándola en el mercado. 238 vende energía a quienes la necesitan para operar en la red. Si no tenés energía, pagás fee; alquilando podés ahorrar hasta 60% de ese fee.",
        "info.h1": "¿QUÉ ES 238?",
        "info.p1": "<strong>238</strong> es mi proyecto independiente dentro del ecosistema TRON. Me dedico a vender energía, aprovechando las oportunidades que ofrece el mercado de recursos de la red.",
        "info.p2": "No es solamente una página + un bot. Es un negocio independiente enfocado en la comercialización de energía TRON, con operaciones reales y una infraestructura propia.",
        "info.p3": "Mi objetivo es poner recursos en circulación y generar rentabilidad mediante actividad comercial dentro de la red.",
        "info.h2": "¿POR QUÉ 238?",
        "info.p4": "238 es el número atómico del uranio-238, un isótopo asociado a la energía nuclear. La energía es el negocio, y el número le da al nombre una identidad visual y conceptual clara: energía nuclear, radiactividad, infraestructura TRON.",
        "info.p5": "La historia del nombre tiene un origen bastante menos sofisticado. Tengo una costumbre: cuando necesito ponerle un nombre rápido a algo y no quiero perder tiempo buscando algo original, complicado o demasiado pretencioso, termina llamándose CACA.",
        "info.p6": "La costumbre llegó a tal punto que hasta en mi trabajo empezaron a pasarme documentos identificados con nombres como «caca». Parece que el hábito es contagioso y ya no distingue entre proyectos personales y laborales.",
        "info.p7": "Cuando llegó el momento de ponerle un nombre al proyecto, tenía dos opciones: pasar horas buscando una marca que sonara a startup tecnológica o mantener la tradición.",
        "info.p8": "Elegí la segunda. Así nació CACA-ENERGIA.",
        "info.p9": "Con el tiempo el proyecto creció y la marca necesitaba una imagen más seria sin perder la identidad. CACA quedó como parte de la historia; 238 es la marca comercial.",
        "info.p10": "No hay una estrategia de branding complicada detrás, ni un acrónimo misterioso, ni una explicación técnica escondida. Simplemente necesitaba un nombre y 238 tiene sentido con la energía.",
        "info.p11": "A veces, la mejor decisión es no complicar lo que no necesita complicaciones.",
        "info.h3": "¿QUÉ ME DIFERENCIA?",
        "info.p12": "No pretendo construir otra startup con palabras grandilocuentes, promesas de revolución financiera y presentaciones corporativas.",
        "info.p13": "Trabajo de manera independiente, utilizo infraestructura y herramientas propias y busco oportunidades comerciales concretas dentro de TRON.",
        "info.p14": "No necesito ser TRON maxi para operar en TRON. Me interesa entender cómo funciona la red, aprovechar sus recursos y convertir ese conocimiento en un negocio sostenible.",
        "info.p15": "Creo en la competencia, en compartir conocimientos y en el desarrollo abierto dentro del ecosistema blockchain. Pero también creo en el valor del trabajo propio.",
        "info.p16": "Compartir conocimiento no significa regalar el trabajo ajeno. Colaborar no significa renunciar a la autonomía sobre lo que uno desarrolla, ni implica que el acceso a herramientas, infraestructura o experiencia sea una autorización ilimitada para reproducir el trabajo de otros.",
        "info.p17": "Respeto a quienes construyen sus propias herramientas, desarrollan sus negocios y buscan oportunidades dentro del mismo mercado. No necesito que otros dejen de competir para que mi proyecto tenga valor.",
        "info.p18": "Cada persona es libre de desarrollar su propio camino, establecer sus condiciones comerciales y tomar sus propias decisiones. Yo también.",
        "info.p19": "238 es un proyecto independiente. Mi infraestructura, mis herramientas, mi modelo comercial y las decisiones que tomo para desarrollarlo forman parte de un trabajo propio que construyo con autonomía.",
        "info.quote": "238: una marca deliberadamente absurda en su origen para un negocio que opera con recursos reales, liquidez y rentabilidad. Energía sin límites.",

        "sr.title": "¡HORA DE VOTAR!",
        "sr.subtitle": "Vota por <strong>BRUTUS</strong> como Super Representante.",
        "sr.li1": "Abrí <strong>TronScan.org</strong> y conecta tu billetera.",
        "sr.li2": "Stakea TRX para obtener <strong>TP (Tron Power)</strong>.",
        "sr.li3": "Busca <strong>Brutus</strong> en la lista de SR y dale tus votos.",
        "sr.li4": "Un voto menos para las mascotas de Sun es un voto para mejorar la red.",
        "sr.vote": "⚡ VOTAR AHORA",

        "bot.title": "238 BOT",
        "bot.h1": "¿Por qué usar el bot?",
        "bot.p1": "El bot de Telegram es la forma más rápida y cómoda de comprar energía. No necesitas abrir el navegador ni recordar direcciones.",
        "bot.li1": "<strong style=\"color: #0088cc;\">Rápido:</strong> Todo el proceso en un solo chat.",
        "bot.li2": "<strong style=\"color: #0088cc;\">Automático:</strong> La energía se delega al instante.",
        "bot.li3": "<strong style=\"color: #0088cc;\">Seguro:</strong> Misma validación on-chain que la web.",
        "bot.li4": "<strong style=\"color: #0088cc;\">Siempre disponible:</strong> 24/7.",
        "bot.cta": "🤖 Abrir Bot en Telegram",
        "btn.check": "☢️ Verificar dirección TRON",
        "check.title": "☢️ VERIFICAR DIRECCIÓN TRON",
        "check.desc": "Aca no se entierra nada: las direcciones bloqueadas por Tether son <strong style=\"color:#39ff14;\">desecho tóxico</strong>. Antes de hacer un envío, verifica siempre que tu contraparte no este en la blacklist de USDT en TRON. Consulta en vivo vía TronGrid y te muestra el saldo retenido. <strong style=\"color:#39ff14;\">Ejemplo: TGjQdhgd66Frj95yRgbeKEaTAX2jxPFnRR</strong>",
        "check.placeholder": "T...",
        "check.btn": "Verificar",
        "check.loading": "Consultando TronGrid…",
        "check.status_blocked": "BLOQUEADA",
        "check.status_clean": "LIMPIA",
        "check.label_status": "Estado USDT:",
        "check.label_balance": "Saldo USDT:",
        "check.view_explorer": "Ver en Texplorer ↗",
        "check.error_invalid": "Dirección TRON inválida (debe empezar con T y tener 34 caracteres).",
        "check.error_response": "Respuesta inválida de TronGrid",
        "check.error_prefix": "Error:"
    },

    en: {
        "avail.label": "AVAILABLE",
        "avail.loading": "Checking...",
        "avail.out_of_stock": "OUT OF STOCK (15min)",
        "avail.offline": "OFFLINE",
        "avail.energy_prefix": "⚡ ",
        "avail.energy_suffix": " ENERGY",

        "btn.bot": "🤖 Bot",
        "btn.info": "What is 238?",
        "btn.sr": "Super Representative",
        "btn.vender": "⚡ Sell energy",
        "btn.tools": "🔥 TRON TOOLS",

        "header.title": "BUY TRON ENERGY",
        "header.subtitle": "Send the exact amount to the address.<br>Energy is sent automatically to your wallet.",

        "step1.label": "1. Select the package:",
        "step1.pkg65": "1 send ≈65K ⚡",
        "step1.pkg131": "2 send ≈131K ⚡",
        "step1.price_3": "3 TRX (15 min)",
        "step1.price_6": "6 TRX (15 min)",

        "step2.label": "2. Send {price} from the wallet that will receive the energy:",
        "step2.deposit_label": "DEPOSIT ADDRESS",
        "step2.copy": "Copy Address",
        "step2.copied": "✓ Address copied",

        "compra.title": "SELL YOUR ENERGY",
        "compra.p1": "We pay <strong>15.0 sun</strong> per energy unit.<br>Minimum to operate: <strong>200,000</strong>.<br>If you have more, <strong>we buy all the energy you can delegate</strong>.<br>Payment calculated for <strong>30 minutes</strong> of use.",
        "compra.p2": "<strong>How it works:</strong><br>- Enter your TRON wallet.<br>- We analyze how much energy you can delegate.<br>- We tell you how much we pay for all your energy.<br>- Delegate the energy to our wallet and tap <strong>I've completed the delegation</strong>.",
        "compra.p3": "You have <strong>10 minutes</strong> to complete the whole operation.<br><strong>Important:</strong> each wallet can sell once every 24h.<br>Payment is sent to the same wallet you entered.",
        "compra.btn": "🤖 Open Bot",

        "tools.badge": "TRON ECOSYSTEM",
        "tools.title": "TRON<br><span class=\"accent\">TOOLS</span>",
        "tools.fav": "Toolbox for the <strong>TRON network</strong>.",
        "tools.t1_title": "TExplorer",
        "tools.t1_desc": "An independent block explorer. Track transactions and blocks without relying on traditional explorers.",
        "tools.t1_btn": "OPEN TEXPLORER",
        "tools.t2_title": "TxGhost",
        "tools.t2_desc": "TRC20 monitor for <strong>BRST</strong>. Real-time tracking of movements, alerts for the brutus.finance community.",
        "tools.t2_btn": "OPEN TXGHOST",
        "tools.t3_title": "Stablecoin Graveyard",
        "tools.t3_desc": "Checks if a TRON address is blocked by Tether. Verify status before moving funds.",
        "tools.t3_btn": "OPEN GRAVEYARD",

        "info.title": "WHAT IS ENERGY ON THE TRON NETWORK?",
        "info.intro": "On the TRON network, energy is a resource consumed when executing smart contracts and transactions. It is obtained by freezing TRX (staking) or renting it on the market. 238 sells energy to those who need it to operate on the network. If you have no energy, you pay a fee; by renting, you can save up to 60% of that fee.",
        "info.h1": "WHAT IS 238?",
        "info.p1": "<strong>238</strong> is my independent project within the TRON ecosystem. I sell energy, taking advantage of the opportunities offered by the network's resource market.",
        "info.p2": "It's not just a website + a bot. It's an independent business focused on TRON energy trading, with real operations and its own infrastructure.",
        "info.p3": "My goal is to put resources into circulation and generate profitability through commercial activity on the network.",
        "info.h2": "WHY 238?",
        "info.p4": "238 is the atomic number of uranium-238, an isotope associated with nuclear energy. Energy is the business, and the number gives the name a clear visual and conceptual identity: nuclear energy, radioactivity, TRON infrastructure.",
        "info.p5": "The story behind the name has a far less sophisticated origin. I have a habit: when I need to name something quickly and don't want to waste time looking for something original, complicated or too pretentious, it ends up being called CACA.",
        "info.p6": "The habit reached such a point that even at work people started handing me documents labeled with names like «caca». The habit seems contagious and no longer distinguishes between personal and work projects.",
        "info.p7": "When the time came to name the project, I had two options: spend hours looking for a brand that sounded like a tech startup, or keep the tradition.",
        "info.p8": "I chose the second. That's how CACA-ENERGIA was born.",
        "info.p9": "Over time the project grew and the brand needed a more serious image without losing its identity. CACA remained as part of the story; 238 is the commercial brand.",
        "info.p10": "There's no complicated branding strategy behind it, no mysterious acronym, no hidden technical explanation. I just needed a name and 238 makes sense with energy.",
        "info.p11": "Sometimes the best decision is not to complicate what doesn't need complicating.",
        "info.h3": "WHAT SETS ME APART?",
        "info.p12": "I don't intend to build another startup with grandiloquent words, promises of financial revolution and corporate presentations.",
        "info.p13": "I work independently, use my own infrastructure and tools, and look for concrete commercial opportunities within TRON.",
        "info.p14": "I don't need to be a TRON maxi to operate on TRON. I'm interested in understanding how the network works, leveraging its resources and turning that knowledge into a sustainable business.",
        "info.p15": "I believe in competition, in sharing knowledge and in open development within the blockchain ecosystem. But I also believe in the value of one's own work.",
        "info.p16": "Sharing knowledge does not mean giving away someone else's work. Collaborating does not mean giving up autonomy over what one develops, nor does it imply that access to tools, infrastructure or experience is unlimited authorization to reproduce the work of others.",
        "info.p17": "I respect those who build their own tools, develop their businesses and look for opportunities within the same market. I don't need others to stop competing for my project to have value.",
        "info.p18": "Everyone is free to develop their own path, set their own commercial terms and make their own decisions. So am I.",
        "info.p19": "238 is an independent project. My infrastructure, my tools, my business model and the decisions I make to develop it are part of my own work that I build with autonomy.",
        "info.quote": "238: a deliberately absurd brand in its origin for a business that operates with real resources, liquidity and profitability. Energy without limits.",

        "sr.title": "TIME TO VOTE!",
        "sr.subtitle": "Vote for <strong>BRUTUS</strong> as Super Representative.",
        "sr.li1": "Open <strong>TronScan.org</strong> and connect your wallet.",
        "sr.li2": "Stake TRX to get <strong>TP (Tron Power)</strong>.",
        "sr.li3": "Find <strong>Brutus</strong> in the SR list and cast your votes.",
        "sr.li4": "One less vote for Sun's pets is a vote to improve the network.",
        "sr.vote": "⚡ VOTE NOW",

        "bot.title": "238 BOT",
        "bot.h1": "Why use the bot?",
        "bot.p1": "The Telegram bot is the fastest and most convenient way to buy energy. No need to open a browser or remember addresses.",
        "bot.li1": "<strong style=\"color: #0088cc;\">Fast:</strong> The whole process in a single chat.",
        "bot.li2": "<strong style=\"color: #0088cc;\">Automatic:</strong> Energy is delegated instantly.",
        "bot.li3": "<strong style=\"color: #0088cc;\">Secure:</strong> Same on-chain validation as the website.",
        "bot.li4": "<strong style=\"color: #0088cc;\">Always available:</strong> 24/7.",
        "bot.cta": "🤖 Open Bot on Telegram",
        "btn.check": "☢️ Check TRON address",
        "check.title": "☢️ CHECK TRON ADDRESS",
        "check.desc": "Nothing is buried here: addresses blocked by Tether are <strong style=\"color:#39ff14;\">toxic waste</strong>. Before sending, always verify that your counterparty is not on the USDT blacklist on TRON. Live query via TronGrid showing the retained balance. <strong style=\"color:#39ff14;\">Example: TGjQdhgd66Frj95yRgbeKEaTAX2jxPFnRR</strong>",
        "check.placeholder": "T...",
        "check.btn": "Check",
        "check.loading": "Querying TronGrid…",
        "check.status_blocked": "BLOCKED",
        "check.status_clean": "CLEAN",
        "check.label_status": "USDT Status:",
        "check.label_balance": "USDT Balance:",
        "check.view_explorer": "View on Texplorer ↗",
        "check.error_invalid": "Invalid TRON address (must start with T and be 34 characters).",
        "check.error_response": "Invalid response from TronGrid",
        "check.error_prefix": "Error:"
    }
};

const I18N_DEFAULT = 'es';
const I18N_STORAGE_KEY = 'caca-lang';

function getCurrentLang() {
    const saved = localStorage.getItem(I18N_STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return TRANSLATIONS[nav] ? nav : I18N_DEFAULT;
}

function t(key, vars) {
    const lang = getCurrentLang();
    let str = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || key;
    if (vars) {
        Object.keys(vars).forEach(k => {
            str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
        });
    }
    return str;
}

function applyTranslations() {
    const lang = getCurrentLang();
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('#lang-switch button').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    const step2 = document.querySelector('[data-i18n-html="step2.label"]');
    if (step2 && typeof selectedPrice !== 'undefined') {
        step2.innerHTML = t('step2.label', {
            price: '<span id="display-price" style="color:var(--toxic-green); font-size:14px;">' + selectedPrice + ' TRX</span>'
        });
    }
}

function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    localStorage.setItem(I18N_STORAGE_KEY, lang);
    applyTranslations();
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#lang-switch button').forEach(btn => {
        btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
    });
    applyTranslations();
});