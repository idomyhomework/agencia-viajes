// Copia de capitales_europa.json. Si cambias el JSON, actualiza también este fichero.
const datos = {
  agencia: "Agencia de viajes IES Joan Coromines",
  generado: "2026-11-16",
  notas: {
    precios_hoteles:
      "Tarifas reales publicadas en buscadores (habitación doble, 2 adultos, sin tasas salvo indicación). Precio por persona = habitación / 2. Varían según fecha: revisar antes de vender.",
    tipo_cambio: "1 USD = 0,8911 EUR (exchange-rates.org, 9-nov-2026)",
    fotos:
      "Imágenes de Wikimedia Commons (licencias libres). 'url_imagen' carga la foto a 1280 px; 'url_ficha' muestra autor y licencia, que hay que citar en la app.",
  },
  ciudades: [
    {
      id: "moscu",
      nombre: "Moscú",
      pais: "Rusia",
      aviso_viaje: {
        texto:
          "El Ministerio de Asuntos Exteriores de España recomienda valorar no viajar a Rusia (las sanciones afectan a vuelos, transferencias y al uso de tarjetas de crédito/débito). Se necesita visado. Booking/Expedia no operan en Rusia.",
        fuente:
          "https://www.exteriores.gob.es/Embajadas/moscu/ru/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
      },
      fotos: [
        {
          titulo: "Catedral de San Basilio, Plaza Roja",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg",
        },
        {
          titulo: "El Kremlin y el río Moscova",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow_Kremlin_%288281675670%29.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Moscow_Kremlin_%288281675670%29.jpg",
        },
        {
          titulo: "Teatro Bolshói",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow-Bolshoi-Theare-1.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Moscow-Bolshoi-Theare-1.jpg",
        },
        {
          titulo: "Estación de metro Komsomólskaya",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/MosMetro_KomsomolskayaKL_img2_asv2018-01.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:MosMetro_KomsomolskayaKL_img2_asv2018-01.jpg",
        },
        {
          titulo: "Rascacielos de Moscow City",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow_Business_Center_Jun2017.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Moscow_Business_Center_Jun2017.jpg",
        },
        {
          titulo: "Galerías comerciales GUM",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow_GUM_indoor_gallery.JPG?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Moscow_GUM_indoor_gallery.JPG",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital y ciudad más poblada de Rusia y de Europa, situada a orillas del río Moscova. Su núcleo histórico, el Kremlin y la Plaza Roja, es Patrimonio de la Humanidad. Es famosa por su metro, sus teatros (Bolshói) y sus grandes museos y parques.",
        poblacion: {
          valor: 13274285,
          año: 2025,
          fuente:
            "https://rg.ru/post/top-16-gorodov-rossii-po-chislennosti-naseleniia.html",
        },
        idioma: "Ruso",
        moneda: "Rublo ruso (RUB)",
        huso_horario: "UTC+3 (hora de Moscú)",
        primera_mencion: 1147,
        enlaces: [
          "https://es.wikipedia.org/wiki/Mosc%C3%BA",
          "https://discover.moscow/what-to-do-in-moscow",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Borsch (estilo Moscú)",
          descripcion:
            "Sopa de remolacha; la versión moscovita lleva ternera, jamón y salchicha.",
          enlace:
            "https://worldoffoodanddrink.worldtravelguide.net/moscow-food-drink-guide-10-things-to-try-in-moscow-russia/",
        },
        {
          nombre: "Pelmeni",
          descripcion:
            "Raviolis rusos rellenos de carne, servidos con smetana (nata agria).",
          enlace:
            "https://worldoffoodanddrink.worldtravelguide.net/moscow-food-drink-guide-10-things-to-try-in-moscow-russia/",
        },
        {
          nombre: "Blinis",
          descripcion:
            "Tortitas finas de trigo o alforfón, saladas (caviar, salmón) o dulces (mermelada).",
          enlace: "https://introducingmoscow.com/where-to-eat",
        },
        {
          nombre: "Ternera Stroganoff",
          descripcion:
            "Tiras de ternera salteadas en salsa de nata agria y champiñones.",
          enlace: "https://www.56thparallel.com/traditional-russian-food",
        },
        {
          nombre: "Pirozhki",
          descripcion:
            "Empanadillas horneadas o fritas, rellenas de carne, col, patata o fruta.",
          enlace:
            "https://inspiringvacations.com/au/russia-tours/insight-articles/must-eat-moscow-meals/151",
        },
        {
          nombre: "Ensalada Olivier",
          descripcion:
            "Ensalada rusa tradicional de verduras, carne y mayonesa.",
          enlace:
            "https://inspiringvacations.com/au/russia-tours/insight-articles/must-eat-moscow-meals/151",
        },
      ],
      hoteles: [
        {
          nombre: "Ararat Park Hyatt Moscow",
          precio_noche_habitacion_doble: "478 USD",
          precio_noche_por_persona: "239 USD",
          precio_noche_por_persona_eur_aprox: 213,
          fechas_de_la_tarifa: "tarifa 'desde'",
          fuente: "https://www.zenhotels.com/rooms/ararat_park_khaiatt/",
        },
        {
          nombre: "Hotel Metropol",
          precio_noche_habitacion_doble: "30000 RUB",
          precio_noche_por_persona: "15000 RUB",
          fechas_de_la_tarifa: "tarifa 'desde'",
          fuente: "https://nearfarmag.com/?p=11614",
        },
        {
          nombre: "The Carlton Moscow (antiguo Ritz-Carlton)",
          precio_noche_habitacion_doble: "35000-80000 RUB",
          precio_noche_por_persona: "17500-40000 RUB",
          fechas_de_la_tarifa: "rango 5* céntricos 2026",
          fuente: "https://russiable.com/russia-expensive-cheap-travel/",
        },
        {
          nombre: "Lotte Hotel Moscow",
          precio_noche_habitacion_doble: "180 USD",
          precio_noche_por_persona: "90 USD",
          precio_noche_por_persona_eur_aprox: 80,
          fechas_de_la_tarifa: "tarifa de referencia",
          fuente: "https://hotelsvetted.pages.dev/russia/",
        },
        {
          nombre: "Crowne Plaza Moscow World Trade Centre",
          precio_noche_habitacion_doble: "120-220 USD",
          precio_noche_por_persona: "60-110 USD",
          precio_noche_por_persona_eur_aprox: "53-98",
          fechas_de_la_tarifa: "rango de referencia",
          fuente: "https://hotelsvetted.pages.dev/russia/",
        },
        {
          nombre: "Moscow Marriott Tverskaya Hotel",
          precio_noche_habitacion_doble: "80-140 USD",
          precio_noche_por_persona: "40-70 USD",
          precio_noche_por_persona_eur_aprox: "36-62",
          fechas_de_la_tarifa: "rango de referencia",
          fuente: "https://hotelsvetted.pages.dev/russia/",
        },
      ],
      actividades: [
        {
          nombre: "Visitar el Kremlin y la Armería",
          descripcion:
            "Catedrales, palacios y la colección de huevos Fabergé de la Armería. Entrada con hora.",
          enlace: "https://www.kreml.ru",
        },
        {
          nombre: "Plaza Roja y Catedral de San Basilio",
          descripcion:
            "El corazón de la ciudad; la catedral es hoy museo del Museo Histórico Estatal.",
          enlace: "https://shm.ru",
        },
        {
          nombre: "Ver un ballet en el Teatro Bolshói",
          descripcion:
            "Uno de los teatros de ópera y ballet más famosos del mundo.",
          enlace: "https://bolshoi.ru",
        },
        {
          nombre: "Galería Tretiakov",
          descripcion: "La mayor colección de arte ruso: más de 190.000 obras.",
          enlace: "https://www.tretyakovgallery.ru",
        },
        {
          nombre: "Parque Zariadie y su puente flotante",
          descripcion:
            "Parque moderno junto a la Plaza Roja con vistas al Kremlin y al río.",
          enlace: "https://www.zaryadyepark.ru",
        },
        {
          nombre: "Recinto VDNKh",
          descripcion:
            "Enorme parque-exposición de época soviética con pabellones y fuentes monumentales.",
          enlace: "https://vdnh.ru",
        },
      ],
      transporte_urbano: [
        {
          nombre: "Metro",
          descripcion:
            "Unas 273 estaciones en 16 líneas (2026); famoso por sus estaciones-palacio.",
          enlace: "https://mosmetro.ru",
        },
        {
          nombre: "Anillo Central de Moscú (MCC)",
          descripcion:
            "Línea circular ferroviaria de 31 estaciones integrada con el metro.",
          enlace: "https://mosmetro.ru",
        },
        {
          nombre: "Diámetros Centrales (MCD)",
          descripcion: "4 líneas de tren de cercanías que cruzan la ciudad.",
          enlace: "https://mosmetro.ru",
        },
        {
          nombre: "Autobuses y autobuses eléctricos",
          descripcion: "Red unificada de superficie que conecta con el metro.",
          enlace: "https://transport.mos.ru",
        },
        {
          nombre: "Tranvía",
          descripcion: "Red de tranvías modernos en varios distritos.",
          enlace: "https://transport.mos.ru",
        },
        {
          nombre: "Barcos y tranvías fluviales",
          descripcion:
            "Rutas por el río Moscova, sobre todo turísticas en temporada.",
          enlace: "https://transport.mos.ru",
        },
      ],
      nota_transporte:
        "La tarjeta Troika sirve para metro, MCC y transporte de superficie.",
    },
    {
      id: "oslo",
      nombre: "Oslo",
      pais: "Noruega",
      fotos: [
        {
          titulo: "Ópera de Oslo",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/The_Opera_House_in_Oslo.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:The_Opera_House_in_Oslo.jpg",
        },
        {
          titulo: "Fortaleza de Akershus desde el fiordo",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Oslo_Festung_Akershus_07.JPG?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Oslo_Festung_Akershus_07.JPG",
        },
        {
          titulo: "Palacio Real",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/The_Royal_Palace_in_Oslo_%28Slottet%29_%2829879498145%29.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:The_Royal_Palace_in_Oslo_%28Slottet%29_%2829879498145%29.jpg",
        },
        {
          titulo: "El Monolito, Parque Vigeland",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/NOR-2016-Frogner_Park-Vigeland_Installation-The_Monolith.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:NOR-2016-Frogner_Park-Vigeland_Installation-The_Monolith.jpg",
        },
        {
          titulo: "Ayuntamiento de Oslo",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Oslo_City_Hall_%28Oslo_r%C3%A5dhus%29_%2829253087223%29.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Oslo_City_Hall_%28Oslo_r%C3%A5dhus%29_%2829253087223%29.jpg",
        },
        {
          titulo: "Trampolín de Holmenkollen",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/New_Holmenkollen_ski_jump.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:New_Holmenkollen_ski_jump.jpg",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital y ciudad más poblada de Noruega, situada al fondo del fiordo de Oslo y rodeada de bosques. Combina arquitectura moderna (Ópera, barrio Bjørvika) con museos de vikingos y exploración polar. Sede de la entrega del Premio Nobel de la Paz.",
        poblacion: {
          valor: 728714,
          año: 2026,
          fuente: "https://www.citypopulation.de/en/norway/oslo/",
        },
        idioma: "Noruego",
        moneda: "Corona noruega (NOK)",
        huso_horario: "UTC+1 (UTC+2 en verano)",
        fundacion: "c. 1040-1050",
        enlaces: [
          "https://es.wikipedia.org/wiki/Oslo",
          "https://www.visitoslo.com",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Fårikål",
          descripcion:
            "Plato nacional: guiso de cordero con col y pimienta negra; tiene su día el último jueves de septiembre.",
          enlace:
            "https://www.fjordtours.com/inspiration/articles/norwegian-dishes",
        },
        {
          nombre: "Kjøttkaker",
          descripcion:
            "Albóndigas grandes con salsa marrón, patatas y mermelada de arándano rojo.",
          enlace: "https://tablejourney.com/norway/oslo/dish/kjottkaker/",
        },
        {
          nombre: "Raspeballer",
          descripcion:
            "Bolas de patata rallada servidas con cordero salado, beicon y puré de colinabo.",
          enlace: "https://tablejourney.com/norway/dish/raspeballer/",
        },
        {
          nombre: "Lutefisk",
          descripcion: "Bacalao seco rehidratado, típico de Navidad.",
          enlace:
            "https://www.fjordtours.com/inspiration/articles/norwegian-dishes",
        },
        {
          nombre: "Kremet fiskesuppe",
          descripcion:
            "Sopa cremosa de pescado y verduras, se toma con pan y mantequilla.",
          enlace:
            "https://theculturetrip.com/europe/norway/articles/oslo-in-10-dishes-with-food-writer-helle-oder-valebrokk",
        },
        {
          nombre: "Pinnekjøtt",
          descripcion:
            "Costillas de cordero curadas y cocidas al vapor, plato navideño.",
          enlace: "https://www.hoteles.com/go/norway/best-local-food-norway",
        },
      ],
      hoteles: [
        {
          nombre: "Hotel Continental",
          precio_noche_habitacion_doble: "303 USD",
          precio_noche_por_persona: "151.5 USD",
          precio_noche_por_persona_eur_aprox: 135,
          fechas_de_la_tarifa: "2-3 ene 2026",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Luxury-Hotel.0-0-d2702-tLuxuryHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "The Thief",
          precio_noche_habitacion_doble: "255 USD",
          precio_noche_por_persona: "127.5 USD",
          precio_noche_por_persona_eur_aprox: 114,
          fechas_de_la_tarifa: "26-27 dic",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Luxury-Hotel.0-0-d2702-tLuxuryHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Grand Hotel Oslo by Scandic",
          precio_noche_habitacion_doble: "213 USD",
          precio_noche_por_persona: "106.5 USD",
          precio_noche_por_persona_eur_aprox: 95,
          fechas_de_la_tarifa: "6-7 ene 2026",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Luxury-Hotel.0-0-d2702-tLuxuryHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Hotel Christiania Teater",
          precio_noche_habitacion_doble: "193 USD",
          precio_noche_por_persona: "96.5 USD",
          precio_noche_por_persona_eur_aprox: 86,
          fechas_de_la_tarifa: "22-23 dic",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Boutique-Hotel.0-0-d2702-tBoutiqueHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Thon Hotel Terminus",
          precio_noche_habitacion_doble: "114 USD",
          precio_noche_por_persona: "57 USD",
          precio_noche_por_persona_eur_aprox: 51,
          fechas_de_la_tarifa: "4-5 ene 2026",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Boutique-Hotel.0-0-d2702-tBoutiqueHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Oslo Guldsmeden",
          precio_noche_habitacion_doble: "92 USD",
          precio_noche_por_persona: "46 USD",
          precio_noche_por_persona_eur_aprox: 41,
          fechas_de_la_tarifa: "4-5 ene 2026",
          fuente:
            "https://www.orbitz.com/Oslo-Hotels-Boutique-Hotel.0-0-d2702-tBoutiqueHotel.Travel-Guide-Filter-Hotels",
        },
      ],
      actividades: [
        {
          nombre: "Subir al tejado de la Ópera",
          descripcion:
            "Su tejado de mármol es público y ofrece vistas del fiordo y la ciudad.",
          enlace: "https://www.operaen.no",
        },
        {
          nombre: "Museo MUNCH",
          descripcion:
            "Gran museo dedicado a Edvard Munch, autor de 'El grito'.",
          enlace: "https://www.munch.no",
        },
        {
          nombre: "Parque de esculturas Vigeland",
          descripcion:
            "Más de 200 esculturas de Gustav Vigeland en el parque Frogner. Gratis.",
          enlace: "https://vigeland.museum.no",
        },
        {
          nombre: "Holmenkollen: trampolín y museo del esquí",
          descripcion:
            "El museo de esquí más antiguo del mundo y mirador en lo alto del trampolín.",
          enlace: "https://www.holmenkollen.com",
        },
        {
          nombre: "Museo Fram (Bygdøy)",
          descripcion:
            "Barco polar Fram y las expediciones al Ártico y la Antártida.",
          enlace: "https://frammuseum.no",
        },
        {
          nombre: "Crucero por el fiordo de Oslo",
          descripcion: "Paseo en barco entre las islas del fiordo.",
          enlace: "https://www.stromma.com/en-no/oslo/",
        },
      ],
      transporte_urbano: [
        {
          nombre: "Metro (T-bane)",
          descripcion:
            "5 líneas que comparten un túnel central bajo el centro.",
          enlace: "https://ruter.no/en/",
        },
        {
          nombre: "Tranvía (trikk)",
          descripcion: "6 líneas que cruzan la ciudad de este a oeste.",
          enlace: "https://ruter.no/en/",
        },
        {
          nombre: "Autobuses",
          descripcion: "Unas 50 líneas urbanas que completan la red.",
          enlace: "https://ruter.no/en/",
        },
        {
          nombre: "Ferris",
          descripcion:
            "Barcos a las islas del fiordo y a Bygdøy, con el billete de Ruter (zona 1).",
          enlace: "https://ruter.no/en/",
        },
        {
          nombre: "Trenes locales (Vy)",
          descripcion:
            "Cercanías integradas en la tarifa de Ruter dentro de las zonas.",
          enlace: "https://www.vy.no/en",
        },
        {
          nombre: "Bicicletas compartidas (Oslo Bysykkel)",
          descripcion: "Servicio de bicis públicas por estaciones.",
          enlace: "https://oslobysykkel.no/en",
        },
      ],
      nota_transporte:
        "Un mismo billete de Ruter vale para metro, tranvía, bus y ferris. El Oslo Pass incluye el transporte.",
    },
    {
      id: "varsovia",
      nombre: "Varsovia",
      pais: "Polonia",
      fotos: [
        {
          titulo: "Plaza del Mercado de la Ciudad Vieja",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Old_Town_Market_Square%2C_Warsaw_22.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Old_Town_Market_Square%2C_Warsaw_22.jpg",
        },
        {
          titulo: "Plaza del Castillo y Castillo Real",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Royal_Castle_Square_in_Warsaw%2C_2014.JPG?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Royal_Castle_Square_in_Warsaw%2C_2014.JPG",
        },
        {
          titulo: "Palacio de la Cultura y la Ciencia",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Palace_of_Culture_and_Science%2C_Warsaw_20.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Palace_of_Culture_and_Science%2C_Warsaw_20.jpg",
        },
        {
          titulo: "Palacio sobre el Agua, Parque Łazienki",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Pa%C5%82ac_na_wyspie%2C_%C5%81azienki_Kr%C3%B3lewskie%2C_Warszawa_2021.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Pa%C5%82ac_na_wyspie%2C_%C5%81azienki_Kr%C3%B3lewskie%2C_Warszawa_2021.jpg",
        },
        {
          titulo: "Palacio de Wilanów",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Wilan%C3%B3w_Palace.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Wilan%C3%B3w_Palace.jpg",
        },
        {
          titulo: "Panorama nocturno de Varsovia",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Panorama_of_Warsaw_by_night_%28cropped%29.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Panorama_of_Warsaw_by_night_%28cropped%29.jpg",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital y mayor ciudad de Polonia, a orillas del río Vístula. Destruida casi por completo en la Segunda Guerra Mundial, su Ciudad Vieja fue reconstruida y es Patrimonio de la Humanidad. Hoy es una capital moderna con rascacielos, grandes museos y la herencia de Chopin.",
        poblacion: {
          valor: 1866729,
          año: 2025,
          fuente: "https://en.wikipedia.org/wiki/Warsaw",
        },
        superficie_km2: 517.24,
        idioma: "Polaco",
        moneda: "Złoty polaco (PLN)",
        huso_horario: "UTC+1 (UTC+2 en verano)",
        fundacion: "Siglo XIII",
        enlaces: [
          "https://es.wikipedia.org/wiki/Varsovia",
          "https://warsawtour.pl/en/",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Pierogi ruskie",
          descripcion:
            "Empanadillas rellenas de patata, queso y cebolla; el plato más asociado a Varsovia.",
          enlace: "https://tablejourney.com/poland/warsaw/signature-dishes/",
        },
        {
          nombre: "Bigos",
          descripcion:
            "'Guiso del cazador' con chucrut, col, carnes y salchicha.",
          enlace:
            "https://www.lonelyplanet.com/articles/what-to-eat-and-drink-in-poland",
        },
        {
          nombre: "Żurek",
          descripcion:
            "Sopa agria de centeno fermentado con salchicha y huevo, a veces en pan.",
          enlace: "https://wonderfulwanderings.com/poland/food",
        },
        {
          nombre: "Gołąbki",
          descripcion: "Hojas de col rellenas de carne picada y arroz o kasza.",
          enlace: "https://wonderfulwanderings.com/poland/food",
        },
        {
          nombre: "Zapiekanka",
          descripcion:
            "Media baguette gratinada con champiñones, queso y kétchup; comida callejera.",
          enlace:
            "https://www.nomadotravel.app/en/guides/what-to-eat-in-warsaw",
        },
        {
          nombre: "Pączki",
          descripcion:
            "Rosquillas fritas rellenas, típicas de las pastelerías varsovianas.",
          enlace:
            "https://www.lonelyplanet.com/articles/what-to-eat-and-drink-in-poland",
        },
      ],
      hoteles: [
        {
          nombre: "Jess Hotel & Spa Warsaw Old Town",
          precio_noche_habitacion_doble: "231 USD",
          precio_noche_por_persona: "115.5 USD",
          precio_noche_por_persona_eur_aprox: 103,
          fechas_de_la_tarifa: "tarifa publicada",
          fuente: "https://hu.hotels.com/ho1047212224",
        },
        {
          nombre: "Teatro Hotel - Destigo Hotels",
          precio_noche_habitacion_doble: "138 USD",
          precio_noche_por_persona: "69 USD",
          precio_noche_por_persona_eur_aprox: 61,
          fechas_de_la_tarifa: "tarifa publicada",
          fuente: "https://hu.hotels.com/ho1047212224",
        },
        {
          nombre: "Sofitel Warsaw Victoria",
          precio_noche_habitacion_doble: "113 USD",
          precio_noche_por_persona: "56.5 USD",
          precio_noche_por_persona_eur_aprox: 50,
          fechas_de_la_tarifa: "15-16 nov",
          fuente: "https://www.hotels.com/es/ho3514034336/",
        },
        {
          nombre: "Polonia Palace Hotel",
          precio_noche_habitacion_doble: "101 USD",
          precio_noche_por_persona: "50.5 USD",
          precio_noche_por_persona_eur_aprox: 45,
          fechas_de_la_tarifa: "24-25 jul",
          fuente:
            "https://www.travelocity.com/discover/poland/masovian-voivodeship/warsaw.d178317/things-to-do/day-trips",
        },
        {
          nombre: "NYX Hotel Warsaw by Leonardo Hotels",
          precio_noche_habitacion_doble: "94 USD",
          precio_noche_por_persona: "47 USD",
          precio_noche_por_persona_eur_aprox: 42,
          fechas_de_la_tarifa: "3-4 ago",
          fuente: "https://lookup.hotels.com/de1036999/hotels-warsaw-poland",
        },
        {
          nombre: "Vienna House by Wyndham Mokotow Warsaw",
          precio_noche_habitacion_doble: "76 USD",
          precio_noche_por_persona: "38 USD",
          precio_noche_por_persona_eur_aprox: 34,
          fechas_de_la_tarifa: "24-25 ago",
          fuente: "https://lookup.hotels.com/de1036999/hotels-warsaw-poland",
        },
      ],
      actividades: [
        {
          nombre: "Ciudad Vieja y Castillo Real",
          descripcion:
            "Pasear por la Ciudad Vieja reconstruida y visitar los salones del Castillo Real.",
          enlace: "https://www.zamek-krolewski.pl/en",
        },
        {
          nombre: "Museo del Alzamiento de Varsovia",
          descripcion:
            "Museo interactivo sobre la insurrección de 1944. Cierra los martes.",
          enlace: "https://www.1944.pl/en",
        },
        {
          nombre: "Museo POLIN",
          descripcion:
            "Historia de los judíos polacos; uno de los mejores museos de historia de Europa.",
          enlace: "https://polin.pl/en",
        },
        {
          nombre: "Centro de Ciencias Copérnico",
          descripcion:
            "Más de 400 experimentos interactivos junto al Vístula. Conviene reservar.",
          enlace: "https://www.kopernik.org.pl/en",
        },
        {
          nombre: "Parque Łazienki",
          descripcion:
            "Palacio sobre el Agua y conciertos gratuitos de Chopin en verano.",
          enlace: "https://www.lazienki-krolewskie.pl/en",
        },
        {
          nombre: "Terraza del Palacio de la Cultura",
          descripcion:
            "Mirador en el piso 30 del edificio más alto de Polonia.",
          enlace: "https://pkin.pl/en",
        },
      ],
      transporte_urbano: [
        {
          nombre: "Metro",
          descripcion: "2 líneas (M1 y M2).",
          enlace: "https://www.wtp.waw.pl/en/",
        },
        {
          nombre: "Tranvía",
          descripcion: "Extensa red de tranvías por toda la ciudad.",
          enlace: "https://www.wtp.waw.pl/en/",
        },
        {
          nombre: "Autobuses",
          descripcion: "Líneas diurnas y nocturnas.",
          enlace: "https://www.wtp.waw.pl/en/",
        },
        {
          nombre: "SKM (tren urbano rápido)",
          descripcion:
            "Trenes urbanos con el mismo billete, incluido el aeropuerto Chopin.",
          enlace: "https://www.wtp.waw.pl/en/",
        },
        {
          nombre: "Bicicletas públicas Veturilo",
          descripcion: "Sistema de bicicletas compartidas por estaciones.",
          enlace: "https://www.veturilo.waw.pl",
        },
        {
          nombre: "Taxis y VTC",
          descripcion:
            "Disponibles en toda la ciudad; usar paradas oficiales en el aeropuerto.",
          enlace: "https://audiala.com/en/poland/warsaw/first-time-tips",
        },
      ],
      nota_transporte:
        "Metro, tranvía, autobús y SKM comparten billete (ZTM Varsovia).",
    },
    {
      id: "londres",
      nombre: "Londres",
      pais: "Reino Unido",
      fotos: [
        {
          titulo: "Tower Bridge desde el Támesis",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/London%2C_Tower_Bridge_--_2016_--_4772.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:London%2C_Tower_Bridge_--_2016_--_4772.jpg",
        },
        {
          titulo: "Palacio de Westminster y Big Ben",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Houses_of_Parliament_in_2022.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Houses_of_Parliament_in_2022.jpg",
        },
        {
          titulo: "London Eye",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/London_Eye_from_Westminster_Bridge_in_London.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:London_Eye_from_Westminster_Bridge_in_London.jpg",
        },
        {
          titulo: "Palacio de Buckingham",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Buckingham_Palace%2C_London_-_April_2009.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Buckingham_Palace%2C_London_-_April_2009.jpg",
        },
        {
          titulo: "Catedral de San Pablo",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/St_Paul%27s_Cathedral%2C_London_%288287719102%29.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:St_Paul%27s_Cathedral%2C_London_%288287719102%29.jpg",
        },
        {
          titulo: "Torre Blanca, Torre de Londres",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Tower_of_London_White_Tower.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Tower_of_London_White_Tower.jpg",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital del Reino Unido, a orillas del Támesis. Fundada por los romanos como Londinium, es una de las grandes capitales culturales y financieras del mundo, con museos gratuitos, la monarquía, teatros del West End y barrios muy diversos.",
        poblacion: {
          valor: 9089736,
          año: 2024,
          fuente: "https://citypopulation.de/en/uk/london/E12000007__london/",
        },
        superficie_km2: 1572,
        idioma: "Inglés",
        moneda: "Libra esterlina (GBP)",
        huso_horario: "UTC+0 (UTC+1 en verano)",
        fundacion: "c. 47 d. C. (Londinium)",
        enlaces: [
          "https://es.wikipedia.org/wiki/Londres",
          "https://www.visitlondon.com",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Fish and chips",
          descripcion:
            "Pescado rebozado (bacalao o eglefino) con patatas fritas y guisantes.",
          enlace:
            "https://www.goatsontheroad.com/traditional-foods-to-try-in-london/",
        },
        {
          nombre: "Pie and mash",
          descripcion:
            "Pastel de carne con puré y salsa 'liquor' de perejil, clásico del East End.",
          enlace:
            "https://www.ba.com/destinations/london/travel-guide/london-food",
        },
        {
          nombre: "Jellied eels",
          descripcion:
            "Anguilas en gelatina, el plato más londinense del East End.",
          enlace:
            "https://www.goatsontheroad.com/traditional-foods-to-try-in-london/",
        },
        {
          nombre: "Sunday roast",
          descripcion:
            "Asado dominical con Yorkshire pudding, verduras y gravy.",
          enlace: "https://www.visitbritain.com/ae/ar/node/1475",
        },
        {
          nombre: "Full English breakfast",
          descripcion:
            "Desayuno con huevos, beicon, salchicha, alubias y tostadas.",
          enlace: "https://devourtours.com/blog/traditional-foods-london/",
        },
        {
          nombre: "Bangers and mash",
          descripcion: "Salchichas con puré de patata y salsa de cebolla.",
          enlace:
            "https://jetsettingfools.com/famous-london-food-what-to-eat-in-london/",
        },
      ],
      hoteles: [
        {
          nombre: "Corinthia London",
          precio_noche_habitacion_doble: "809 USD",
          precio_noche_por_persona: "404.5 USD",
          precio_noche_por_persona_eur_aprox: 360,
          fechas_de_la_tarifa: "tarifa publicada",
          fuente:
            "https://www.orbitz.com/London-Hotels-Luxury-Hotel.0-0-d178279-tLuxuryHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "The Landmark London",
          precio_noche_habitacion_doble: "400 USD",
          precio_noche_por_persona: "200 USD",
          precio_noche_por_persona_eur_aprox: 178,
          fechas_de_la_tarifa: "22-23 feb",
          fuente: "https://it.hotels.com/ho148374",
        },
        {
          nombre: "Sea Containers London",
          precio_noche_habitacion_doble: "328 USD",
          precio_noche_por_persona: "164 USD",
          precio_noche_por_persona_eur_aprox: 146,
          fechas_de_la_tarifa: "tarifa publicada",
          fuente:
            "https://orbitz.com/London-City-Centre-London-Hotels-Luxury-Hotel.0-n6195474-0-tLuxuryHotel.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Strand Palace Hotel",
          precio_noche_habitacion_doble: "155 USD",
          precio_noche_por_persona: "77.5 USD",
          precio_noche_por_persona_eur_aprox: 69,
          fechas_de_la_tarifa: "29-30 mar",
          fuente: "https://es.hotels.com/ho715569440",
        },
        {
          nombre: "Park Plaza London Riverbank",
          precio_noche_habitacion_doble: "146 USD",
          precio_noche_por_persona: "73 USD",
          precio_noche_por_persona_eur_aprox: 65,
          fechas_de_la_tarifa: "29-30 mar",
          fuente: "https://es.hotels.com/ho715569440",
        },
        {
          nombre: "Kensington House Hotel",
          precio_noche_habitacion_doble: "78 USD",
          precio_noche_por_persona: "39 USD",
          precio_noche_por_persona_eur_aprox: 35,
          fechas_de_la_tarifa: "15-16 feb",
          fuente: "https://at.hotels.com/ho580119",
        },
      ],
      actividades: [
        {
          nombre: "Torre de Londres",
          descripcion:
            "Fortaleza medieval donde se custodian las Joyas de la Corona.",
          enlace: "https://www.hrp.org.uk/tower-of-london/",
        },
        {
          nombre: "British Museum",
          descripcion:
            "Uno de los museos más importantes del mundo. Entrada gratuita.",
          enlace: "https://www.britishmuseum.org",
        },
        {
          nombre: "Subir al London Eye",
          descripcion:
            "Noria de 135 m con vistas sobre el Támesis y Westminster.",
          enlace: "https://www.londoneye.com",
        },
        {
          nombre: "Cambio de guardia en Buckingham",
          descripcion: "Ceremonia de la Guardia Real frente al palacio.",
          enlace: "https://www.householddivision.org.uk",
        },
        {
          nombre: "Musical en el West End",
          descripcion: "Distrito de teatros con los musicales más famosos.",
          enlace: "https://officiallondontheatre.com",
        },
        {
          nombre: "Borough Market",
          descripcion:
            "Mercado gastronómico histórico junto al Puente de Londres.",
          enlace: "https://boroughmarket.org.uk",
        },
      ],
      transporte_urbano: [
        {
          nombre: "Metro (London Underground, 'the Tube')",
          descripcion: "11 líneas; el metro más antiguo del mundo.",
          enlace: "https://tfl.gov.uk/modes/tube/",
        },
        {
          nombre: "Elizabeth line",
          descripcion:
            "Línea ferroviaria este-oeste que cruza el centro y llega a Heathrow.",
          enlace: "https://tfl.gov.uk/modes/elizabeth-line/",
        },
        {
          nombre: "London Overground y DLR",
          descripcion:
            "Trenes urbanos de superficie y metro ligero automático (Docklands).",
          enlace: "https://tfl.gov.uk/modes/london-overground/",
        },
        {
          nombre: "Autobuses de dos pisos",
          descripcion:
            "Red muy extensa, con servicios nocturnos. Solo pago sin efectivo.",
          enlace: "https://tfl.gov.uk/modes/buses/",
        },
        {
          nombre: "Barcos por el Támesis y teleférico",
          descripcion:
            "Uber Boat by Thames Clippers y el teleférico IFS Cloud Cable Car.",
          enlace: "https://tfl.gov.uk/modes/river/",
        },
        {
          nombre: "Bicicletas Santander Cycles y tranvía",
          descripcion:
            "Bicis públicas por estaciones; tranvía en el sur de Londres.",
          enlace: "https://tfl.gov.uk/modes/cycling/santander-cycles",
        },
      ],
      nota_transporte:
        "Se paga con tarjeta Oyster o con tarjeta bancaria contactless; existe tope diario.",
    },
    {
      id: "berlin",
      nombre: "Berlín",
      pais: "Alemania",
      fotos: [
        {
          titulo: "Puerta de Brandeburgo",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Brandenburger_Tor_abends.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg",
        },
        {
          titulo: "Edificio del Reichstag",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Reichstag_building_Berlin_view_from_west_before_sunset.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Reichstag_building_Berlin_view_from_west_before_sunset.jpg",
        },
        {
          titulo: "Catedral de Berlín (Berliner Dom)",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin%2C_Mitte%2C_Lustgarten%2C_Dom.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Berlin%2C_Mitte%2C_Lustgarten%2C_Dom.jpg",
        },
        {
          titulo: "East Side Gallery",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Kani_Alavi%2C_East_Side_Gallery_Berlin.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Kani_Alavi%2C_East_Side_Gallery_Berlin.jpg",
        },
        {
          titulo: "Torre de Televisión (Fernsehturm)",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin%2C_Fernsehturm_am_Alexanderplatz_--_2011_--_1.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Berlin%2C_Fernsehturm_am_Alexanderplatz_--_2011_--_1.jpg",
        },
        {
          titulo: "Palacio de Charlottenburg",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_-_Schloss-Charlottenburg.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Berlin_-_Schloss-Charlottenburg.jpg",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital y ciudad más grande de Alemania, a orillas del río Spree. Dividida por el Muro entre 1961 y 1989, hoy es símbolo de la reunificación y una de las capitales culturales más vivas de Europa, con la Isla de los Museos (Patrimonio de la Humanidad) y una gran vida nocturna.",
        poblacion: {
          valor: 3913644,
          año: 2025,
          nota: "habitantes empadronados a 31-12-2025",
          fuente:
            "https://www.berliner-kurier.de/berlin/berlin-waechst-und-wird-immer-internationaler-li.10019531",
        },
        idioma: "Alemán",
        moneda: "Euro (EUR)",
        huso_horario: "UTC+1 (UTC+2 en verano)",
        primera_mencion: 1237,
        enlaces: [
          "https://es.wikipedia.org/wiki/Berl%C3%ADn",
          "https://www.visitberlin.de/es",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Currywurst",
          descripcion:
            "Salchicha con salsa de tomate y curry, inventada en Berlín en 1949.",
          enlace:
            "https://www.berlinwalk.com/post/what-to-eat-in-berlin-12-must-try-local-foods",
        },
        {
          nombre: "Döner kebab",
          descripcion:
            "Versión berlinesa del kebab, con ensalada y salsa de yogur; una institución local.",
          enlace:
            "https://www.berlin.de/en/tourism/insider-tips/5150899-5766508-berliner-spezialitaeten-die-man-probiert.en.html",
        },
        {
          nombre: "Eisbein",
          descripcion:
            "Codillo de cerdo cocido, servido con puré de guisantes y chucrut.",
          enlace: "https://www.lingoda.com/blog/en/best-food-in-berlin/",
        },
        {
          nombre: "Buletten",
          descripcion:
            "Hamburguesas caseras berlinesas, entre albóndiga y filete ruso.",
          enlace:
            "https://www.berlin.de/en/tourism/insider-tips/5150899-5766508-berliner-spezialitaeten-die-man-probiert.en.html",
        },
        {
          nombre: "Berliner Pfannkuchen",
          descripcion:
            "Rosquilla frita rellena de mermelada (fuera de Berlín se llama 'Berliner').",
          enlace:
            "https://www.toursofberlin.com/post/what-to-eat-in-berlin-the-essential-local-dishes-every-visitor-must-try",
        },
        {
          nombre: "Königsberger Klopse",
          descripcion: "Albóndigas en salsa blanca con alcaparras.",
          enlace:
            "https://freewalkingtour.com/blog/food-in-berlin-11-traditional-german-dishes/",
        },
      ],
      hoteles: [
        {
          nombre: "Hotel Adlon Kempinski",
          precio_noche_habitacion_doble: "340 USD",
          precio_noche_por_persona: "170 USD",
          precio_noche_por_persona_eur_aprox: 151,
          fechas_de_la_tarifa: "15-16 mar",
          fuente: "https://es.hotels.com/ho133317",
        },
        {
          nombre: "Hilton Berlin",
          precio_noche_habitacion_doble: "159 USD",
          precio_noche_por_persona: "79.5 USD",
          precio_noche_por_persona_eur_aprox: 71,
          fechas_de_la_tarifa: "14-15 sep",
          fuente:
            "https://www.expedia.com/es/Berlin-Hoteles-Hoteles-Con-Agua-Termal.0-0-d179892-tHotelesconaguatermal.Guia-Viajes-Filter-Hoteles",
        },
        {
          nombre: "STAYERY Berlin Friedrichshain",
          precio_noche_habitacion_doble: "99 USD",
          precio_noche_por_persona: "49.5 USD",
          precio_noche_por_persona_eur_aprox: 44,
          fechas_de_la_tarifa: "1-2 mar",
          fuente: "https://es.hotels.com/ho133317",
        },
        {
          nombre: "NYX Hotel Berlin Köpenick by Leonardo Hotels",
          precio_noche_habitacion_doble: "88 USD",
          precio_noche_por_persona: "44 USD",
          precio_noche_por_persona_eur_aprox: 39,
          fechas_de_la_tarifa: "8-9 mar",
          fuente: "https://es.hotels.com/ho133317",
        },
        {
          nombre: "Premier Inn Berlin Alexanderplatz",
          precio_noche_habitacion_doble: "69 USD",
          precio_noche_por_persona: "34.5 USD",
          precio_noche_por_persona_eur_aprox: 31,
          fechas_de_la_tarifa: "28-29 sep",
          fuente:
            "https://www.expedia.com/es/Berlin-Hoteles-Hoteles-Con-Agua-Termal.0-0-d179892-tHotelesconaguatermal.Guia-Viajes-Filter-Hoteles",
        },
        {
          nombre: "Arco Smart Hotel Berlin",
          precio_noche_habitacion_doble: "58 USD",
          precio_noche_por_persona: "29 USD",
          precio_noche_por_persona_eur_aprox: 26,
          fechas_de_la_tarifa: "15-16 mar",
          fuente: "https://es.hotels.com/ho133317",
        },
      ],
      actividades: [
        {
          nombre: "Cúpula del Reichstag",
          descripcion:
            "Subida gratuita a la cúpula de cristal del Parlamento (reserva previa).",
          enlace: "https://www.bundestag.de/en",
        },
        {
          nombre: "Isla de los Museos",
          descripcion:
            "Cinco museos, entre ellos el Pergamon y el Neues Museum (Nefertiti).",
          enlace: "https://www.smb.museum/en/",
        },
        {
          nombre: "Memorial del Muro (Bernauer Straße)",
          descripcion: "Tramo original del Muro con la franja de la muerte.",
          enlace: "https://www.stiftung-berliner-mauer.de/en",
        },
        {
          nombre: "Torre de Televisión",
          descripcion:
            "Mirador a 203 m en Alexanderplatz, el edificio más alto de Alemania.",
          enlace: "https://tv-turm.de/en/",
        },
        {
          nombre: "East Side Gallery",
          descripcion:
            "1,3 km del Muro pintados por artistas de todo el mundo en 1990.",
          enlace: "https://www.stiftung-berliner-mauer.de/en",
        },
        {
          nombre: "Palacio de Charlottenburg",
          descripcion: "El mayor palacio de Berlín, con jardines barrocos.",
          enlace: "https://www.spsg.de/en/",
        },
      ],
      transporte_urbano: [
        {
          nombre: "U-Bahn (metro)",
          descripcion: "9 líneas, la mayoría subterráneas.",
          enlace: "https://www.bvg.de/en",
        },
        {
          nombre: "S-Bahn (tren urbano)",
          descripcion:
            "Trenes urbanos y de cercanías, incluido el 'Ring' circular y el aeropuerto BER.",
          enlace: "https://sbahn.berlin/en/",
        },
        {
          nombre: "Tranvía (Straßenbahn)",
          descripcion: "Red amplia, sobre todo en el antiguo Berlín Este.",
          enlace: "https://www.bvg.de/en",
        },
        {
          nombre: "Autobuses",
          descripcion: "Las líneas 100 y 200 recorren los grandes monumentos.",
          enlace: "https://www.bvg.de/en",
        },
        {
          nombre: "Ferris de la BVG",
          descripcion: "Barcos en los lagos y ríos con el billete normal.",
          enlace: "https://www.bvg.de/en",
        },
        {
          nombre: "Bicicletas y patinetes compartidos",
          descripcion: "Ciudad muy ciclable con varios servicios de alquiler.",
          enlace: "https://www.visitberlin.de/en",
        },
      ],
      nota_transporte:
        "Todo el transporte usa el billete del VBB por zonas AB/ABC.",
    },
    {
      id: "riga",
      nombre: "Riga",
      pais: "Letonia",
      fotos: [
        {
          titulo: "Casco antiguo desde el río Daugava",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Old_city_of_Riga_from_M%C5%ABkusalas_iela.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Old_city_of_Riga_from_M%C5%ABkusalas_iela.jpg",
        },
        {
          titulo: "Casa de los Cabezas Negras",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/House_of_Blackheads%2C_Riga.JPG?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:House_of_Blackheads%2C_Riga.JPG",
        },
        {
          titulo: "Monumento a la Libertad",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Freedom_Monument%2C_Riga_%2809.09.2022%29.01.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Freedom_Monument%2C_Riga_%2809.09.2022%29.01.jpg",
        },
        {
          titulo: "Edificio Art Nouveau en Alberta iela",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Riga_Alberta_iela_2a.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Riga_Alberta_iela_2a.jpg",
        },
        {
          titulo: "Pabellones del Mercado Central",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Riga_Central_Market.02.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Riga_Central_Market.02.jpg",
        },
        {
          titulo: "Plaza de la Catedral (Doma laukums)",
          url_imagen:
            "https://commons.wikimedia.org/wiki/Special:FilePath/Riga_-_Dome_Square_-_Doma_laukums_-_panoramio.jpg?width=1280",
          url_ficha:
            "https://commons.wikimedia.org/wiki/File:Riga_-_Dome_Square_-_Doma_laukums_-_panoramio.jpg",
        },
      ],
      informacion_general: {
        descripcion:
          "Capital y mayor ciudad de Letonia y de los países bálticos, en la desembocadura del río Daugava. Su centro histórico es Patrimonio de la Humanidad por su arquitectura medieval y por tener una de las mayores concentraciones de edificios Art Nouveau del mundo.",
        poblacion: {
          valor: 609489,
          año: 2023,
          fuente: "https://EN.wikipedia.com/wiki/Riga",
        },
        superficie_km2: 304,
        idioma: "Letón",
        moneda: "Euro (EUR)",
        huso_horario: "UTC+2 (UTC+3 en verano)",
        fundacion: 1201,
        enlaces: [
          "https://es.wikipedia.org/wiki/Riga",
          "https://www.liveriga.com/en/",
        ],
      },
      platos_tipicos: [
        {
          nombre: "Pelēkie zirņi ar speķi",
          descripcion:
            "Plato nacional: guisantes grises con beicon y cebolla, con kéfir.",
          enlace: "https://tablejourney.com/latvia/riga/",
        },
        {
          nombre: "Rupjmaize",
          descripcion: "Pan negro de centeno, base de la cocina letona.",
          enlace: "https://www.nomadotravel.app/en/guides/riga-food-guide",
        },
        {
          nombre: "Šprotes",
          descripcion:
            "Espadines del Báltico ahumados, servidos sobre pan de centeno.",
          enlace: "https://tablejourney.com/latvia/riga/signature-dishes/",
        },
        {
          nombre: "Pīrāgi",
          descripcion: "Bollitos rellenos de beicon y cebolla.",
          enlace: "https://tablejourney.com/latvia/riga/signature-dishes/",
        },
        {
          nombre: "Sklandrausis",
          descripcion: "Tartaleta de masa de centeno con patata y zanahoria.",
          enlace: "https://www.nomadotravel.app/en/guides/riga-food-guide",
        },
        {
          nombre: "Maizes zupa",
          descripcion:
            "Postre: 'sopa' dulce de pan de centeno y frutos secos con nata montada.",
          enlace: "https://www.willflyforfood.net/latvian-food/",
        },
      ],
      hoteles: [
        {
          nombre: "Grand Hotel Kempinski Riga",
          precio_noche_habitacion_doble: "278 USD",
          precio_noche_por_persona: "139 USD",
          precio_noche_por_persona_eur_aprox: 124,
          fechas_de_la_tarifa: "20-21 abr",
          fuente: "https://www.hotels.com/ho373602/",
        },
        {
          nombre: "Grand Palace Hotel - Small Luxury Hotels of the World",
          precio_noche_habitacion_doble: "160 USD",
          precio_noche_por_persona: "80 USD",
          precio_noche_por_persona_eur_aprox: 71,
          fechas_de_la_tarifa: "27-28 jul",
          fuente:
            "https://www.expedia.com/Riga-Hotels-Carlson.0-0-d6056778--bCarlson.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Radisson Blu Latvija Conference & Spa Hotel",
          precio_noche_habitacion_doble: "114 USD",
          precio_noche_por_persona: "57 USD",
          precio_noche_por_persona_eur_aprox: 51,
          fechas_de_la_tarifa: "13-14 sep",
          fuente:
            "https://www.orbitz.com/Destinations-In-Latvia.d97.Hotel-Destinations",
        },
        {
          nombre: "Gutenbergs Hotel",
          precio_noche_habitacion_doble: "103 USD",
          precio_noche_por_persona: "51.5 USD",
          precio_noche_por_persona_eur_aprox: 46,
          fechas_de_la_tarifa: "29-30 jul",
          fuente:
            "https://www.expedia.com/Riga-Hotels-Carlson.0-0-d6056778--bCarlson.Travel-Guide-Filter-Hotels",
        },
        {
          nombre: "Neiburgs Hotel",
          precio_noche_habitacion_doble: "95 USD",
          precio_noche_por_persona: "47.5 USD",
          precio_noche_por_persona_eur_aprox: 42,
          fechas_de_la_tarifa: "22-23 feb",
          fuente: "https://www.hotels.com/de805270/hotels-riga-latvia/",
        },
        {
          nombre: "Wellton Riverside SPA Hotel",
          precio_noche_habitacion_doble: "66 USD",
          precio_noche_por_persona: "33 USD",
          precio_noche_por_persona_eur_aprox: 29,
          fechas_de_la_tarifa: "tarifa publicada",
          fuente:
            "https://www.travelocity.com/riga.d6056778.Destination-Travel-Guides",
        },
      ],
      actividades: [
        {
          nombre: "Subir a la torre de San Pedro",
          descripcion: "Mirador a 72 m sobre el casco antiguo.",
          enlace: "https://www.liveriga.com/en/94-top-sights",
        },
        {
          nombre: "Barrio Art Nouveau y su museo",
          descripcion:
            "Fachadas de Mikhail Eisenstein en Alberta iela y el Museo Art Nouveau.",
          enlace: "https://jugendstils.riga.lv",
        },
        {
          nombre: "Mercado Central",
          descripcion:
            "Uno de los mayores mercados de Europa, en antiguos hangares de zepelines.",
          enlace: "https://www.liveriga.com/en/94-top-sights",
        },
        {
          nombre: "Casco antiguo y Casa de los Cabezas Negras",
          descripcion:
            "Plaza del Ayuntamiento, los Tres Hermanos y calles medievales.",
          enlace: "https://www.liveriga.com/en/94-top-sights",
        },
        {
          nombre: "Catedral de Riga (Doms)",
          descripcion:
            "Catedral medieval con un órgano histórico; conciertos frecuentes.",
          enlace: "https://doms.lv",
        },
        {
          nombre: "Museo Etnográfico al Aire Libre",
          descripcion:
            "Casas rurales tradicionales junto al lago Jugla, a 12 km del centro.",
          enlace: "https://brivdabasmuzejs.lv",
        },
      ],
      transporte_urbano: [
        {
          nombre: "Tranvía",
          descripcion: "7 rutas.",
          enlace: "https://www.rigassatiksme.lv/en/",
        },
        {
          nombre: "Trolebús",
          descripcion: "22 rutas.",
          enlace: "https://www.rigassatiksme.lv/en/",
        },
        {
          nombre: "Autobuses",
          descripcion: "50 rutas, con autobuses nocturnos los fines de semana.",
          enlace: "https://www.rigassatiksme.lv/en/",
        },
        {
          nombre: "Minibuses",
          descripcion: "Rutas de minibús que complementan la red.",
          enlace: "https://www.latvia.travel/en/public-transport",
        },
        {
          nombre: "Tren de cercanías",
          descripcion: "Conecta Riga con Jūrmala y otras localidades.",
          enlace: "https://www.vivi.lv/en/",
        },
        {
          nombre: "Billetes de tiempo (24 h, 3 y 5 días)",
          descripcion:
            "Válidos en tranvía, trolebús y autobús de Rīgas satiksme.",
          enlace:
            "https://www.rigassatiksme.lv/en/tickets-and-e-ticket/types-and-prices-of-tickets/time-ticket",
        },
      ],
      nota_transporte: "Hay que validar el billete en cada vehículo al subir.",
    },
  ],
};

export const ciudades = datos.ciudades;
