// BASE DE DATOS
const dbAnimes = {
    "nana": {
        // --- 1. DATOS PARA LA PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Nana [Dual audio] [47/47 + recaps]",
        portada: "https://pbs.twimg.com/media/GbvW_LgWAAAYY8L?format=jpg&name=large",
        
        // --- 2. DATOS PARA EL BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Nana",  
        portadaBusqueda: "https://pbs.twimg.com/media/GbtujYJWcBc2Y75?format=jpg&name=4096x4096", 
        
        sinopsis: `
            La historia sigue a Nana Osaki y Nana Komatsu, dos chicas con el mismo nombre que se encuentran por casualidad en un tren<br>
            camino a Tokyo. Debido a una gran nevada el tren tarda más de lo previsto en llegar a su destino...
        `,
        
        // La lógica de JavaScript extraerá "Demografía" y "Año" de aquí automáticamente
        ficha: [
            "Titulo: Nana",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Morio Asaka",
            "Estudio de animación: Madhouse",
            "Demografía: Josei",
            "Género: Drama, música, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 47 + recaps",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 45,78GB",
            "Audio: Español y Japonés",
            "Subs: Español"
            
        ],

        // Imagen de la tira de frames (si se deja en blanco "", la sección se ocultará)
        capturas: "https://pbs.twimg.com/media/GbvZBLnWABA0Dzi?format=jpg&name=4096x4096",

        // --- 3. 🐽 NUEVO: ENLACES OFICIALES ---
        // Plataformas soportadas: Netflix, Crunchyroll, Prime, Max/HBO, Disney, Mercado Play, Pluto
        enlacesOficiales: [
            { plataforma: "Netflix", url: "https://www.netflix.com/search?q=nana&jbv=70205010" },
        ],

        // --- 4. ENLACES DE DESCARGA (Links Acortados) ---
        tipoDescarga: "secciones", // Puede ser "secciones" o dejarlo vacío para enlaces directos
        descargas: [
            {
                titulo: "Capítulos 1-16",
                links: [ { servidor: "drive", url: "https://exe.io/Nana1GD" } ]
            },
            {
                titulo: "Capítulos 17-30",
                links: [ { servidor: "drive", url: "https://exe.io/Nana2GD" } ]
            },

            {
                titulo: "Capítulos 31-44",
                links: [ { servidor: "drive", url: "https://exe.io/Nana3GD" } ]
            },

            {
                titulo: "Capítulos 45-47",
                links: [ { servidor: "drive", url: "https://drive.google.com/drive/folders/1ZO5GK9FO37J9-RVkAizVvPInIR4CLIW0" } ]
            }


        ]
    },
    
    // ... el siguiente anime iría aquí

"paradise-kiss": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Paradise Kiss [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/GdrMx5wXoAA_EH-?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Paradise Kiss",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEGWJKWgAAf0M-?format=jpg&name=large",

        sinopsis: `
            Yukari es la típica estudiante de instituto que obedece a sus padres y va a clases particulares,<br>
            pero un día se cruza con un grupito de estudiantes estrafalarios de una famosa escuela de diseño cuyo sueño<br>
            es vender la ropa que ellos mismos diseñan y confeccionan bajo el sello de Paradise Kiss o 'ParaKiss'.<br><br>
            
            Los chicos necesitan una modelo y piensan que Yukari se ajusta a la perfección a su imagen de la marca ParaKiss.<br>
            Es en ese momento cuando Yukari se detiene a pensar en su pasado y su futuro y se da cuenta de que no está disfrutando de la vida.<br><br>
            
            ¿Decidirá Yukari romper con los moldes y convertirse en la modelo de estos chicos apasionados y entusiastas?
        `,

        ficha: [
            "Titulo: Paradise Kiss",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Osamu Kobayashi",
            "Estudio de animación: Madhouse",
            "Demografía: Josei",
            "Género: Drama, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,72GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrM1ygW4AMjEcI?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ParadisekissGD" }
        ]
    },

    "sakamichi-no-apollon": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sakamichi no Apollon [Tri audio] [12/12]",
        portada: "https://pbs.twimg.com/media/GcdktjeXIAAJUuZ?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sakamichi No Apollon",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuEAMxWAAkbkgb?format=jpg&name=large",

        sinopsis: `
            La historia gira en torno a Nishimi Kaoru, un estudiante de primer año de Preparatoria que tiene que mudarse a Sasebo,<br>
            en Nagasaki, para vivir con sus familiares después de que su padre muere.
        `,

        ficha: [
            "Titulo: Sakamichi No Apollon",
            "Año: 2012",
            "Formato: Serie TV",
            "Director: Shinichirō Watanabe",
            "Estudio de animación: MAPPA, Tezuka Productions",
            "Demografía: Josei",
            "Género: Coming-of-age, drama, música, recuentos de la vida, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,67GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gcdk3qLWAAA8xGW?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/SakamichiGD" }
        ]
    },

    "gokusen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Gokusen [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/Gcdyl9RW0AAlw8I?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gokusen",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuEWM1W8BoaP2k?format=jpg&name=medium",

        sinopsis: `
            Kumiko es la nieta de un jefe yakuza. Al fallecer sus padres a muy temprana edad, su abuelo no tuvo descendientes, y por ello,<br>Kumiko es la única heredera del negocio familiar. A pesar de eso, la joven quiere ser maestra, consiguiendo la aprobación<br>
            de su abuelo pero no la de otros familiares. Kumiko se convierte en maestra de una escuela para hombres,<br>
            los delincuentes de su clase le apodan Yankumi, a ella le apasiona la enseñanza y les da lecciones de vida<br>
            aparte de las materias de la escuela; a pesar de ser buena y bien recibida, debe esconder su relación con los yakuza.<br>
            Es una chica un poco agresiva pero poco a poco avanza su relación con sus estudiantes, llega a protegerlos y cuidarlos,<br>
            incluso cuando cometen alguna travesura fuera de la escuela.<br>
            La joven maestra muestra dos vidas: su relación diaria con los yakuza, quienes le llaman Ojou, y su vida escolar, llena de sorpresas.
        `,

        ficha: [
            "Titulo: Gokusen",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Masami Sato",
            "Estudio de animación: Madhouse",
            "Demografía: Josei",
            "Género: Comedia, acción, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640X480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 669,3MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gcdyi1jWUAABaAG?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GokusenGD" },
            { servidor: "mega", url: "https://exe.io/GokusenMG" }
        ]
    },

    "nodame-cantabile": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Nodame Cantabile [Dual audiol] [24/24]",
        portada: "https://pbs.twimg.com/media/GdNrr-lXMAAOtZI?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Nodame Cantabile",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvEk69W4AsvlGB?format=jpg&name=medium",

        sinopsis: `
            Shinichi Chiaki es uno de los mejores estudiantes de piano del conservatorio, así como un excelente violinista<br>
            pero su verdadero sueño es seguir los pasos de su mentor, Sebastiano Viera, y convertirse en un director de orquesta.<br>
            Tras una disputa con su tutor de piano, Chiaki es transferido a las aulas de los "casos perdidos",<br>
            donde conoce a Megumi Noda, alias Nodame. Una chica un tanto extravagante de segundo año intérprete de piano<br>
            y con quien protagonista entabla una extraña relación amistosa. Entre esta relación y la carrera profesional de Chikai<br>
            y los demás miembros del conservatorio irá girando la historia.
        `,

        ficha: [
            "Titulo: Nodame Cantabile",
            "Año: 2007",
            "Formato: Serie TV",
            "Director: Kenichi Kasai",
            "Estudio de animación: J.C.Staff",
            "Demografía: Josei",
            "Género: Comedia, romance, drama, música, recuentos de la vida",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1920x1080p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 10,53GB",
            "Audio: Español Latino y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdNr4u-XsAAENzD?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/NodamecantabileGD" }
        ]
    },

    "animal-crossing": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Doubutsu no Mori [Español Latino]",
        portada: "https://pbs.twimg.com/media/GdmRnPnWMAAhXzi?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Doubutsu no Mori",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD64xyWwAAjDTa?format=jpg&name=large",

        sinopsis: `
            Basada en la popular saga de juegos de Nintendo para Nintendo 64, GameCube, DS, Wii y 3DS.<br>
            Ai es una chica independiente que se muda a Pueblo Animal. Se hace amiga de los lugareños tan pronto llega al pueblo.<br>
            Una noche, caminando por la playa, encuentra un mensaje en una botella.<br>
            Esto la hace adentrarse en la aventura de plantar abetos alrededor de la aldea para intentar que se cumpla el milagro en vísperas de Navidad.
        `,

        ficha: [
            "Titulo: Doubutsu no Mori",
            "Año: 2006",
            "Formato: Película",
            "Director: Jouji Shimura",
            "Estudio de animación: OLM, Inc.",
            "Demografía: Kodomo",
            "Género: Drama, comedia, aventura",
            "Duración: 90 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1048p (DVD-RIP)",
            "Tamaño: 1,85GB",
            "Audio: Español Latino",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GdmRyztXQAAPl18?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AnicroGD" }
        ]
    },

    "tobira-wo-akete-1995": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tobira wo Akete (1995) [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdrvpROWIAE6CPL?format=jpg&name=small",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tobira wo Akete (1995)",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNvtS9XcAAak23?format=jpg&name=900x900",

        sinopsis: `
            La historia trata sobre una niña con exceso de imaginación que viaja a un mundo donde las formas y los colores se mueven al ritmo de la Pastoral de Beethoven.
        `,

        ficha: [
            "Titulo: Tobira wo Akete (1995)",
            "Año: 1995",
            "Formato: OVA",
            "Director: Koji Morimoto",
            "Estudio de animación: Studio 4°C",
            "Demografía: Kodomo",
            "Género: Drama, fantasía",
            "Duración: 15 min",
            "Capítulos: 1/1",
            "Resolución: 800x608p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 99,73MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdrvr4wWwAAjBzN?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/tobiraakete1995GD" }
        ]
    },

    "meitantei-holmes": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Meitantei Holmes [Español] [26/26]",
        portada: "https://pbs.twimg.com/media/GwP7ZtwXgAEZLxj?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Meitantei Holmes",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6NSV4W0AASTIw?format=png&name=4096x4096",

        sinopsis: `
            Sherlock Holmes es un investigador privado que vive en Londres. Acompañado de su amigo, el doctor Watson, lucha contra los planes de su archienemigo, el profesor Moriarty.<br> Suele ayudar a la policía, liderada por el inspector Lestrade, de Scotland Yard.<br>
            En cada capítulo de la serie, se enfrenta a un nuevo plan de Moriarty, el cual siempre consigue desbaratar.<br>
            Éste debe entonces escaparse de la policía, que acaba muchos episodios persiguiéndole, aunque sin llegar a atraparle nunca.<br>
            <br>
            Sherlock Holmes es un proyecto conjunto entre la japonesa Tokyo Movie Shinsha y la italiana RAI, de 1981.<br>
            Seis episodios fueron dirigidos por Hayao Miyazaki, mientras que el resto se deben a Kyosuke Mikuriya.<br>
            <br>
            Nos encontramos ante una adaptación en anime de las aventuras de Sherlock Holmes, el personaje creado por Arthur Conan Doyle.<br>
            En ella, los personajes aparecen como animales con apariencia antropomorfa, mayormente perros, como los propios Holmes y Watson.<br>
            La serie tiene alguna influencia de la estética steampunk, con aparatos de vapor de apariencia exótica, así como elementos de ciencia ficción.<br>
            <br>
            Esta edición presenta una remasterización de la obra original junto con el doblaje de la versión española.
        `,

        ficha: [
            "Titulo: Meitantei Holmes",
            "Año: 1984",
            "Formato: Serie TV",
            "Director: Hayao Miyazaki, Kyōsuke Mikuriya",
            "Estudio de animación: Gallop, TMS Entertainment",
            "Demografía: Kodomo",
            "Género: Acción, aventura, comedia, misterio",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 4,38GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwP7GErXgAAwqDX?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/meitantei-holmes-TBX" }
        ]
    },

    "lovely-complex": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Lovely Complex [Dual audio] [24/24]",
        portada: "https://pbs.twimg.com/media/GccxV3fXIAA__7l?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Lovely Complex",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt9SQWWsBwRYpL?format=jpg&name=large",

        sinopsis: `
            Trata de dos jóvenes: una chica, Koizumi Risa, relativamente alta para la comunidad japonesa (1,72 m);<br>
            y un chico, Atsushi Ootani, la más baja estatura para un joven japonés (1,56 m).<br>
            Son conocidos como All Hanshin Kyojin (un grupo de comediantes japoneses, en donde un personaje es alto y otro bajo)<br>
            desde que su profesor empezó a llamarlos así el primer día en el instituto. Desde el principio esto causó un conflicto entre los dos,<br>
            que acabaron llevándose mal. Como ambos tenían problema en encontrar pareja, Otani, quien se interesó en una de las amigas de Risa<br>
            (Chiharu), al darse cuenta de que a Risa le gustaba un chico de las clases de verano (Suzuki), le propuso dejar sus diferencias<br>
            a un lado para ayudarse mutuamente. A partir de ese entonces empezaron a llevarse mejor incluso cuando peleaban frecuentemente.<br>
            Pero ambos tienen muchas cosas en común, a pesar de su diferencia física. Su cantante favorito es el mismo, "Umibozu";<br>
            esto los hace más unidos todavía y hace que sus amigos siempre quieran juntarlos como pareja.
        `,

        ficha: [
            "Titulo: Lovely Complex",
            "Año: 2007",
            "Formato: Serie TV",
            "Director: Kounosuke Uda",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Comedia, romance, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1440x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 5,16GB",
            "Audio: Japonés e Inglés",
            "Subs: Español, Portugués e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gccx0oSWAAAUKtW?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/LovelycomplexGD" },
            { servidor: "mediafire", url: "https://exe.io/LovelycomplexMF" },
            { servidor: "mega", url: "https://exe.io/LovelycomplexMG" }
        ]
    },

    "megami-paradise": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Paraíso Megami [Sub Español e Inglés] [2/2]",
        portada: "https://pbs.twimg.com/media/Gbz-1KTXAA8ThDw?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Megami Paradise",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkcjUFXwAAtQv4?format=jpg&name=900x900",

        sinopsis: `
            Cada cierto tiempo la Mamamega de turno debe purificar un ítem mágico creado por los Dioses llamado Astro Star<br>
            el cual absorbe la maldad del mundo que hay afuera hasta que se llena. Una vez purificado le pasa el titulo a una sucesora.<br>
            La mujer que está a punto de convertirse en la próxima Mamamega debe elegir a unas sacerdotisas para que la acompañen<br>
            y empieza con una chica llamada Lilith, que no puede creer que la hayan seleccionado.<br>
            Lilith va en busca de las otras dos sacerdotisas pero estas no quieren saben nada.<br>
            El tema es que en ese momento la ciudad es invadida por varias chicas al servicio de la contraparte maligna de Mamamega, cuya misión es destruir el Astro Star.
        `,

        ficha: [
            "Titulo: Paraíso Megami",
            "Alternative Titles: Megami Paradise (english) 女神天国 (japanese)",
            "Año: 1995",
            "Formato: OVA",
            "Director: Katsuhiko Nishijima",
            "Estudio de animación: Studio Fantasia",
            "Demografía: Shōjo",
            "Género: Fantasía, aventura, comedia",
            "Duración: 30 min por Ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 1,15GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GbzW7D-WUA4PNhQ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ParaisoMegamiGD" },
            { servidor: "mediafire", url: "https://exe.io/ParaisoMegamiMF" },
            { servidor: "mega", url: "https://exe.io/ParaisoMegamiMG" }
        ]
    },

    "gokinjo-monogatari-movie": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Gokinjo Monogatari la película [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdyEiIFWcAEvbHm?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gokinjo Monogatari la película",
        portadaBusqueda: "https://pbs.twimg.com/media/GbknZ44X0AACV9J?format=jpg&name=large",

        sinopsis: `
            Un recuento alternativo del comienzo de la serie original.<br>
            Mikako y Tsutomu vivieron uno al lado del otro desde que eran pequeños.<br>
            Ambos asisten a una escuela de arte, donde Mikako persigue su sueño de ser diseñadora de moda.<br>
            Formaron un club llamado Akindo con varios de sus amigos.<br>
            Akindo participa en mercadillos, donde venden sus creaciones: ropa, muñecas y obras de arte.
        `,

        ficha: [
            "Titulo: Gokinjo Monogatari the Movie",
            "Año: 1996",
            "Formato: Película",
            "Director: Junji Shimizu",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Comedia, drama, romance",
            "Duración: 30 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x360p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 167,12MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdyEpE4XUAAzx8R?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GokinjoMovieGD" },
            { servidor: "mega", url: "https://exe.io/GokinjoMovieMG" }
        ]
    },

    "banana-fish": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Banana Fish [Sub Español] [24/24]",
        portada: "https://pbs.twimg.com/media/GcdQ2hhWAAAtCq6?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Banana Fish",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt-f6AXIBAdd8p?format=jpg&name=4096x4096",

        sinopsis: `
            La naturaleza hizo a Ash Lynx un hombre hermoso al que convirtieron en un asesino despiadado y frío.<br>
            Era un niño fugitivo criado como el heredero adoptado, el ejecutor y juguete sexual de “Papa” Dino Golzine, el señor del crimen<br>
            de la Costa Este. Sin embargo, cuando Ash cumple los diecisiete años, decide huir de este reino de poder y riquezas<br>
            para unirse a una banda de matones callejeros. En ese momento conocerá a Eiji Okamura, un joven e inocente fotógrafo<br>
            llegado desde Japón que caerá en la espiral de orgullo, lujuria, ira y orgullo provocada por el nombre en clave “Banana Fish”.
        `,

        ficha: [
            "Titulo: Banana Fish",
            "Año: 2018",
            "Formato: Serie TV",
            "Director: Hiroko Utsumi",
            "Estudio de animación: MAPPA",
            "Demografía: Shōjo",
            "Género: Drama, acción",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,68GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GcdQzVtXIAAWWah?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BananafishGD" }
        ]
    },

    "ai-shite-night": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ai Shite Night [Dual Audio] [42/42]",
        portada: "https://pbs.twimg.com/media/GdhhGjLXQAM44F4?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ai Shite Night",
        portadaBusqueda: "https://pbs.twimg.com/media/GcC-g_AXIAAscvt?format=jpg&name=large",

        sinopsis: `
            Licia es una adolescente que ayuda a su padre en el pequeño restaurante familiar desde que su madre falleció.<br>
            Un día de lluvia encuentra a un chiquillo de primaria llamado Jorge y le refugia en el restaurante.<br>
            Cuando el hermano del niño viene a recogerlo, resulta ser el hermano menor de Sergio, el cantante de un popular grupo de rock llamado Bee Hive,<br>
            que nada más verla se enamora de ella. Un grupo musical en que también se encuentra un buen amigo de Licia, Borja, que también está loco por ella.<br>
            <br>
            A partir de entonces, se desarrollará un triángulo amoroso entre los dos miembros del grupo y la dulce camarera,<br>
            aliñado con las broncas del preocupado padre de Licia porque no le gusta que su niña se junte con "melenudos" que se pintan el pelo,<br>
            las travesuras de Jorge y su rollizo gato durante el tiempo que Licia se tendrá que encargar de él por las giras musicales de Beehive,<br>
            una chica celosa de la protagonista que está enamorada de Borja...
        `,

        ficha: [
            "Titulo: Ai Shite Night",
            "Año: 1983",
            "Formato: Serie TV",
            "Director: Osamu Kasai",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Comedia, romance, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 42/42",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 9,66GB",
            "Audio: Español y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/Gdhg7SeWcAAYEAp?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AishitenightGD" }
        ]
    },

    "igano-kabamaru": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Igano Kabamaru [Sub Español] [24/24]",
        portada: "https://pbs.twimg.com/media/GdmqJQDXoAAmDUu?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Igano Kabamaru",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD8X-pXAAAO7Pz?format=jpg&name=medium",

        sinopsis: `
            El protagonista es un joven ninja de Iga llamado Kagemaro, apodado Kabamaru por su apetito insaciable.<br>
            Después de la muerte de su estricto abuelo y ninja sensei, Kabamaru se muda a Tokyo con una antigua amiga de su abuelo.<br>
            Kabamaru se debe ajustar a un estilo de vida urbano después de haber vivido toda su infancia en las montañas.
        `,

        ficha: [
            "Titulo: Igano Kabamaru",
            "Año: 1983",
            "Formato: Serie TV",
            "Director: Tameo Kohanawa",
            "Estudio de animación: Group TAC, TOHO",
            "Demografía: Shōjo",
            "Género: Acción, comedia, romance, aventura",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 5,07GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmqQ0vWgAE5-MK?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/IganoGD" }
        ]
    },

    "kaichou-wa-maid-sama!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kaichou wa Maid-sama! [Sub Español] [26/26 + Especiales]",
        portada: "https://pbs.twimg.com/media/Gdm4E2nWUAArC5V?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kaichou wa Maid-sama!",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD9-_WWMAAtTWh?format=jpg&name=large",

        sinopsis: `
            La Secundaria Seika era antes una secundaria para hombres, pero recientemente ha pasado a ser un colegio mixto.<br>
            Con el pequeño número de alumnas, Ayuzawa Misaki toma en sus manos el poder de hacerlas sentir seguras<br>
            convirtiendose en la presidenta del consejo estudiantil. Luego de ser elegida presidenta, se gana muy mala fama como dictadora feminista<br>
            entre los alumnos varones, quienes la odian; pero a pesar de su apariencia ruda, trabaja en Maid Caffé Latte a medio tiempo.<br>
            Desafortunadamente, Usui Takumi, el chico más popular del colegio -no solo entre las chicas, sino también entre los chicos-<br>
            toma interés en ella luego de verla vestida con su uniforme de maid, lo que causa situaciones muy divertidas y hasta romanticas.
        `,

        ficha: [
            "Titulo: Kaichou wa Maid-sama!",
            "Año: 2010",
            "Formato: Serie TV",
            "Director: Hiroaki Sakurai",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōjo",
            "Género: Romance, escolar, comedia, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26 + Especiales",
            "Resolución: 1280x720p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,71GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdm02u0XAAANo9g?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mega", url: "https://exe.io/KaichomaidMG" }
        ]
    },

    "nayuta": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Nayuta [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdqLBKYXUAALp2W?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Nayuta",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD_2BxXkAAuDY5?format=jpg&name=4096x4096",

        sinopsis: `
            En la Tierra, un niño llamado Kiro, descubre en una cueva abandonada, un esqueleto que aún tiene puesta en la cabeza una corona de oro.<br>
            Kiro descubre que la corona potencia sus cualidades extrasensoriales y su fuerza psíquica,<br>
            pero también le permite observar que hay unos seres extraterrestres que están invadiendo la Tierra y que sólo se ven con la corona puesta.<br>
            <br>
            En su persecución, Kiro huye con su madre y se teletransporta a Japón, encontrándose en su camino con Nayuta, una joven estudiante que le ofrece ayuda.<br>Por esto, los invasores atacan a Nayuta y asesinan a su padres, dando inicio a una serie de batallas y encuentros mortales,<br>
            que mostrarán el origen de este antiguo conflicto.
        `,

        ficha: [
            "Titulo: Nayuta",
            "Año: 1986",
            "Formato: OVA",
            "Director: Masami Hata",
            "Estudio de animación: Circus Production",
            "Demografía: Shōjo",
            "Género: Acción, ciencia ficción, drama",
            "Duración: 80 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 810MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdqLE3HWsAEiQCQ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/NayutaGD" },
            { servidor: "mega", url: "https://exe.io/NayutaMG" }
        ]
    },

    "sukeban-deka": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sukeban Deka [Tri Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/GdrjFAaW0AAPHLA?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sukeban Deka",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEMxUsX0AA4fwk?format=jpg&name=large",

        sinopsis: `
            Después de haber pasado un tiempo en un centro penitenciario de menores, la delincuente adolescente Saki Asamiya<br>
            tiene la oportunidad de redimirse y retrasar la posible sentencia de muerte de su madre trabajando como policía encubierta.<br>
            <br>
            Armada con nada más que un yo-yo especial, la tarea de Saki es regresar a su escuela secundaria e investigar sobre la corrupción<br>
            y las misteriosas muertes entre los estudiantes. Pero para descubrir qué sucede en la escuela<br>
            deberá enfrentarse a las ricas y poderosas hermanas Mizuchi, que tomaron el control de esta después de que Saki fuera expulsada.
        `,

        ficha: [
            "Titulo: Sukeban Deka",
            "Año: 1991",
            "Formato: OVA",
            "Director: Hirota Takeshi",
            "Estudio de animación: Sido Limited",
            "Demografía: Shōjo",
            "Género: Acción, misterio, delicuentes",
            "Duración: 50 min por Ova",
            "Ovas: 2/2",
            "Resolución: 704x478p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,82GB",
            "Audio: Español, Japonés e Inglés",
            "Subs: Español, Italiano e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrjI0vXcAAVLe0?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/SukebandekaGD" }
        ]
    },

    "tenshi-nanka-ja-nai": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tenshi Nanka ja Nai [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdroD2MXkAAU_Ud?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tenshi Nanka ja Nai",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNuY6JXIAACSvE?format=jpg&name=medium",

        sinopsis: `
            Midori es una estudiante de una escuela nueva. Elegida como miembro del primer consejo estudiantil,<br>
            Midori y el resto de oficiales deciden hacer un Festival Escolar.<br><br>
            
            A Midori le gusta Akira, quien le ayudó en su discurso de elección.<br>
            Le emociona la idea de trabajar en el festival, en especial por que va a trabajar con Akira.
        `,

        ficha: [
            "Titulo: Tenshi Nanka ja Nai",
            "Año: 1994",
            "Formato: OVA",
            "Director: Hiroko Tokita",
            "Estudio de animación: Group TAC",
            "Demografía: Shōjo",
            "Género: Comedia, drama, romance",
            "Duración: 30 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 307,87MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdroHzrX0AAE188?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/Tenshinanka" }
        ]
    },

    "hikari-no-densetsu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hikari no Densetsu [Dual Audio] [19/19]",
        portada: "https://pbs.twimg.com/media/Gdsg_B4W8AA4Vnc?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hikari no Densetsu",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNxD68WAAA4bfC?format=jpg&name=medium",

        sinopsis: `
            La colegiala Hikari tiene dos amores: la gimnasia rítmica y Ohishi, un compañero de escuela que es uno de los mejores gimnastas de su liga.<br>
            Pero Hikari no es la mejor gimnasta de su escuela y Hatsuki, la mejor gimnasta, también ama a Ohishi.<br>
            Natsukawa, el amigo de la infancia de Hikari, toca en una banda llamada Mr.D. A lo largo de los años, ha llegado a amar a Hikari muy profundamente.<br>
            ¿Ganará Hikari el amor de Ohishi? ¿O Natsukawa le ganará?<br>
            Cuando un campeón de gimnasia femenina visita Hikari anhela participar en un campeonato mundial juvenil de gimnasia.<br>
            ¿Adónde la llevará su sueño?
        `,

        ficha: [
            "Titulo: Hikari no Densetsu",
            "Año: 1986",
            "Formato: Serie TV",
            "Director: Tomomi Mochizuki",
            "Estudio de animación: Tatsunoko Production",
            "Demografía: Shōjo",
            "Género: Deporte, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 720x528p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 4,52GB",
            "Audio: Español Y Japonés",
            "Subs: Francés e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gdsg3fgWMAI3k4U?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/HikarinodeGD" }
        ]
    },

    "ace-wo-nerae!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ace wo Nerae! [Dual Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/GwPtB1_XkAAsmrd?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ace wo Nerae!",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6AY_EXEAAEjj4?format=png&name=small",

        sinopsis: `
            Marta es una chica de secundaria que lucha por convertirse en una gran tenista.
            Empieza a jugar al tenis en secundaria debido a la fascinación que le profesa a una alumna mayor, Rosa.
            Rosa, la mejor jugadora en el equipo, es conocida como "Madame Butterfly" dada su gracia en la cancha de tennis.
            Al equipo llega un nuevo entrenador, quien decide premiar el esfuerzo de Marta y ponerla en el equipo titular aunque sea de primer curso.
            Esto le resulta ofensivo al resto de las componentes del equipo, que empiezan a odiarla.
        `,

        ficha: [
            "Titulo: Ace wo Nerae!",
            "Año: 1973",
            "Formato: Serie TV",
            "Director: Osamu Dezaki",
            "Estudio de animación: Tokyo Movie Shinsha",
            "Demografía: Shōjo",
            "Género: Drama, romance, tennis",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 5,93GB",
            "Audio: Español Y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwPswtrWEAAZ5LK?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/ace-wo-nerae-TBX" }
        ]
    },

    "peach-girl": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Peach Girl [Dual Audio] [25/25]",
        portada: "https://pbs.twimg.com/media/GwK6eyAXQAIAqHJ?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Peach Girl",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6B8akWIAA3Zho?format=png&name=large",

        sinopsis: `
            Momo es una chica de instituto guapísima, pelirroja y con una piel morena preciosa.<br>
            La gente tiende a juzgarla sólo por su apariencia, y piensan que es una chica fácil; en realidad, es más romántica de lo que parece,<br>
            pero claro, sus compañeros de clase no se fijan en eso. Está enamorada de Toji desde que empezaron secundaria. A su vez, Kairi,<br>
            el chico más popular del instituto, va tras ella. Sae es el polo opuesto de Momo: tiene piel blanca y parece una chica tímida pero en realidad,<br>
            le gusta ligarse a los novios de otras...
        `,

        ficha: [
            "Titulo: Peach Girl",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Hiroshi Ishiodori",
            "Estudio de animación: Studio Comet",
            "Demografía: Shōjo",
            "Género: Drama, romance, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,74GB",
            "Audio: Español Y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwK48bxW4AAo5Lt?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/peach-girl-TBX" }
        ]
    },

    "yamato-nadeshiko-shichihenge": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yamato Nadeshiko Shichihenge♥ [Sub Español] [25/25]",
        portada: "https://pbs.twimg.com/media/GwUwbpKX0AsQx-C?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yamato Nadeshiko Shichihenge♥",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6DAFhWwAEkumZ?format=png&name=large",

        sinopsis: `
            Sunako fue llamada "fea" por el único chico a quien le declaró su amor.<br>
            Este incidente afecta completamente su vida y, como consecuencia, Sunako huye de todo tipo de belleza.<br>
            Su tía, que es dueña de una bella mansión en donde viven cuatro apuestos chicos estudiantes, preocupada por el cambio repentino en la vida de Sunako,<br>
            le ofrece un trato a los chicos: si ellos convierten a su sobrina en una "perfect lady" (o como se dice en Japón "Yamato Nadeshiko")<br>
            podrán vivir en dicha mansión gratis, si por el contrario no lo logran deberán pagar el triple de la renta.<br>
            Estos chicos se las tienen que arreglar para que Sunako se convierta en una belleza, ya que ella no tiene intención de hacerlo.<br>
            A medida que avanza la historia hacen creer a la tía de Sunako que su sobrina se ha convertido en una señorita, aunque, en realidad, Sunako no ha cambiado mucho.
        `,

        ficha: [
            "Titulo: Yamato Nadeshiko Shichihenge♥",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Shinichi Watanabe",
            "Estudio de animación: Nippon Animation",
            "Demografía: Shōjo",
            "Género: Comedia, harem",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 800x592p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,17GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwUwVMYXsAMiC7H?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/yamato-nadeshiko-TBX" }
        ]
    },

    "shoujo-kakumei-utena": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shoujo Kakumei Utena [Sub Español] [39/39]",
        portada: "https://pbs.twimg.com/media/GwVarqDWoAAsq3Z?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shoujo Kakumei Utena",
        portadaBusqueda: "https://pbs.twimg.com/media/GwVW6prWcAEvrQe?format=jpg&name=large",

        sinopsis: `
            Los padres de Utena Tenjou murieron cuando aún era una niña.<br>
            En ese momento, un príncipe apareció y le regaló un anillo con el sello real con una rosa.<br>
            Dijo a Utena que conservara el anillo y le prometió que se volverían a ver algún día.<br>
            Utena quedó tan prendada de él que decidió convertirse ella misma en príncipe.<br>
            <br>
            Ahora Utena ha crecido. Estudia en la Academia Ohtori y lleva una versión personal de un uniforme de chico.<br>
            Sigue esperando encontrar algún día a su príncipe, pero mientras tanto, se dedica a salvar a damiselas en apuros<br>
            y luchar con la espada con los mejores espadachines de la Academia Ohtori.<br>
            Cuando inesperadamente Utena gana la "Novia Rosa" en un duelo, se encuentra en medio de algo extraño... algo que quizá le conduzca hacia su príncipe.
        `,

        ficha: [
            "Titulo: Shoujo Kakumei Utena",
            "Año: 1997",
            "Formato: Serie TV",
            "Director: Kunihiko Ikuhara",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōjo",
            "Género: Drama, romance, shojo-ai, shonen-ai",
            "Duración: 25 min por capítulo",
            "Capítulos: 39/39",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 45,20GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwVWkKZXEAID6oT?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/utena-girl-revolution-TBX" }
        ]
    },

    "corrector-yui": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Corrector Yui [Español Latino] [52/52]",
        portada: "https://pbs.twimg.com/media/GdippNCXkAANyZJ?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Corrector Yui",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDCyTUW8AA6wZn?format=jpg&name=4096x4096",

        sinopsis: `
            Yui Kasuga es una chica normal. Un día se le aparece I.R. que es un programa corrector.<br>
            I.R. la introduce en el ordenador para que le ayude a encontrar a los otros siete programas correctores creados por el profesor Inukai.<br>
            La misión de los correctores es vencer a Grosser y sus cuatro corruptores (que intentan controlar a la humanidad mediante la RedCom),<br>
            para vencerles utilizan la ayuda de Yui o "Corrector Yui".
        `,

        ficha: [
            "Titulo: Corrector Yui",
            "Año: 1999",
            "Formato: Serie TV",
            "Director: Yuji Mutoh",
            "Estudio de animación: Nippon Animation",
            "Demografía: Shōjo",
            "Género: Aventura, ciencia ficción, comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 52/52",
            "Resolución: 704x396p (DVD-RIP)",
            "Tamaño: 3,99GB",
            "Audio: Español Latino",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GdipunsWoAAifsR?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CorrectoryuiGD" }
        ]
    },

    "school-rumble": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "School Rumble [Dual Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/Gb0dGbRWAA0Vg44?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "School Rumble",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbtyj1CWICIGole?format=jpg&name=4096x4096",

        sinopsis: `
            La serie se ubica en el género comedia romántica, con escenas en la historia bastante exageradas.<br>
            La protagonista femenina es Tenma Tsukamoto, estudiante de segundo curso que se siente atraída por Ooji Karasuma,<br>
            un excéntrico chico que es realmente especial por sus extrañas formas de actuar.
        `,

        ficha: [
            "Titulo: School Rumble",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Shinji Takamatsu",
            "Estudio de animación: Studio Comet",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,35GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gb0dMNDWQAQcWXr?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/SchoolRumbleGD" }
        ]
    },

    "gto": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Great Teacher Onizuka [Dual Audio] [43/43]",
        portada: "https://pbs.twimg.com/media/Gb9M0FmW8AA9zg-?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Great Teacher Onizuka",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt8EeEWUAMFsP8?format=jpg&name=large",

        sinopsis: `
            Duro por fuera, todo corazón por dentro, Onizuka decidió hacerse profesor de instituto para tranquilizar un poco su vida...<br>
            o al menos eso creía. GTO (Great Teacher Onizuka), es la divertida historia de Onizuka, un antiguo miembro de una banda de motoristas<br>
            que se hace profesor para cambiar su vida y para... ¿conocer chicas?. Utilizando sus costumbres callejeras<br>
            para tratar con los colegas, estudiantes y alborotadores, Onizuka descubre que todavía tiene muchas lecciones que aprender.
        `,

        ficha: [
            "Titulo: Great Teacher Onizuka",
            "Año: 1999",
            "Formato: Serie TV",
            "Director: Naoyasu Hanyu, Noriyuki Abe",
            "Estudio de animación: Pierrot",
            "Demografía: Shōnen",
            "Género: Comedia, acción, yakuza, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 43/43",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 18,34GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gb9NV-VWQAEMPbo?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas por secciones
        tipoDescarga: "secciones",
        descargas: [
            {
                titulo: "Capítulos 1-32",
                links: [ { servidor: "drive", url: "https://exe.io/Gto1GD" } ]
            },
            {
                titulo: "Capítulos 33-43",
                links: [ { servidor: "drive", url: "https://exe.io/Gto2GD" } ]
            }
        ]
    },

    "shonan-junai-gumi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shonan Junai Gumi! [Sub Español] [5/5]",
        portada: "https://pbs.twimg.com/media/Gb9NprwW0AAd-kZ?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shonan Junai Gumi!",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt8hSfWMAMwqLM?format=jpg&name=large",

        sinopsis: `
            Shounan Junai Gumi trata de las experiencias del dúo "Onibaku" (que podría traducirse como explosión demoniaca),<br>
            Eikichi Onizuka y Ryuji Danma, dos jóvenes bosozoku (bandas de moteros japoneses), conocidos y temidos por su tenacidad<br>
            y ferocidad en la lucha. Este estilo de vida, sin embargo, hace que no tengan mucho éxito con el sexo opuesto, de modo que intentan<br>
            cambiar sus vidas. Mientras se desarrolla la historia conocemos a otros personajes, <br>
            amigos o enemigos, que se topan con los protagonistas, envolviéndose en locas historias.
        `,

        ficha: [
            "Titulo: Shonan Junai Gumi!",
            "Año: 1994",
            "Formato: OVA",
            "Director: Katsumi Minoguchi (OVA 1, OVA 2), Gyou Suzuki (OVA 3), Takeshi Yamaguchi (OVA 4), Noboru Matsui (OVA 5)",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar, acción",
            "Duración: 50 min por ova",
            "Ovas: 5/5",
            "Resolución: 640X480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 2,03GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gb9Nfc0WgAAnAJK?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/JunaigumiGD" },
            { servidor: "mega", url: "https://exe.io/JunaigumiMG" }
        ]
    },

    "get-backers": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Get Backers [Español Latino] [49/49]",
        portada: "https://pbs.twimg.com/media/GcdNZ1SXcAA9ztZ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Get Backers",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt9xDjXYA4BZWJ?format=jpg&name=large",

        sinopsis: `
            Mido Ban y Amano Ginji son dos compañeros con una empresa un tanto especial, los “GetBackers“.<br>
            Cualquier cosa que necesites recuperar, ellos te la consiguen, ya sea un gatito perdido, un anillo o al amor de tu vida.<br>
            La oferta puede parecer interesante, pero se vuelve mejor al conocer las habilidades de ambos personajes.<br>
            Ban tiene la capacidad de hacer ver a sus rivales una ilusión cualquiera durante un minuto,<br>
            y Ginji es algo así como una batería gigante capaz de dar calambrazos al primero que se ponga por medio.<br>
            Ban es el típico tío misterioso y que va de duro, siendo Ginji su contrapartida: despistado y despreocupado.
        `,

        ficha: [
            "Titulo: Get Backers",
            "Año: 2002",
            "Formato: Serie TV",
            "Director: Kazuhiro Furuhashi, Keitaro Motonaga",
            "Estudio de animación: Studio DEEN",
            "Demografía: Shōnen",
            "Género: Acción, comedia, ciencia ficción",
            "Duración: 25 min por capítulo",
            "Capítulos: 49/49",
            "Resolución: 720x480p (DVD-RIP)",
            "Tamaño: 4,79GB",
            "Audio: Español Latino",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GcdNUS2WgAAiaHz?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GetBackersGD" }
        ]
    },

    "trigun": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Trigun [Español Latino] [26/26]",
        portada: "https://pbs.twimg.com/media/GcdbElFXkAA-AN3?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Trigun",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuCqeZWYA403Bl?format=jpg&name=4096x4096",

        sinopsis: `
            Mido Ban y Amano Ginji son dos compañeros con una empresa un tanto especial, los “GetBackers“.<br>
            Cualquier cosa que necesites recuperar, ellos te la consiguen, ya sea un gatito perdido, un anillo o al amor de tu vida.<br>
            La oferta puede parecer interesante, pero se vuelve mejor al conocer las habilidades de ambos personajes.<br>
            Ban tiene la capacidad de hacer ver a sus rivales una ilusión cualquiera durante un minuto,<br>
            y Ginji es algo así como una batería gigante capaz de dar calambrazos al primero que se ponga por medio.<br>
            Ban es el típico tío misterioso y que va de duro, siendo Ginji su contrapartida: despistado y despreocupado.
        `,

        ficha: [
            "Titulo: Trigun",
            "Año: 1998",
            "Formato: Serie TV",
            "Director: Satoshi Nishimura",
            "Estudio de animación: Madhouse",
            "Demografía: Shōnen",
            "Género: Space western, ciencia ficción",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 1,17GB",
            "Audio: Español Latino",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/Gcda90VXgAAd9CA?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/TrigunGD" }
        ]
    },

    "abashiri-ikka": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Abashiri Ikka [Sub Español] [4/4]",
        portada: "https://pbs.twimg.com/media/Gcd4hnPWMAA59Xh?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Abashiri Ikka",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuFYKgXUAQuqNQ?format=jpg&name=large",

        sinopsis: `
            La más famosa y terrible familia de mafiosos en todo el mundo está a punto de disolverse en cuanto sea revelado<br>
            el misterioso secreto de su tercer miembro, Kikunosuke, el más poderoso de los Abashiri. Sin embargo, la semi-pacífica vida<br>
            de la familia Abashiri se complicará cuando Kikunosuke ingrese en una de las más prestigiosas escuelas de élite, <br>
            donde en lugar de aprender arte y cultura, los estudiantes deben aprender las más peligrosas técnicas de lucha y asesinato a manos<br> de una sarta de crueles maestros psicópatas. Sólo unos cuantos alumnos logran sobrevivir a este infierno de escuela; claro que,<br>
            en esta ocasión, el nuevo estudiante será el más terrible de los Abashiri y las cosas ya no serán igual.
        `,

        ficha: [
            "Titulo: Abashiri Ikka",
            "Año: 1991",
            "Formato: OVA",
            "Director: Takashi Watanabe",
            "Estudio de animación: Tokyo Kids",
            "Demografía: Shōnen",
            "Género: Comedia, acción",
            "Duración: 70 min",
            "Capítulos: 4/4(4x1)",
            "Resolución: 640X480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 697,8MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gcd4dihWgAAta5j?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AbashirikkaGD" },
            { servidor: "mega", url: "https://exe.io/AbashirikkaMG" }
        ]
    },

    "kyou-kara-ore-wa": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kyou Kara Ore Wa!! [Sub Español e Inglés] [10/10]",
        portada: "https://pbs.twimg.com/media/Gcd9yflXoAAXOoL?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kyou Kara Ore Wa!!",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvD40PXQAM7qar?format=jpg&name=medium",

        sinopsis: `
            Dos estudiantes de secundaria, Mitsuhashi Takashi e Ito Shinji, se entrenan para convertirse en los delincuentes más fuertes de Japón.
        `,

        ficha: [
            "Titulo: Kyou Kara Ore Wa!!",
            "Año: 1993",
            "Formato: OVA",
            "Director: Takeshi Mori, Masami Annō",
            "Estudio de animación: Pierrot",
            "Demografía: Shōnen",
            "Género: Acción, comedia, pandilleros",
            "Duración: 50 min por ova",
            "Ovas: 10/10",
            "Resolución: 694x568p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,87GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gcd9uvzW4AAIdKg?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/KyoukaraorewaGD" }
        ]
    },

    "death-note": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Death Note [Español] [37/37]",
        portada: "https://pbs.twimg.com/media/GdNju-TWsAEphpy?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Death Note",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvEIFsX0AkQ1Zu?format=jpg&name=large",

        sinopsis: `
            Light Yagami es un joven estudiante que un día encuentra un cuaderno llamado Death Note que tiene una macabra propiedad:<br>
            si el nombre de una persona aparece escrito en él, morirá. Light decide, entonces, embarcarse en una misión<br>
            para librar al mundo de todos los criminales. Sin embargo, su plan empieza a torcerse cuando L, un brillante detective,<br>
            intenta descifrar el misterio que rodea a todas estas muertes.
        `,

        ficha: [
            "Titulo: Death Note",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Tetsurō Araki",
            "Estudio de animación: Madhouse",
            "Demografía: Shōnen",
            "Género: Misterio, sobrenatural, thriller",
            "Duración: 25 min por capítulo",
            "Capítulos: 37/37",
            "Resolución: 720x400p (DVD-RIP)",
            "Tamaño: 2,12GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GdNkGKAWgAAfnAZ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/DeathnoteGD" }
        ]
    },

    "angel-densetsu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Angel Densetsu [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GdNl111XcAA-YaB?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Angel Densetsu",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvEYZ7WMAkC0lm?format=jpg&name=900x900",

        sinopsis: `
            Seiichirō Kitano es un joven que acaba de ser transferido a la preparatoria Hekiku.<br>
            Si bien tiene una personalidad correcta y amable, posee un grave problema: tiene una cara demoníaca.
        `,

        ficha: [
            "Titulo: Angel Densetsu",
            "Año: 1996",
            "Formato: OVA",
            "Director: Yukio Kaizawa",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Comedia, acción, vida escolar",
            "Duración: 50 min",
            "Ovas: 2/2(2x1)",
            "Resolución: 700X480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 370,8MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdNk-C9XEAENZgY?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AngeldensetsuGD" },
            { servidor: "mega", url: "https://exe.io/AngeldensetsuMG" }
        ]
    },

    "cleopatra-dc": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Cleopatra DC [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GdNx5GwWUAAtkU5?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Cleopatra DC",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvEunWXYBINtiF?format=jpg&name=medium",

        sinopsis: `
            El Grupo Cleopatra Corns, alias Cleopatra DC, es un poderoso conglomerado que controla gran parte de la economía<br>
            de los Estados Unidos, casi tan poderoso como el mismísimo gobierno del mismo país.<br>
            En la cima de la organización esta la bella, lista y valiente Cleo, la joven líder del grupo.<br>
            Esto es bueno, ya que significa que puede lidiar con las cuentas que ocasionan los aviones que se estrellan en su habitación.<br>
            Han sufrido de robos de artefactos, secuestros corporativos, y proyectos cyborg ultra-secretos y la suerte de Cleo apenas empeora.
        `,

        ficha: [
            "Titulo: Cleopatra DC",
            "Año: 1989",
            "Formato: OVA",
            "Director: Naoyuki Yoshinaga (eps 1-2), Hiroyuki Ebata (ep 3)",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Comedia, acción, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 3/3",
            "Resolución: 720X480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,1GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdNxxl2WcAAkKru?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CleopatraGD" },
            { servidor: "mega", url: "https://exe.io/CleopatraMG" }
        ]
    },

    "aoki-densetsu-shoot!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Aoki Densetsu Shoot! [Dual Audio] [58/58]",
        portada: "https://pbs.twimg.com/media/GdhnH5FW4AAuyd8?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Aoki Densetsu Shoot!",
        portadaBusqueda: "https://pbs.twimg.com/media/GcC-w77WgAAFVaT?format=jpg&name=medium",

        sinopsis: `
            Toshi Tanaka, Kazuhiro Hiramatsu y Kenji Shiraishi eran "el trío de oro" en su equipo de fútbol cuando estaban en la secundaria baja.<br>
            Al pasar a secundaria alta, los tres se encuentran en el instituto Kakegawa, donde el año anterior había jugado la gran estrella juvenil Yoshiharu Kubo.<br> Aunque al principio parece difícil reunir a los tres amigos en el club de fútbol, entre Toshi y Kazumi Endo, la amiga que desde la infancia<br>
            los animaba a los tres en sus partidos, consiguen convencerlos. Con el regreso de Kubo al equipo (a pesar de estar gravemente enfermo),<br>
            la dirección del segundo capitán, Atsushi Kamiya, y la incorporación del "trío de oro" al completo,<br>
            el Kakegawa tiene muchas posibilidades de lograr el torneo intercolegial. Pero para Toshi, el fútbol no es lo único.<br>
            Está enamorado de Kazumi. Al igual que Kazuhiro. ¿Cómo se solucionará el triángulo amoroso?<br>
            ¿Lograrán Kubo y los principiantes llevar al equipo al campeonato?
        `,

        ficha: [
            "Titulo: Aoki Densetsu Shoot!",
            "Año: 1993",
            "Formato: Serie TV",
            "Director: Daisuke Nishio",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Comedia, Deporte, drama, escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 58/58",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 13,25GB",
            "Audio: Español y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GdhnkBtWwAAsBnI?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ShootGD" }
        ]
    },

    "ashita-no-eleven-tachi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ashita no Eleven-tachi [Español]",
        portada: "https://pbs.twimg.com/media/GeALj08WMAA2yEQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ashita no Eleven-tachi",
        portadaBusqueda: "https://pbs.twimg.com/media/GcC_BMqWoAA7c3B?format=jpg&name=small",

        sinopsis: `
            A un chico de la granja con una velocidad increíble para correr se le pide que se una a un equipo nacional de fútbol recién formado<br>
            y descubre un talento natural para el juego.<br>
            La película está inspirada en la celebración del campeonato mundial de fútbol en Japón ese año.
        `,

        ficha: [
            "Titulo: Ashita no Eleven-tachi",
            "Año: 1979",
            "Formato: Película",
            "Director: Kozo Morishita",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Deporte, drama",
            "Duración: 70 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 513MB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/Gdhqc2mW8AA0Yh1?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AshitanoelevenGD" }
        ]
    },

    "assemble-insert": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Assemble Insert [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/Gdhxb44WsAAXsr8?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Assemble Insert",
        portadaBusqueda: "https://pbs.twimg.com/media/GcC_pqLWMAATDsy?format=jpg&name=medium",

        sinopsis: `
            Los polis locales tienen un problema: la semilla del demonio - una banda pequeña pero asombrosamente capaz con un líder carismático.<br>
            Sus trajes mecha les permiten emprender crímenes espectaculares actuando violentamente en la ciudad y humillando totalmente a la policía local.<br><br>
            
            Desesperado, el cuerpo de policía crea una rama especial para tratar con ellos. Sin embargo, estos desafortunados no tienen mejores resultados<br>
            que la policía regular y la gente se vuelven contra ellos. Si pudieran frustrar los planes de la semilla del demonio solo una vez,<br><br>
            sus carreras serian mucho más fáciles, solo necesitan un plan.<br>
            
            Ahora el jefe Hattori ha encontrado al policía perfecto para hacer frente a la banda, una estrella de la música, Maron Namikaze.<br>
            Linda e inocente; no solo puede cantar o bailar sino que tiene un talento único que el trabajo requiere: ¡fuerza sobrehumana!
        `,

        ficha: [
            "Titulo: Assemble Insert",
            "Año: 1989",
            "Formato: OVA",
            "Director: Ami Tomobuki",
            "Estudio de animación: Studio Core, Tohokushinsha Film",
            "Demografía: Shōnen",
            "Género: Comedia, mecha, parodia",
            "Duración: 30 min por ova",
            "Ovas: 2/2",
            "Resolución: 576x432p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 496,82MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdhxgBaXoAM8v8b?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AssembleGD" }
        ]
    },

    "azusa-otetsudai-shimasu!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Azusa, Otetsudai Shimasu! [Sub Español]",
        portada: "https://pbs.twimg.com/media/Gdh1kWXWEAAH1ol?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Azusa, Otetsudai Shimasu!",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDBd8uWUAAXrEg?format=jpg&name=medium",

        sinopsis: `
            Al equipo de béisbol de la escuela secundaria Karugamo no le ha ido bien. Después de perder gravemente ante los Eagles,<br>
            muchos de los jugadores se van y el equipo ahora tiene sólo ocho jugadores, uno muy pocos para jugar un partido.<br>
            En contra de sus principios, el personaje principal Harumaki Shunpei decide comprar un robot de béisbol.<br>
            Sin embargo, como no tiene suficiente dinero, termina comprando el robot sirvienta llamado Azusa.<br>
            Aunque Azusa tiene un corazón cálido y una fuerte determinación, no parece que tenga ninguna posibilidad contra sus adversarios,<br>
            que eran robots de béisbol de primera línea.<br>
            La única esperanza del equipo parece residir en un secreto enterrado en el pasado nublado de Azusa.
        `,

        ficha: [
            "Titulo: Azusa, Otetsudai Shimasu!",
            "Año: 2004",
            "Formato: OVA",
            "Director: Hajime Kamegaki",
            "Estudio de animación: TMS",
            "Demografía: Shōnen",
            "Género: Comedia, deporte, ciencia ficción",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 350MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdh1fQPXAAA1TjN?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AzusaGD" }
        ]
    },

    "bari-bari-densetsu-1987": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bari Bari Densetsu (1987) [Sub Español]",
        portada: "https://pbs.twimg.com/media/Gdh56oiWwAAFc0F?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bari Bari Densetsu (1987)",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDBQVwWkAAN67G?format=jpg&name=small",

        sinopsis: `
            La trama trata sobre cuatro estudiantes de instituto que se dedican a competir de forma ilegal por las carreteras,<br>
            retándose y enfrentándose tanto entre ellos como con otros corredores callejeros japoneses.<br>
            Pero también hay tiempo para carreras legales en circuitos, amores y desamores, tragedias...
        `,

        ficha: [
            "Titulo: Bari Bari Densetsu (1987)",
            "Año: 1987",
            "Formato: OVA",
            "Director: Osamu Uemura",
            "Estudio de animación: Pierrot",
            "Demografía: Shōnen",
            "Género: Deporte, acción, drama",
            "Duración: 90 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 909,89MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdh6NmUXcAAdwgp?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BaribariGD" }
        ]
    },

    "danshi-koukousei-no-nichijou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Danshi Koukousei no Nichijou [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/GdmP5ePXEAAo2S1?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Danshi Koukousei no Nichijou",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD6gElXsAA_5Nm?format=jpg&name=4096x4096",

        sinopsis: `
            Tadakuni, Hidenori y Yoshietake son tres estudiantes de Instituto Sanada, que es solo para chicos.<br>
            Al no haber chicas, los chicos se encuentran desinhibidos, por lo cual suelen hacer tonterías, contar historias o a planear cómo conseguir novia.
        `,

        ficha: [
            "Titulo: Danshi Koukousei no Nichijou",
            "Año: 2012",
            "Formato: Serie TV",
            "Director: Shinji Takamatsu",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,29GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmP1oLW8AAjGXy?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/dknnGD" }
        ]
    },

    "heavy": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Heavy [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdmnYNcXMAAFHDq?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Heavy",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD8BP2WsAAWfpH?format=jpg&name=large",

        sinopsis: `
            Guy es un luchador callejero japonés en Nueva York que elige entrenar bajo el famoso entrenador Alex Gordon<br>
            y del exboxeador Lucky Roman, con la esperanza de ser campeón de la categoría peso pesado<br>
            y así poder recaudar suficiente dinero para financiar una operación que salve la vida de su padre.
        `,

        ficha: [
            "Titulo: Heavy",
            "Año: 1990",
            "Formato: Película",
            "Director: Noboru Ishiguro",
            "Estudio de animación: Artland, Nippon Animation, K-Production",
            "Demografía: Shōnen",
            "Género: Drama, acción, boxeo",
            "Duración: 60 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 650MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmnRHZWgAAXTNg?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/HeavyGD" }
        ]
    },

    "sakigake!!-cromartie-koukou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sakigake!! Cromartie Koukou [Sub Español] [26/26]",
        portada: "https://pbs.twimg.com/media/GdmsVGcX0AADr1z?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sakigake!! Cromartie Koukou",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD8mO4WsAAHZE5?format=jpg&name=900x900",

        sinopsis: `
            El honesto y leal Kamiyama ha ido a parar al conflictivo Instituto Cromartie, donde todo el mundo es un delincuente.<br>
            Como es de esperar, pasará a ser el jefe de su clase, debido a la lógica invertida de que sólo un conejito realmente duro<br>
            se atrevería tranquilamente a estar entre una manada de leones.<br>
            Así empieza una historia que parodia cada uno de los tópicos del anime de "tipos duros" hasta límites insospechados.
        `,

        ficha: [
            "Titulo: Sakigake!! Cromartie Koukou",
            "Año: 2003",
            "Formato: Serie TV",
            "Director: Hiroaki Sakurai",
            "Estudio de animación: Production I.G",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar, parodia",
            "Duración: 15 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,30GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmqXVmXwAAAzgh?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/sakigakeGD" }
        ]
    },

    "jungle-de-ikou!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Jungle de Ikou! [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GdmyHd_XEAAtezn?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Jungle de Ikou!",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD87a2WYAAQEDy?format=jpg&name=large",

        sinopsis: `
            El padre de Natsumi que trabaja como arqueólogo se encuentra en una excavación en Nueva Guinea y cuando vuelve le regala una estatua a su hija.<br>
            Lo que Natsumi no sabe es que la estatua es un sello del Dios de la destrucción y el Caos, Ongo.<br>
            Ella libera a Ongo cuando se pone los pendientes de la estatua. En lugar de ser un horrible monstruo,<br>
            Ongo aparece como un chico de la jungla súper-deformado. Natsumi entonces tiene un sueño donde Aham, Dios de la Tierra, se la aparece.<br>
            él es un viejo shaman pervertido que tiene un largo cuerno cubriendo sus partes privadas.<br>
            Aham le da a Natsumi el collar calavera que le permite transformarse en la pechugona Diosa Floral Mii.<br>
            Para transformarse, Natsumi debe realizar un baile erótico y pervertido, transformándose cuando aparentemente tiene un orgasmo.<br>
            Esto da el tono para el resto de la serie, cualquier otra magia que una chica realiza va acompañada de un baile.
        `,

        ficha: [
            "Titulo: Jungle de Ikou!",
            "Año: 1997",
            "Formato: OVA",
            "Director: Yuji Moriyama",
            "Estudio de animación: Studio Fantasia, Chaos Project",
            "Demografía: Shōnen",
            "Género: Acción, aventura, comedia, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 3/3",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 658MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmyRIVXAAA2jCM?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/JungleGD" },
            { servidor: "mega", url: "https://exe.io/JungleMG" }
        ]
    },

    "master-mosquiton": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Master Mosquiton [Varios Idiomas] [6/6]",
        portada: "https://pbs.twimg.com/media/Gdp-1rdW8AA-lY2?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Master Mosquiton",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD_LKSWMAA79bV?format=jpg&name=large",

        sinopsis: `
            Ahora que tiene un ayudante no muerto, Inaho decide arrastrar a Mosquiton, el vampiro, por todo el mundo en busca de O-Parts,<br>
            artefactos mágicos que conceden una vida inmortal sin los desagradables efectos secundarios del vampirismo.<br>
            Sin embargo, deberá enfrentarse a un ejército de monstruos, monjes locos, momias<br>
            e incluso con la ex-mujer de 300 años de Mosquiton que va perpetuamente desnuda.
        `,

        ficha: [
            "Titulo: Master Mosquiton",
            "Año: 1996",
            "Formato: OVA",
            "Director: Yusuke Yamamoto",
            "Estudio de animación: Zero-G Room",
            "Demografía: Shōnen",
            "Género: Acción, aventura, fantasía, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 6/6",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,48GB",
            "Audio: Español, Japonés, Italiano e Inglés",
            "Subs: Español, Portugués, Ruso, Chino e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gdp-qswX0AAb6iH?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MosquitonGD" }
        ]
    },

    "mazinkaiser": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mazinkaiser [Sub Español] [7/7]",
        portada: "https://pbs.twimg.com/media/GdqBDWyWMAAO7wd?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mazinkaiser",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD_c19XoAAR39x?format=jpg&name=4096x4096",

        sinopsis: `
            En una de sus batallas épicas, el Equipo de Mazinger sufre una aplastante derrota a manos del Dr. Infierno y sus secuaces,<br>
            tras ser robado Mazinger Z, y su piloto, el legendario Kôji Kabuto, desaparecido en acción.<br>
            Justo cuando el segundo al mando del Dr. Infierno, el Barón Ashura, utiliza a Mazinger Z contra nuestros héroes,<br>
            Kôji hace un regreso sorpresivo en Mazinkaiser, un Mazinger totalmente nuevo con una armadura más pesada y ataques letales.
        `,

        ficha: [
            "Titulo: Mazinkaiser",
            "Año: 2001",
            "Formato: OVA",
            "Director: Masahiko Murata",
            "Estudio de animación: Brain's Base",
            "Demografía: Shōnen",
            "Género: Mecha, Ciencia Ficción, Comedia",
            "Duración: 30 min por ova",
            "Ovas: 7/7",
            "Resolución: 1080x720p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 823MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdqBJqBWwAAyhie?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MazinkaiserGD" },
            { servidor: "mega", url: "https://exe.io/MazinkaiserMG" }
        ]
    },

    "O1-pound-no-fukuin": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "O1 Pound no Fukuin [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/GdrHxAYWoAAZFTL?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "O1 Pound no Fukuin",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEF5A3XEAAsFGm?format=jpg&name=small",

        sinopsis: `
            Asami Onohara es una preciosa estudiante de 17 años que guarda un secreto que no le ha contado a nadie: en realidad ella ya está casada.<br>
            Su marido, Kyosuke Ichimaru, es su profesor de física.<br>
            Ahora además de sus obligaciones como estudiante, tiene que cuidar de su casa y mantener en secreto su matrimonio en la escuela<br>
            ¿Podrá Asami con todo esto? ¿Tendrá éxito en que su danna-sama se "interese" en ella?
        `,

        ficha: [
            "Titulo: O1 Pound no Fukuin",
            "Año: 1988",
            "Formato: OVA",
            "Director: Makura Saki",
            "Estudio de animación: Gallop",
            "Demografía: Shōnen",
            "Género: Boxeo, comedia, romance",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 514,67MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrHz7UXQAAOmVV?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/OnepoundGD" },
            { servidor: "mega", url: "https://exe.io/OnepoundMG" }
        ]
    },

    "koukou-butouden-crows": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Koukou Butouden Crows [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GdrSxrQXcAAoAaw?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Koukou Butouden Crows",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEHg2nXAAAWyVK?format=jpg&name=900x900",

        sinopsis: `
            Bouya Harumichi es un nuevo estudiante transferido a la escuela secundaria para varones de Suzuran, un lugar donde solo se reúnen los peores delincuentes.<br> Debido a su gran cantidad de delincuentes que son odiados por la gente en general por su mal augurio, al igual que los cuervos,<br>
            también se la conoce como "Escuela secundaria de cuervos". Harumichi es un luchador increíblemente fuerte pero tiene una personalidad irresponsable.<br>
            ¿Cómo actuará en este nuevo entorno donde todos son delincuentes?
        `,

        ficha: [
            "Titulo: Koukou Butouden Crows",
            "Año: 1994",
            "Formato: OVA",
            "Director: Masamune Ochiai",
            "Estudio de animación: Knack Productions",
            "Demografía: Shōnen",
            "Género: Comedia, acción, delicuentes, vida escolar",
            "Duración: 50 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 398MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrS2qeXAAAZ4GP?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CrowGD" }
        ]
    },

    "shoubushi-densetsu-tetsuya": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shoubushi Densetsu Tetsuya [Sub Español] [20/20]",
        portada: "https://pbs.twimg.com/media/GdrgyEDXYAA6Br9?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shoubushi Densetsu Tetsuya",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEMf6BXQAAOYu2?format=jpg&name=4096x4096",

        sinopsis: `
            Esta historia es una adaptación de la vida del joven Asada Tetsuya, un famoso novelista y jugador de mahjong.<br><br>
            
            Shinjuku en 1946 tras la Guerra del Pacífico. Tetsuya Asada aprende los secretos del Mahjong (un juego chino de tablero) de un anciano, Boshuu, su mentor.<br>
            Asada pronto se convierte en un gran jugador de mahjong, y con el tiempo ganó su primer título, Saint Jong (Jong Sei).<br>
            La historia de su vida es adaptada en este anime.
        `,

        ficha: [
            "Titulo: Shoubushi Densetsu Tetsuya",
            "Año: 2000",
            "Formato: Serie TV",
            "Director: N/A",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Drama, juego de estrategia",
            "Duración: 25 min por capítulo",
            "Capítulos: 20/20",
            "Resolución: 768x576p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,19GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrguUUWsAAlolX?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/TetsuyaGD" }
        ]
    },

    "teizokurei-daydream": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Teizokurei Daydream [Dual Audio] [4/4]",
        portada: "https://pbs.twimg.com/media/GdrkkGLWwAAJJVi?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Teizokurei Daydream",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNuKHSWUAExhDx?format=jpg&name=4096x4096",

        sinopsis: `
            Desde que tiene uso de razón, Misaki Saiki ha tenido la capacidad de hablar con fantasmas.<br><br>
            
            Misaki trabaja en una división secreta de la ciudad que se ocupa de casos sobrenaturales y como ama en un club S&M,<br>
            donde ha ganado fama por su extraordinaria capacidad para dominar los deseos retorcidos de los hombres.<br>
            Sin embargo, estos talentos especiales le han impedido llevar una vida normal.<br><br>
            
            Todos los días tiene que lidiar con fans demasiado entusiastas o acosadores, y, peor aún, con espíritus perdidos que necesitan ayuda.
        `,

        ficha: [
            "Titulo: Teizokurei Daydream",
            "Año: 2004",
            "Formato: OVA",
            "Director: Osamu Sekita",
            "Estudio de animación: Hal Film Maker",
            "Demografía: Shōnen",
            "Género: Drama, juego de estrategia",
            "Duración: 25 min por ova",
            "Ovas: 4/4",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,92GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrkgOjW4AAwN8D?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/DaydreamGD" }
        ]
    },

    "terra-e": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Terra e... [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdrpzPUWAAE8Xlx?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Terra e...",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNuppxWMAEDWBV?format=jpg&name=4096x4096",

        sinopsis: `
            Una maltratada humanidad ha abandonado su derruido mundo, cediendo su poder y destino a las computadoras.<br><br>
            
            Todos los nuevos seres humanos son engendrados a través de tubos de ensayo y enviados al cuidado de parejas seleccionadas al azar hasta los 14 años.<br><br>
            
            En el "día del despertar", son enviados a estaciones espaciales en donde sus recuerdos son borrados,<br>
            haciéndolos más adecuados para la formación de obedientes ciudadanos. Sin embargo, algunas veces los niños "despertados" adquieren poderes psíquicos,<br>
            siendo capaces de resistirse al acondicionamiento mental, constituyendo una amenaza para la supremacía del reverenciado "Sistema SD".<br><br>
            
            Los mu, como así son llamados, mientras intentan huir desesperadamente de la persecución gubernamental que los cataloga como demonios,<br>
            buscan a un líder que los pueda orientar hacia la libertad.
        `,

        ficha: [
            "Titulo: Terra e...",
            "Año: 1980",
            "Formato: Película",
            "Director: Hideo Onchi",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Acción, ciencia ficción, drama",
            "Duración: 120 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 1024x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,27GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrpvY3WUAAhwVn?format=jpg&name=small",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/TerraeGD" }
        ]
    },

    "ufo-princess-valkyrie": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "UFO Princess Valkyrie [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/GwUp-_ZXYAAtlfU?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "UFO Princess Valkyrie",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv58XldW0AAv9lD?format=jpg&name=4096x4096",

        sinopsis: `
            La princesa de Valhalla, Valkyrie, aterriza de emergencia en la tierra y su nave se estrella contra Kazuto.<br>
            Para salvarlo de la muerte le da parte de su alma. A consecuencia de esto Valkyrie ha vuelto a ser una niña.<br>
            Kazuto y amigos ahora deben tratar con desafíos y problemas diarios para resolver cómo regresar a Valkyrie a su estado normal...
        `,

        ficha: [
            "Titulo: UFO Princess Valkyrie",
            "Año: 2002",
            "Formato: Serie TV",
            "Director: Shigeru Ueda",
            "Estudio de animación: TNK",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, ciencia ficción",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 3,00GB",
            "Audio: Español y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwUp6quWsAE27y-?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/ufo-princess-valkyrie-TBX" }
        ]
    },

    "tattoon-master": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tattoon Master [Dual Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/GwK738qW0AE1H4k?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tattoon Master",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv59PcNWUAAG6_f?format=jpg&name=4096x4096",

        sinopsis: `
            Masae, la aventurera madre de Hibio, abandona a su familia y se va de su hogar para investigar a una misteriosa tribu y su curioso poder.<br>
            Sin embargo, cuando habla con Nima, la líder de la tribu, para que le permita llevar a cabo su investigación,<br>
            esta se niega a compartir los secretos de su poder y decide acabar con ella.<br>
            Afortunadamente, la joven y bella Nima ve una foto familiar donde sale el hijo de Masae, Hibio, y se enamora de él a primera vista.<br>
            Más tarde, Nima accede a la petición de Masae con la condición de dejarla casarse con su hijo.<br>
            Y después de llegar a un acuerdo, Nima parte hacia Tokio para conocer a su nuevo marido.
        `,

        ficha: [
            "Titulo: Tattoon Master",
            "Año: 1996",
            "Formato: OVA",
            "Director: Kazuyuki Hirokawa",
            "Estudio de animación: AIC",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar, aventura",
            "Duración: 30 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 603,71MB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwK7xJsWMAIJ8PP?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/tattoon-master-TBX" }
        ]
    },

    "miami-guns": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Miami Guns [Sub Español e Inglés] [13/13]",
        portada: "https://pbs.twimg.com/media/GwK738qW0AE1H4k?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Miami Guns",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv59nKHX0AAH7kF?format=jpg&name=4096x4096",

        sinopsis: `
            La mimada y rica Yao, decide unirse a las fuerzas policiales de Miami para divertirse en persecuciones de coches, tiroteos y destrucción gratuita y desdenfrenada.<br>
            La psicótica y no muy brillante chica tiene como compañera a Lu Amano, la silenciosa y sarcástica hija del jefe de policía.<br>
            Juntas limpiarán las calles de Miami y se las verán con un misterioso sindicato del crimen conocido solamente como "La Organización".
        `,

        ficha: [
            "Titulo: Miami Guns",
            "Año: 2000",
            "Formato: Serie TV",
            "Director: Yoshitaka Koyama",
            "Estudio de animación: Group TAC",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 696x476p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,66GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwKz6xiXYAEGCpD?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/miami-guns-TBX" }
        ]
    },

    "i-my-me!-strawberry-eggs": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "I My Me! Strawberry Eggs [Español] [13/13]",
        portada: "https://pbs.twimg.com/media/GwQVbxDWEAAwHAW?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "I My Me! Strawberry Eggs",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv5_TiFXIAAUXjO?format=png&name=large",

        sinopsis: `
            La historia se centra en un personaje que es Hibiki Amawa, su ambición o meta es llegar a ser un Maestro de Educación Física.<br>
            Pero... la principal de la escuela es una racista que solo permite que los maestros en su escuela sean solo mujeres.<br>
            Así que como nuestro protagonista no es una mujer, cuando fue a pedirle a la principal si lo aceptaban, esta lo rechazo.<br>
            Aunque en esa escuela hacia falta un maestro de Educación Física.<br>
            Ella (la principal) lo que quiere es que su escuela poco a poco se convierta en un escuela solamente para chicas<br>
            y esto lo espera lograr dándole solo trabajo a maestras y bajando el numero de estudiantes masculinos todos los años<br>
            y subiendo el numero de estudiantes femeninos.
        `,

        ficha: [
            "Titulo: I My Me! Strawberry Eggs",
            "Año: 2001",
            "Formato: Serie TV",
            "Director: Yūji Yamaguchi",
            "Estudio de animación: TNK",
            "Demografía: Shōnen",
            "Género: Comedia, drama, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 884,69MB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwQUEwkXwAAOXDH?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/Strawberry-Eggs-TBX" }
        ]
    },

    "moldiver": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Moldiver [Tri Audio] [6/6]",
        portada: "https://pbs.twimg.com/media/GwPClWOWQAEXzNu?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Moldiver",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv5_4wDW0AAM1fJ?format=jpg&name=4096x4096",

        sinopsis: `
            Ozora Hiroshi, un joven científico, descubre la unidad MOL y la utiliza para crear un traje que le otorga poderes y así cumplir su sueño de convertirse en superhéroe.<br>
            Sólo hay un problema, su hermana pequeña Mirai...
        `,

        ficha: [
            "Titulo: Moldiver",
            "Año: 1993",
            "Formato: OVA",
            "Director: Hirohide Fujiwara",
            "Estudio de animación: AIC",
            "Demografía: Shōnen",
            "Género: Acción, mecha, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 6/6",
            "Resolución: 608x464p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,36GB",
            "Audio: Español, Japonés y Catalán",
            "Subs: Español y Catalán"
        ],

        capturas: "https://pbs.twimg.com/media/GwPBIrVXgAEbmX5?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/moldiver-TBX" }
        ]
    },

    "ashita-no-joe": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ashita no Joe [Sub Español] [79/79]",
        portada: "https://pbs.twimg.com/media/Gv8Ixn7XcAAdtax?format=png&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ashita no Joe",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6BFIYXEAAuaNX?format=png&name=900x900",

        sinopsis: `
            Ambientada en la década de 1960, Joe es un huérfano problemático que vaga por los tugurios de Tokio donde conoce a un ex boxeador alcohólico: Tange Danpei,<br>
            que vé en él un gran potencial como boxeador. Pero entonces, Joe termina en problemas y es recluido en el centro de detención juvenil.<br>
            Una vez dentro, se mete en una pelea pero termina siendo derrotado por Rikiishi Toru que es un boxeador campeón de calibre profesional.<br>
            Mientras se encuentra encarcelado, Joe recibe una formación especial de Tange a través de cartas.<br>
            Tras su liberación, Joe rápidamente se convierte en un boxeador de élite y famoso por su cruzada devastadora.<br>
            Mientras tanto, Rikiishi Toru también es liberado de la cárcel y rápidamente retoma su carrera en el boxeo.<br>
            Toru finalmente consigue su oportunidad para luchar por el cinturón de campeón del mundo, pero antes de eso, quiere una pelea con Joe.
        `,

        ficha: [
            "Titulo: Ashita no Joe",
            "Año: 1970",
            "Formato: Serie TV",
            "Director: Osamu Dezaki",
            "Estudio de animación: Mushi Production",
            "Demografía: Shōnen",
            "Género: Boxeo, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 79/79",
            "Resolución: 1440x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 38,90GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwKvprAXkAI9wxa?format=png&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/Ashita-no-joe-TBX" }
        ]
    },

    "koutetsu-tenshi-kurumi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Koutetsu Tenshi Kurumi [Dual Audio] [24/24]",
        portada: "https://pbs.twimg.com/media/GwQREAbWkAEBAae?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Koutetsu Tenshi Kurumi",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6GuWlW8AAQ9p2?format=png&name=900x900",

        sinopsis: `
            "Steel Angel" (Ángel de Acero) es una androide que tiene un corazón de ángel creado por una poderosa magia.<br>
            En otras palabras, Steel Angel es una criatura creada a partir de la ciencia y la magia. Kurumi es el primer Steel Angel, y se despierta cuando Nakahito la besa.<br>
            Nakahito es el segundo hijo de "Onmyoudou Shuke"(la casa del líder japonés espiritual del Ying y el Yang). Ella siente mucho cariño por él y le llama "maestro".<br>
            Nunca obedece órdenes que no sean las de Nakihito.<br>
            Ahora, Nakihito, un muchacho de buen corazón, y Kurumi, un androide con corazón de ángel e invencible poder, ¡son un dúo inseparable!
        `,

        ficha: [
            "Titulo: Koutetsu Tenshi Kurumi",
            "Año: 1999",
            "Formato: Serie TV",
            "Director: Naohito Takahashi",
            "Estudio de animación: OLM",
            "Demografía: Shōnen",
            "Género: Comedia, mecha, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 832x624p (DVD-RIP)",
            "Tamaño: 5,54GB",
            "Audio: Español Latino y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwQO1YGXMAEYqfb?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/Steel-Angel-Kurumi-TBX" }
        ]
    },

    "rakushou!-hyper-doll": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Rakushou! Hyper Doll [Tri Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/GwO2fVzWoAEKEa2?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Rakushou! Hyper Doll",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6HhgEWQAA89On?format=png&name=4096x4096",

        sinopsis: `
            Disfrazadas de escolares, dos superheroínas prefieren hacer el tonto en vez de proteger la Tierra de una invasión de monstruos gigantes.
        `,

        ficha: [
            "Titulo: Rakushou! Hyper Doll",
            "Año: 1995",
            "Formato: OVA",
            "Director: Moriwaki Makoto",
            "Estudio de animación: Triangle Staff",
            "Demografía: Shōnen",
            "Género: Aventura, comedia, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 2/2",
            "Resolución: 720x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 696,53MB",
            "Audio: Español, Japonés e Inglés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwLe9nqXAAAGxn2?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/hyper-doll-TBX" }
        ]
    },

    "air-gear": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Air Gear [Dual Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/GwK_ujCXUAAF655?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Air Gear",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6H7yfXUAEXzzj?format=png&name=4096x4096",

        sinopsis: `
            En esta era de deportes y juegos extremos, ocurre algo inesperado, y eso es el Air Treck.<br>
            Es la historia de un chico llamado Ikki, que al descubrir el Air Treck, abre su mundo a un nuevo nivel.<br>
            El pequeño sabe lo que es desenvolverse en este mundo de 'Guerras' y peligrosos trucos que solo con Air Treck se pueden hacer.<br>
            Ikki va a formar parte de un grupo y forja su propio destino.
        `,

        ficha: [
            "Titulo: Air Gear",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Hajime Kamegaki",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, acción",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25 + Especial x1",
            "Resolución: 768x576p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 8,14GB",
            "Audio: Español y Japonés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwK_HhWX0AAGuNg?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/air-gear-TBX" }
        ]
    },

    "power-dolls": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Power Dolls [Tri Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/GwPayVYWoAEpuuQ?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Power Dolls",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6IXyDXMAA7tzj?format=png&name=medium",

        sinopsis: `
            Año 2535 DC, debido a la opresiva fuerza policíaca de inmigración del planeta Tierra, el planeta colonizado Omni se reveló buscando su independencia.<br>
            En esta guerra las naves-soldado fueron utilizadas por primera vez por el Ejército Omni, iniciando una nueva era en los combates mecanizados.<br>
            Entonces los Comandos de las naves–soldado crearon una Unidad Especial de ataque, formada enteramente por mujeres, llamada Power Dolls.
        `,

        ficha: [
            "Titulo: Power Dolls",
            "Año: 1996",
            "Formato: OVA",
            "Director: Tsuneo Tominaga (ep 1), Masamitsu Hidaka (ep 2)",
            "Estudio de animación: OLM, Artmic",
            "Demografía: Shōnen",
            "Género: Acción, aventura, mecha",
            "Duración: 30 min por ova",
            "Ovas: 2/2",
            "Resolución: 696x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 824,34MB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwPbIl8XkAALCUB?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/power-dolls-TBX" }
        ]
    },

    "solty-rei": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Solty Rei [Dual Audio] [25/25]",
        portada: "https://pbs.twimg.com/media/GwP3Z59X0AAqbVO?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Solty Rei",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6N8C4XkAEri-C?format=png&name=4096x4096",

        sinopsis: `
            En un mundo brutal y con una sociedad defenestrada solamente existe una regla, cada hombre debe mirar por sí mismo.<br>
            Un inesperado fenómeno atmosférico llamado el electro-tsunami ha matado y mutilado a más de cien mil personas.<br>
            Roy Levant, un atormentado ex-policía que se ha convertido en un generoso cazarrecompensas, se ve involuntariamente enredado con Solty, un misterioso androide.<br>
            Mientras tratan de establecer unas normas de convivencia, se ven envueltos en una red de violencia e intriga.<br>
            El carácter áspero de Roy y su obsesión por encontrar a su hija desaparecida desprecian en un principio la presencia de Solty,<br>
            que hará todo lo posible para ganarse su respeto.
        `,

        ficha: [
            "Titulo: Solty Rei",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Yoshimasa Hiraike",
            "Estudio de animación: Gonzo, AIC",
            "Demografía: Shōnen",
            "Género: Acción, mecha, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24 + Especial x1",
            "Resolución: 864x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,30GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwP3VfzXkAIW6kI?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/solty-rei-TBX" }
        ]
    },

    "s-cry-ed": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "s.CRY.ed [Tri Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/GwQEOS5XUAAcLyR?format=png&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "s.CRY.ed",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6OyWXX0AAYKrI?format=png&name=4096x4096",

        sinopsis: `
            En el futuro, un fenómeno inexplicable ha ocurrido en una distante isla llamada "La tierra perdida", dando lugar a una nueva especie de humanos.<br>
            Estos humanos evolucionados, llamados usuarios de Alter, son capaces de manipular materia y reformarla en formas únicas.<br>
            En esta isla remota, aquellos nacidos dentro de una ciudad amurallada son ciudadanos, mientras que los nacidos fuera viven sin leyes.<br>
            En un intento de mantener la paz, la fuerza policial HOLD junto al grupo de elite de usuarios de Alter,<br>
            HOLY, capturan a los peligrosos usuarios de Alter nativos y les ofrecen una opción... unirse a HOLY o ser aprisionados.<br>
            Después del encuentro del joven usuario de Alter nativo, Kazuma, con HOLY, las dudas crecen:<br>
            ¿De verdad esta HOLY interesada en el bien común, o hay alguna otra razón detrás de sus acciones?
        `,

        ficha: [
            "Titulo: s.CRY.ed",
            "Año: 2001",
            "Formato: Serie TV",
            "Director: Gorō Taniguchi",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Acción, aventura, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,36GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GwP-xRcXkAAJ0vr?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/Scryed-TBX" }
        ]
    },

    "muteki-kanban-musume": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Muteki Kanban Musume [Sub español] [12/12]",
        portada: "https://pbs.twimg.com/media/GwPKmXDWQAE2ZL5?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Muteki Kanban Musume",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6RpA3XgAAEVtm?format=png&name=medium",

        sinopsis: `
            Miki Onimaru, hija de la dueña de un restaurante chino de ramen, está ayudando a su madre a sacar adelante el negocio.<br>
            Miki es la Kamban Musume o repartidora. Pero a ella le encanta pelear y siempre crea problemas.<br>
            ¿Será realmente de ayuda para el restaurante?
        `,

        ficha: [
            "Titulo: Muteki Kanban Musume",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Nobuo Tomisawa",
            "Estudio de animación: Telecom Animation Film",
            "Demografía: Shōnen",
            "Género: Comedia, acción",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 768x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,99GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwPHoWYWkAIbnwJ?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/muteki-kanban-musume-TBX" }
        ]
    },

    "mushrambo": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mushrambo [Español] [32/32]",
        portada: "https://pbs.twimg.com/media/GwP6IlQXUAEob3_?format=png&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mushrambo",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6Squ3XkAAuB00?format=png&name=large",

        sinopsis: `
            Quinientos años en el futuro, la humanidad ha sido eliminada por los enterrícolas,<br>
            criaturas genéticamente creadas a través de la unión de ADN humano y animal por el doctor Daigo Tatsuro,<br>
            cuyo propósito inicial era ayudar a la raza humana a sobrevivir un poderoso virus que amenazaba con acabar toda vida sobre la faz del planeta.<br>
            Una guerra se desencadenó entre ambas razas, con el vencimiento de la nueva.<br>
            Aparentemente, sólo una humana sobrevivió al fin de su especie: Yakumo, la hija del doctor Tatsuro,<br>
            quien sumergida en un sueño criogénico en una cápsula de tiempo,<br>
            despierta en esa nueva época con el propósito de cumplir una misión muy especial: Llegar a Shinzo,<br>
            el lugar en donde los humanos sobrevivientes huyeron, esperando su llegada.<br>
            La llegada de la humana capaz de lograr la paz de ese mundo devastado y en ruinas.<br>
            El camino hacia Shinzo no es fácil, pero la joven cuenta con la ayuda de tres guardianes enterrícolas: Mushra, Saago y Kutal.
        `,

        ficha: [
            "Titulo: Mushrambo",
            "Año: 2000",
            "Formato: Serie TV",
            "Director: Tetsuo Imazawa",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Aventura, drama, fantasía",
            "Duración: 25 min por capítulo",
            "Capítulos: 32/32",
            "Resolución: 512x384p (TV-RIP)",
            "Tamaño: 5,93GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwP4VwKWYAATzYy?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/shinzo-TBX" }
        ]
    },

    "bakuretsu-hunters": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bakuretsu Hunters [Sub español] [26/26]",
        portada: "https://pbs.twimg.com/media/GwLaJjUW4AUrQg7?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bakuretsu Hunters",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6THRyXMAAAMeb?format=png&name=large",

        sinopsis: `
            Los magos dominan la tierra con puño de hierro, abusando de la gente corriente para sus propios fines,<br>
            pero hay una esperanza para los oprimidos: Los Bakuretsu Hunters (Cazadores de Magos).<br>
            Cada uno de estos cinco guerreros tiene habilidades únicas, así como una personalidad un tanto peculiar:<br>
            El jefe del grupo es Carrot Glace, que tiene inmunidad a la magia y siempre busca estar en compañía de todas las chicas posibles;<br>
            su hermano Marron Glace, es un mago poderoso; Tira Misu, una chica sensible que se convierte en una ama experta del látigo cuando surge la necesidad;<br>
            su hermana, Chocolate Misu, más sociable que Tira y hábil con el garrote; y Gatteau Mocha, el fortachón del grupo.<br>
            Bajo el liderazgo de Big Momma y su mensajera Dotta, los Bakuretsu Hunters eliminan a quienes atormentan a la gente,<br>
            pero ignoran la importante tarea que les ha sido encomendaba: impedir la destrucción del mundo.
        `,

        ficha: [
            "Titulo: Bakuretsu Hunters",
            "Año: 1995",
            "Formato: Serie TV",
            "Director: Kōichi Mashimo",
            "Estudio de animación: Xebec",
            "Demografía: Shōnen",
            "Género: Aventura, comedia, ecchi",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 5,33GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwLYJWkXUAA0_B2?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/bakuretsu-hunters-TBX" }
        ]
    },

    "vandread": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Vandread [Dual Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/GwUryObWIAEdoNE?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Vandread",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6TkXQWsAA8orH?format=png&name=4096x4096",

        sinopsis: `
            La vida apesta para Hibiki. La sociedad Intergaláctica ha prorrumpido en una guerra civil entre hombres y mujeres<br>
            y ha sido asignado en la cadena de ensamblaje de los mechas de guerra, siendo el hazmerreir de sus compañeros e incapaz de alcanzar el sueño de construir su propio mecha.<br> Finalmente decide que ya ha tenido suficiente y planea robar un mecha para sus propósitos...<br>
            lo que resulta haber sido una mala idea, pues se ve envuelto en una batalla en el medio del espacio,<br>
            y, más tarde, tendrá que enfrentarse cara a cara y convivir con el enemigo: las mujeres.
        `,

        ficha: [
            "Titulo: Vandread",
            "Año: 2000",
            "Formato: Serie TV",
            "Director: Takeshi Mori",
            "Estudio de animación: Gonzo",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, mecha",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 720x384p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,00GB",
            "Audio: Español Latino y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwUrOs9WYAExrZ6?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/vandread-TBX" }
        ]
    },

    "kenyuu-densetsu-yaiba": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kenyuu Densetsu Yaiba [Español] [52/52]",
        portada: "https://pbs.twimg.com/media/GwUvCr-XgAE4w7o?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kenyuu Densetsu Yaiba",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6T5RXWYAAuI2j?format=png&name=large",

        sinopsis: `
            Yaiba Kurogane y sus mascotas, un tigre (Kaguetora) y un buitre (Shonosuke),<br>
            vuelven a casa para mejorar su entrenamiento después de haber vivido en una remota y abandonada isla con su padre, que le enseña todos sus conocimientos de samurái.<br>
            Yaiba se queda a vivir en casa de unos viejos amigos de su padre: Raizo y su hija Sayaka.<br>
            Tras matricularse en el mismo instituto que Sayaka conoce a Takeshi Onimaru, el campeón de Kendo de la escuela y que será su mayor rival desde el primer día.<br>
            <br>
            Cuando Takeshi libera el poder demoníaco de una misteriosa espada es poseído por el dios del viento y adquiere nuevas habilidades con las que destruir a Yaiba.<br>
            Éste va hacia las montañas acompañado por Sayaka y sus mascotas en busca de la ayuda del legendario Musashi Miyamoto, que custodia la espada del dios del rayo.<br>
            En su intención de vencer a Takeshi con la ayuda de sus amigos y la espada del dios del trueno,<br>
            Yaiba irá reuniendo siete esferas mágicas con las que enfrentarse a Takeshi y sus esbirros.<br>
            <br>
            Desgraciadamente, al tratar de dominar el poder de la espada despierta accidentalmente a la Princesa Luna, una antigua rival del dios del trueno.<br>
            La princesa Luna intentará de nuevo dominar el mundo.<br>
            Yaiba y Takeshi deberán olvidar sus diferencias y luchar unidos para salvar el mundo de esta.
        `,

        ficha: [
            "Titulo: Kenyuu Densetsu Yaiba",
            "Año: 1993",
            "Formato: Serie TV",
            "Director: Kunihiko Yuyama",
            "Estudio de animación: Pastel",
            "Demografía: Shōnen",
            "Género: Aventura, comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 52/52",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 11,32GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwUteg_WgAEXJ-m?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/yaiba-TBX" }
        ]
    },

    "bobobo-bo-bo-bobo": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bobobo-bo Bo-bobo [Español] [76/76]",
        portada: "https://pbs.twimg.com/media/GwVau52XsAA6dv7?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bobobo-bo Bo-bobo",
        portadaBusqueda: "https://pbs.twimg.com/media/GwVXD-CWgAI4TD6?format=jpg&name=large",

        sinopsis: `
            En el siglo XXXI la Tierra cae bajo el dominio del malvado emperador Bola de Billar IV, que odia a la gente con pelo, probablemente por envidia.<br>
            Por eso decide crear un ejército de Cazadores de Pelo, que se dedica a rapar a la gente de todo el mundo.<br>
            Bobobo, que desde pequeño tuvo la especial habilidad de comunicarse con su propio pelo, se ve empujado a luchar contra Bola de Billar IV,<br>
            y toma el seudónimo de "El liberta-cabelleras".<br>
            Con la ayuda de cada vez más personajes igual de variopintos que él, irá derrotando a las diferentes divisiones del ejército del malvado emperador,<br>
            hasta crear un mundo en el que el pelo de la gente pueda ser libre...
        `,

        ficha: [
            "Titulo: Bobobo-bo Bo-bobo",
            "Año: 2003",
            "Formato: Serie TV",
            "Director: Hiroki Shibata",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 76/76",
            "Resolución: 640x480p (TV-RIP)",
            "Tamaño: 16,26GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwVWpWwXUAM9x94?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/bobobo-TBX" }
        ]
    },

    "burning-blood": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Burning Blood [Sub Español e Inglés] [3/3]",
        portada: "https://pbs.twimg.com/media/GdyCjYzXcAAwuJA?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Burning Blood",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkjLHcWkAA06fy?format=jpg&name=900x900",

        sinopsis: `
            Ryo Takagi es un trompetista que está a punto de triunfar con su banda, pero también es un luchador nato cuya sangre comienza a arder cuando pelea en serio;<br>
            esto le dio el apodo de B.B ("Sangre Ardiente"). Sin embargo, después de sufrir una derrota absoluta a manos de un joven llamado Jin Moriyama,<br>
            Ryo decide cambiar su trompeta por un par de guantes de boxeo para tener una revancha como Moriyama la quiere: en el ring de boxeo.
        `,

        ficha: [
            "Titulo: Burning Blood",
            "Año: 1990",
            "Formato: OVA",
            "Director: Osamu Dezaki",
            "Estudio de animación: Magic Bus",
            "Demografía: Shōnen",
            "Género: Boxeo, acción, drama",
            "Duración: 50 min por ova",
            "Ovas: 3/3",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 3,22GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdyCf2SXkAAX2bv?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BurningBloodGD" }
        ]
    },

    "kennedy-knights-pilot-film": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Película piloto de los Caballeros Kennedy [Sub Español]",
        portada: "https://pbs.twimg.com/media/GeALj08WMAA2yEQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kennedy Knights Pilot Film",
        portadaBusqueda: "https://pbs.twimg.com/media/GbsoxQmWkAwko9z?format=jpg&name=large",

        sinopsis: `
            Película piloto no emitida basada en el manga Kennedy Knights de Mikiya Mochizuki.
        `,

        ficha: [
            "Titulo: Película piloto de los Caballeros Kennedy",
            "Alternative Titles: Kennedy Knights Pilot Film (English) ケネディ騎士団(チェックメイト)　パイロットフィルム (Japanese)",
            "Año: 2003",
            "Formato: Película",
            "Director: N/A",
            "Estudio de animación: TCJ",
            "Demografía: Shōnen",
            "Género: Acción",
            "Duración: 7 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 512x384p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 30,6MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GeALj08WMAA2yEQ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/KennedyKnightsGD" },
            { servidor: "mega", url: "https://exe.io/KennedyKnightsMG" },
            { servidor: "mediafire", url: "https://exe.io/KennedyKnightsMF" }
        ]
    },

    "koume-chan-ga-iku!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Koume-chan ga Iku! [Sub Español e Inglés] [12/12]",
        portada: "https://pbs.twimg.com/media/GeALj08WMAA2yEQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Koume-chan ga Iku!",
        portadaBusqueda: "https://pbs.twimg.com/media/Gd83jCgXYAA6bkT?format=jpg&name=4096x4096",

        sinopsis: `
            Koume es una nueva Office Lady (OL), empleada de Caramel Ribbon, Inc., una firma de diseñadores.<br>
            Esta es la historia de sus días y noches, completa con un humor único en Osaka.<br>
            Visto desde afuera, Kansai no parece el resto de Japón.<br>
            Ver este programa lo convertirá en un experto, incluso si no sabe nada sobre el área en este momento.<br>
            <br>
            Es una historia humorística de la vida en una compañía japonesa, con Koume, su afeminado jefe, y Kimi, un miembro de una pandilla de chicas,<br>
            mientras intentan vender (supuestamente) diseños nuevos y frescos. Los actores de voz también provienen de Kansai, asegurando la autenticidad.
        `,

        ficha: [
            "Titulo: Koume-chan ga Iku!",
            "Alternative Titles: 小梅ちゃんが行く!! (Japanese)",
            "Año: 1999",
            "Formato: Serie TV",
            "Director: Kazunari Kume",
            "Estudio de animación: Gainax, Group TAC",
            "Demografía: Seinen",
            "Género: Comedia, romance",
            "Duración: 5 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 768x576p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 438MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GrETYWMX0AARLJe?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/KoumechanGD" },
            { servidor: "mega", url: "https://exe.io/KoumechanMG" },
            { servidor: "mediafire", url: "https://exe.io/KoumechanMF2" }
        ]
    },

    "muerdeme-camaleon!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "¡Muérdeme, Camaleón! [Sub Español e Inglés] [6/6]",
        portada: "https://pbs.twimg.com/media/Gby6zvUWoAUVyTy?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bite Me! Chameleon",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkfsxFXMAAw5Xo?format=jpg&name=medium",

        sinopsis: `
            La historia sigue a Eisaku Yazawa, un estudiante de secundaria que es bajito, físicamente débil y un cobarde total.<br>
            Sin embargo, tiene un sueño enorme y bastante peligroso:<br>
            quiere convertirse en el líder bōsōzoku (pandillero motorizado) más legendario de todo Japón y gobernar a todos los matones.<br>
            <br>
            Como en una pelea real no tiene ninguna oportunidad, Yazawa sobrevive puramente a base de suerte absurda, malentendidos y faroles épicos.<br>
            Cada vez que se cruza con delincuentes reales y aterradores, alguna coincidencia loca (o accidentes donde él no hace nada)<br>
            hace que parezca que Yazawa los derrotó con extrema brutalidad o que es un genio táctico.<br>
            Gracias a esto, va construyendo poco a poco una reputación inmerecida como un tipo durísimo y sádico al que todas las pandillas empiezan a temer y respetar.
        `,

        ficha: [
            "Titulo: ¡Muérdeme, Camaleón!",
            "Alternative Titles: Bite Me! Chameleon (English) カメレオン (Japanese)",
            "Año: 1992",
            "Formato: OVA",
            "Director: Mitsuo Hashimoto",
            "Estudio de animación: Studio Egg",
            "Demografía: Seinen",
            "Género: Acción, comedia, yakuzas",
            "Duración: 50 min por ova",
            "Ovas: 6/6",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 3,48GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gby7P1PWMBQP82_?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CamaleonGD" },
            { servidor: "mega", url: "https://exe.io/CamaleonMG" },
            { servidor: "mediafire", url: "https://exe.io/CamaleonMF" }
        ]
    },

    "nozomi-witches": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "La Bruja Nozomi [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/Gdx3qAQWsAA2WWk?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Nozomi Witches",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkdRj4W8AAKho3?format=jpg&name=large",

        sinopsis: `
            Mini-serie de 3 episodios OVA (1992 - 1993).<br>
            Nozomi Egawa y Ryoutaro Shiba son dos nuevos estudiantes de instituto en la ciudad, y se mudan en casas anexas.<br>
            Nozomi se da cuenta de que Ryoutaro tiene una excelente habilidad de visión y reflejos, y le pide que se una al club del boxeo del instituto,<br>
            para cumplir el sueño de su hermano de representar a Japón en las Olimpiadas de Barcelona 92.
        `,

        ficha: [
            "Titulo: La Bruja Nozomi",
            "Alternative Titles: Nozomi Witches (English) のぞみ ウィッチィズ (Japanese)</i></b></p>",
            "Año: 1992",
            "Formato: OVA",
            "Director: Gisaburō Sugii",
            "Estudio de animación: GRUPO TAC",
            "Demografía: Seinen",
            "Género: Comedia, romance, deporte",
            "Duración: 50 min por ova",
            "Ovas: 3/3",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 1,32GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdx3h9QXoAALQfK?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/NozomiWitchesGD" },
            { servidor: "mega", url: "https://exe.io/NozomiWitchesMG" }
        ]
    },

    "mikeneko-holmes-no-yuurei-joushu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mikeneko Holmes no Yuurei Joushu [Sub Español]",
        portada: "https://pbs.twimg.com/media/Gdx9WEVWcAAjZwE?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mikeneko Holmes no Yuurei Joushu",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkgjgMXUAA5woh?format=jpg&name=900x900",

        sinopsis: `
            El despistado detective Katayama Yoshitaro vive con su hermana Harumi y su gato Holmes, que tiene un sexto sentido para resolver misterios.<br>
            Tras una fiesta del grupo de actores donde participa Harumi, ocurre un asesinato.<br>
            Por suerte para Yoshitaro, lleva al gato Holmes con él.
        `,

        ficha: [
            "Titulo: Mikeneko Holmes no Yuurei Joushu",
            "Año: 1992",
            "Formato: OVA",
            "Director: Nobuyuki Kitajima",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Drama, misterio, comedia",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 451MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdx9QdxWoAACXW_?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MikenekoGD" },
            { servidor: "mega", url: "https://exe.io/MikenekoMG" }
        ]
    },

    "kyukyoku-chojin-r": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kyūkyoku Chōjin R [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdyANj9XgAA4IFj?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kyūkyoku Chōjin R",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkhEcMW0AAZcyn?format=jpg&name=900x900",

        sinopsis: `
            La trama presentaba a R y Camera Club realizando una gira de sellos por todo Japón,<br>
            con la amenaza de que cerraran su club a menos que pudieran<br>
            recolectar todos los sellos antes de las 6:00 p.m.
        `,

        ficha: [
            "Titulo: Kyūkyoku Chōjin R",
            "Año: 1991",
            "Formato: OVA",
            "Director: Ami Tomobuki",
            "Estudio de animación: Studio COA",
            "Demografía: Seinen",
            "Género: Ciencia ficción, comedia",
            "Duración: 80 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 768x576p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 1,16GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdyARFNXcAAKji1?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ChojinRGD" },
            { servidor: "mega", url: "https://exe.io/ChojinRMG" }
        ]
    },

    "mellow": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mellow [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdxJWBjWUAAH2ug?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mellow",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbso9eXawAAlKke?format=jpg&name=900x900",

        sinopsis: `
            Una historia sobre un profesor travestido que se ocupa de una clase delincuente.
        `,

        ficha: [
            "Titulo: Mellow",
            "Alternative Titles: 女郎 [めろう] (Japanese)",
            "Año: 1993",
            "Formato: OVA",
            "Director: Teruo Kogure",
            "Estudio de animación: Knack Productions",
            "Demografía: Seinen",
            "Género: Acción, comedia, echhi",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 221MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdxJaebWoAEd06d?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MellowGD" },
            { servidor: "mega", url: "https://exe.io/MellowMG" },
            { servidor: "mediafire", url: "https://exe.io/MellowMF" }
        ]
    },

    "ore-no-sora-keiji-hen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ore no Sora: Keiji-hen [Sub Español e Inglés] [1/2]",
        portada: "https://pbs.twimg.com/media/Gv7j1uLW8AEif5A?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ore no Sora: Keiji-hen",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbsfv8_aMAAFwCJ?format=jpg&name=large",

        sinopsis: `
            Yasuda Ippei (Shonozaki Ken) es hijo de Yasuda Seijiro (Osugi Ren), el jefe del Grupo Yasuda, el mayor conglomerado empresarial de Japón.<br>
            Aunque es hijo de una familia distinguida, no tiene ningún aspecto desagradable y cae bien a todo el mundo.<br>
            sus logros académicos son excepcionales. Completó todo su programa de bachillerato en 2 años<br>
            y se matriculó en la Facultad de Derecho de la Universidad de Tokio sin estudiar para los exámenes.<br>
            Para establecer su propio concepto de la justicia, Yasuda abandona su puesto como heredero del Grupo Yasuda para asistir a la academia de policía.<br>
            Se convierte en detective de la comisaría de Kyobashi y se enfrenta con valentía a grandes males.
        `,

        ficha: [
            "Titulo: Ore no Sora: Keiji-hen",
            "Alternative Titles: 俺の空 刑事篇 (Japanese)",
            "Año: 1991",
            "Formato: OVA",
            "Director: Takeshi Shirato",
            "Estudio de animación: APPP",
            "Demografía: Seinen",
            "Género: Acción, drama, misterio",
            "Duración: 50 min por ova",
            "Ovas: 1/2",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 1,13GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gv7jhugWMAATVy2?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ore-no-sora-keiji-hen-GD" },
            { servidor: "mega", url: "https://exe.io/ore-no-sora-keiji-hen-MG" },
            { servidor: "mediafire", url: "https://exe.io/ore-no-sora-keiji-hen-MF" }
        ]
    },

    "naki-no-ryuu-hiryuu-no-shou-1991": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Naki no Ryuu: Hiryuu no Shou (1991) [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/Gv656V3WkAEOmTN?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Naki no Ryuu: Hiryuu no Shou (1991)",
        portadaBusqueda: "https://pbs.twimg.com/media/Gvw2P4HWsAEzlyY?format=jpg&name=large",

        sinopsis: `
            OVA publicado en 1991. A diferencia de la serie OVA anterior, este episodio fue producido por separado por Toshiba.
        `,

        ficha: [
            "Titulo: Naki no Ryuu: Hiryuu no Shou (1991)",
            "Alternative Titles: 哭きの竜 飛竜之章 (Japanese)",
            "Año: 1991",
            "Formato: OVA",
            "Director: Dezaki Satoshi",
            "Estudio de animación: Gainax, Magic Bus",
            "Demografía: Seinen",
            "Género: Acción, drama, mahjong",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 740MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gv64oVZXsAA6cCg?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/naki-no-ryuu-1995-GD" },
            { servidor: "mega", url: "https://exe.io/naki-no-ryuu-1995-MG" },
            { servidor: "mediafire", url: "https://exe.io/naki-no-ryuu-1995-MF" }
        ]
    },

    "koiko-no-mainichi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Seishun Fuufu Monogatari: Koiko no Mainichi [Sub Español e Inglés] [2/2]",
        portada: "https://pbs.twimg.com/media/GrETwfMWUAAqFD6?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Seishun Fuufu Monogatari: Koiko no Mainichi",
        portadaBusqueda: "https://pbs.twimg.com/media/GbsprMra4AA81qu?format=jpg&name=large",

        sinopsis: `
            Basado en el manga romántico "Koiko no Mainichi" de George Akiyama, publicado en la revista Weekly Manga Goraku.<br>
            <br>
            En una historia que oscila entre el drama serio y la comedia, Sabu, un gánster de Shinjuku, y su joven esposa Koiko intentan llevar una vida normal,<br>
            a pesar de las interferencias de la política pandillera y los negocios criminales. Tras salvarle la vida, Tominaga, el jefe de la pandilla de Sabu,<br>
            se enamora de Koiko y lo somete a situaciones cada vez más peligrosas con la esperanza de provocar su arresto y, así, obligarse a "cuidar" de Koiko mientras Sabu está en prisión.
        `,

        ficha: [
            "Titulo: Seishun Fuufu Monogatari: Koiko no Mainichi",
            "Alternative Titles: 青春夫婦物語　恋子の毎日 (Japanese)",
            "Año: 1989",
            "Formato: OVA",
            "Director: Ishiguro Noboru",
            "Estudio de animación: Artland",
            "Demografía: Seinen",
            "Género: Acción, drama, romance",
            "Duración: 50 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 1,95GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GrETavlWMAATkfm?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/Koiko-no-mainichi-GD" },
            { servidor: "mega", url: "https://exe.io/Koiko-no-mainichi-MG" },
            { servidor: "mediafire", url: "https://exe.io/Koiko-no-mainichi-MF" }
        ]
    },

    "aika": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "AIKa [Varios Idiomas] [7/7 + Especial]",
        portada: "https://pbs.twimg.com/media/GdsSDbFXcAAVepK?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "AIKa",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNwvPXXIAAFJ1y?format=jpg&name=medium",

        sinopsis: `
            Aika Sumeragi es una recuperadora de la compañía KK Corp. Excelente piloto de submarinos, maestra en Artes Marciales,<br>
            y piloto de su propio MIG-25, dispone de una armadura de un material especial llamado Ultranato,<br>
            que reacciona cuando Aika se encuentra en dificultades.<br><br>
            
            Respondiendo a una oferta de trabajo en la que se trata de obtener información sobre el misterioso elemento Ragg,<br>
            se ve envuelta en una guerra de intereses por parte de la Armada Delmo, liderada por Ludwig Hagen.<br>
            Él y su hermana Neena harán lo imposible por destruir la compañía KK Corp, y a Aika.
        `,

        ficha: [
            "Titulo: AIKa",
            "Año: 1997",
            "Formato: OVA",
            "Director: Katsuhiko Nishijima",
            "Estudio de animación: Studio Fantasia",
            "Demografía: Seinen",
            "Género: Acción, aventura, ciencia ficción, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 7/7 + Especial x1",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,77GB",
            "Audio: Español, Japonés, Italiano e Inglés",
            "Subs: Español, Italiano e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdsSHPNWsAESfw3?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AikaGD" }
        ]
    },

    "beck": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Beck: Mongolian Chop Squad [Sub Español] [26/26]",
        portada: "https://pbs.twimg.com/media/Gb0av-MWsBYwOHh?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Beck: Mongolian Chop Squad",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbtx82aXQBESrdw?format=jpg&name=large",

        sinopsis: `
            Yukio Tanaka, conocido por todos como Koyuki, es un chico de catorce años insatisfecho con el rumbo que de momento parece llevar su monótona vida.<br>
            Sin embargo, todo dará un vuelco cuando el joven salva a un perro de extraña apariencia de unos niños y conoce a su dueño,<br>
            Minami Ryûsuke. Al parecer, se trata de un guitarrista estrella de dieciséis años que acaba de regresar de Estados Unidos<br>
            y cuya banda de rock se ha disuelto. Tras escuchar algunas cintas prestadas, la música de Occidente empezará a calar hondo en Koyuki,<br>
            por lo que decide apuntarse a clases de guitarra. ¡Así es como comienza la leyenda musical de un joven aburrido con la vida y un guitarrista genial!
        `,

        ficha: [
            "Titulo: Beck: Mongolian Chop Squad",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Osamu Kobayashi",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Música, romance, comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 7,77GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gb0asVmWUAg2HHH?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BeckGD" }
        ]
    },

    "monster": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Monster [Español] [74/74]",
        portada: "https://pbs.twimg.com/media/Gbz-8M4WwAEizWM?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Monster",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbtxp1dWwAAGZvp?format=jpg&name=4096x4096",

        sinopsis: `
            El doctor Kenzo Tenma es un prometedor neurocirujano japonés que ejerce en el Eisler Memorial Hospital de Dusseldorf.<br>
            Lo tiene todo en la vida; un trabajo que le apasiona y en el que demuestra una habilidad increíble, y una novia rica y guapa.<br>
            Sin embargo, un día decide ignorar una orden de su superior y salva a un niño desconocido en lugar de la vida del alcalde de la ciudad.<br>
            Como consecuencia de esto pierde su privilegiado trabajo y a su novia. <br>
            Poco después, los médicos que lo destituyeron aparecen muertos y él se convierte en principal sospechoso.<br>
            Tenma está dispuesto a llegar hasta el fondo de éstas y otras muertes e investigar la verdad sobre el monstruo que hay detrás de todo el asunto.
        `,

        ficha: [
            "Titulo: Monster",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Masayuki Kojima",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Misterio, suspenso psicológico, terror psicológico",
            "Duración: 25 min por capítulo",
            "Capítulos: 74/74",
            "Resolución: 720x480p (DVD-RIP)",
            "Tamaño: 14,93GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/Gbz_O8_XEBEmAyg?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mega", url: "https://exe.io/MonsterMG" }
        ]
    },

    "parasyte": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Parasyte: The Maxim [Dual Audio] [24/24]",
        portada: "https://pbs.twimg.com/media/Gb0lWGiXwA0Bvmr?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Parasyte: The Maxim",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt7o-nXkBAuJQ-?format=jpg&name=large",

        sinopsis: `
            Shinichi Izumi es un adolescente normal hasta que unos organismos invaden la Tierra.<br>
            Se trata de gusanos (parásitos) que se introducen dentro de los humanos a través de sus ojos o nariz,<br>
            con el objetivo de dominar su cerebro.<br>
            Shinichi consigue que no entren en su cuerpo, pero infectarán su mano.<br>
            Aquí comienza su lucha por la supervivencia en un mundo hostil...
        `,

        ficha: [
            "Titulo: Kiseijuu: Sei no Kakuritsu",
            "Año: 2014",
            "Formato: Serie TV",
            "Director: Kenichi Shimizu",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Acción, ciencia ficción, horror",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 16,90GB",
            "Audio: Español Latino y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gb0lPgBWcBQlFVj?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas por secciones
        tipoDescarga: "secciones",
        descargas: [
            {
                titulo: "Capítulos 1-12",
                links: [ { servidor: "drive", url: "https://exe.io/Parasyte1GD" } ]
            },
            {
                titulo: "Capítulos 13-24",
                links: [ { servidor: "drive", url: "https://exe.io/Parasyte2GD" } ]
            }
        ]
    },

    "berserk": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Berserk [Tri Audio] [25/25]",
        portada: "https://pbs.twimg.com/media/Gb9N2HTW8AAEAAv?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kenpuu Denki Berserk",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt846HW8AER9r9?format=jpg&name=medium",

        sinopsis: `
            Un joven y bravo guerrero llamado Guts lucha como un mercenario en primera línea. Por azares del destino, Guts se acaba uniendo<br>
            al carismático y mortal joven llamado Griffith. Liderando al grupo de mercenarios conocidos como la Banda del Halcón,<br>
            Griffith empuña su formidable fuerza como ningún otro lo ha hecho. Conducidos por cuestiones de estatus,<br>
            los miembros de la Banda del Halcón pronto irán escalando en el camino de la gloria tras su alianza con el reino de Midland,<br>
            hasta que un desafortunado suceso provocará un revés en la Banda que pondrá al mundo de rodillas.
        `,

        ficha: [
            "Titulo: Kenpuu Denki Berserk",
            "Año: 1997",
            "Formato: Serie TV",
            "Director: Naohito Takahashi",
            "Estudio de animación: OLM Team Iguchi",
            "Demografía: Seinen",
            "Género: Acción, fantasía oscura",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 1280x720p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 5,63GB",
            "Audio: Español, Japonés e Inglés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gb9NucEWwAIhH52?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BerserkGD" }
        ]
    },

    "mushishi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mushishi [Tri Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/GcdOsAzXEAAQxrD?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mushishi",
        portadaBusqueda: "https://pbs.twimg.com/media/Gbt-KOoWEAE6E9M?format=jpg&name=900x900",

        sinopsis: `
            Como Mushishi o experto en Mushis, Ginko recorre el mundo ayudando a aquellos cuyas vidas se han visto trastornadas,<br>
            de una forma u otra, al entrar en contacto con estas criaturas extrañas.<br>
            Los Mushis habitan, en ocasiones, en los seres humanos.
        `,

        ficha: [
            "Titulo: Mushishi",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Hiroshi Nagahama",
            "Estudio de animación: Artland",
            "Demografía: Seinen",
            "Género: Aventura, fantasía, sobrenatural",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,68GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GcdOwTaXgAAhbeA?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MushishiGD" }
        ]
    },

    "flcl": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Fooly Cooly [Dual Audio] [6/6]",
        portada: "https://pbs.twimg.com/media/GcdUZ_8WkAEpvQm?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Fooly Cooly",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuBUqMWUBspHSl?format=jpg&name=medium",

        sinopsis: `
            FLCL comienza cuando Naota Nandaba, chico bastante maduro para su edad, admirador de su hermano mayor, Tasuku que ha ido a Estados Unidos<br>
            a jugar béisbol, se encuentra aburrido y atrapado en la cotidianidad de la vida y acompañando a la solitaria novia de su hermano<br>
            llamada Mamimi Samejima. Todo cambia un día en el que conoce abruptamente a una chica muy extraña que lo atropella accidentalmente<br>
            y lo golpea con su bajo eléctrico en la cabeza, lo que le provoca que le salga un enorme chichón.<br>
            A partir de ese momento, su vida tiene un giro de 180° y comienzan a suceder extrañas cosas alrededor de él,<br>
            pues la chica que se hace llamar Haruko Haruhara llega a vivir con ellos de buenas a primeras, le salen cosas extrañas de la cabeza,<br>
            como orejas de gato y gatillos de revolver que tiene que ocultar a sus amigos, es tragado por robots<br>
            y termina envuelto en una pelea entre Haruko y Medical Mecánica por conseguir a Atomsk, el rey pirata capaz de robar planetas enteros.
        `,

        ficha: [
            "Titulo: Fooly Cooly",
            "Año: 2000",
            "Formato: OVA",
            "Director: Kazuya Tsurumaki",
            "Estudio de animación: Gainax, Production I.G",
            "Demografía: Seinen",
            "Género: Ciencia ficción, mecha, parodia",
            "Duración: 25 min por ova",
            "Ovas: 6/6",
            "Resolución: 960x720p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,68GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GcdUjFIXoAA6wm1?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/FlclGD" },
            { servidor: "mega", url: "https://exe.io/FlclMG" }
        ]
    },

    "lain": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Serial Experiments Lain [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/GcdZD7xXUAA9ZUG?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Serial Experiments Lain",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuCBT-W4BAeyTW?format=jpg&name=4096x4096",

        sinopsis: `
            Lain es un anime vanguardista, influenciado por temas filosóficos como realidad, identidad y comunicación social.<br>
            La serie se centra en Lain Iwakura, una chica que vive su adolescencia en los suburbios de Japón;<br>
            y sobre su introducción al Wired, una red mundial de comunicaciones similar a Internet.
        `,

        ficha: [
            "Titulo: Serial Experiments Lain",
            "Año: 1998",
            "Formato: Serie TV",
            "Director: Ryūtarō Nakamura",
            "Estudio de animación: Triangle Staff",
            "Demografía: Seinen",
            "Género: Ciberpunk, thriller psicológico",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 720x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 3,95GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GcdZUO9WYAAT0ND?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/LainGD" }
        ]
    },

    "xxxholic": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "XxxHolic [Español Latino] [24/24]",
        portada: "https://pbs.twimg.com/media/GcdfqNTXwAAnWEI?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "XxxHolic",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuC_zxXMAA0Ks7?format=jpg&name=large",

        sinopsis: `
            Kimihiro Watanuki es un chico que podría parecerte de lo más corriente, pero que tiene una característica muy especial:<br>
            desde pequeño, tiene la habilidad de ver espíritus, y lo que es más, parece que estos sienten una especie de extraña atracción por él y<br>
            se tiran todo el día pegados al pobre muchacho. Un día, ¿por casualidad?, se topa con una tienda nada convencional, y con su dueña,<br>
            Yuuko Ichihara. La misteriosa mujer dice vender cualquier deseo a cambio de un pago con algo del mismo valor.<br>
            ¿Podrá concederle a nuestro amigo Wata la posibilidad de librarse de esos espíritus de una vez por todas?
        `,

        ficha: [
            "Titulo: XxxHolic",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Tsutomu Mizushima",
            "Estudio de animación: Production I.G",
            "Demografía: Seinen",
            "Género: Sobrenatural, comedia, drama, psicología",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1280x720p (DVD-RIP)",
            "Tamaño: 2,82GB",
            "Audio: Español Latino",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/Gcdgs3_WoAEq58j?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/XxxholicGD" }
        ]
    },

    "madonna": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Madonna [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GcdjF_7X0AA9EpN?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Madonna",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuDo9nWAAYPDo5?format=jpg&name=large",

        sinopsis: `
            Madonna es la historia de Mako Domon, una profesora recién graduada quien consigue su primer trabajo en el Instituto Ushi.<br> Ella es asignada a la clase 2-D, que resulta, ser la peor clase en la peor escuela. <br>
            Sus primeros minutos, después de que escribe su nombre, ella se da la vuelta solo para encontrar<br>
            que todos los hombres se han quitado sus pantalones y que solo le muestran sus mercancías a ella.
        `,

        ficha: [
            "Titulo: Madonna",
            "Año: 1988",
            "Formato: OVA",
            "Director: Akinori Nagaoka",
            "Estudio de animación: Toei Animation",
            "Demografía: Seinen",
            "Género: Comedia, vida escolar, deporte",
            "Duración: 50 min por ova",
            "Ovas: 2/2",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 936,9MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gcdi4TXWEAAvegH?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MadonnaGD" },
            { servidor: "mega", url: "https://exe.io/MadonnaMG" }
        ]
    },

    "golden-boy": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Golden Boy [Varios Idiomas] [6/6]",
        portada: "https://pbs.twimg.com/media/Gcd0njLW4AApQjA?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Golden Boy",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuEsEYWUA4dtEU?format=jpg&name=4096x4096",

        sinopsis: `
            Kintaro Oe es un joven estudiante de derecho de 25 años que ha dejado la universidad<br>
            porque ya ha aprendido todo lo que necesitaba de ella, y ahora recorre Japón en bicicleta,<br>
            buscando nuevos trabajos que le ofrezcan cosas nuevas para aprender.
        `,

        ficha: [
            "Titulo: Golden Boy",
            "Año: 1995",
            "Formato: OVA",
            "Director: Hiroyuki Kitakubo",
            "Estudio de animación: A.P.P.P.",
            "Demografía: Seinen",
            "Género: Aventura, ecchi, comedia",
            "Duración: 30 min por ova",
            "Ovas: 6/6",
            "Resolución: 628x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,24GB",
            "Audio: Español, Japonés, Italiano, Inglés y Francés",
            "Subs: Español, Portugués, Inglés y Francés"
        ],

        capturas: "https://pbs.twimg.com/media/Gcd0wODW8AAF4uQ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GoldenboyGD" },
            { servidor: "mega", url: "https://exe.io/GoldenboyMG" }
        ]
    },

    "emblen-take-2": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Emblen Take 2 [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/Gcd6_1ZXMAErBz1?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Emblen Take 2",
        portadaBusqueda: "https://pbs.twimg.com/media/GbvDot7XkAYuyNn?format=jpg&name=large",

        sinopsis: `
            ¿Qué pasaría si, en un intento desesperado por sobrevivir usas tu última bala para asesinar a tus enemigos y esta accidentalmente termina atravesando tú cabeza?<br>
            Akutsu Joji no esperaba que esto ocurra, sin embargo, sobrevivió para contarlo.
        `,

        ficha: [
            "Titulo: Emblen Take 2",
            "Año: 1993",
            "Formato: OVA",
            "Director: Tetsuo Imazawa",
            "Estudio de animación: Toei Animation",
            "Demografía: Seinen",
            "Género: Comedia, acción, yakuzas",
            "Duración: 50 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,36GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gcd7KpTWIAAg1CC?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/Emblentake2GD" },
            { servidor: "mega", url: "https://exe.io/Emblentake2MG" }
        ]
    },

    "abenobashi-mahou-shoutengai": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Abenobashi Mahou☆Shoutengai [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/GdhYbqzXkAAF3-j?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Abenobashi Mahou☆Shoutengai",
        portadaBusqueda: "https://pbs.twimg.com/media/GcC9S8LWkAEjZ9y?format=jpg&name=900x900",

        sinopsis: `
            Sashi Imamiya y Arumi Asahina viven en el distrito comercial Abenobashi de Osaka.<br>
            Un día de verano los dos chicos son transportados al universo paralelo Mahou Shotengai (Distrito Comercial Mágico),<br>
            donde el sentido común se encuentra lejos de ser común. Sashi y Arumi son una cómica pareja perdida en un extraño y absurdo mundo alternativo.<br>
            ¿Podrán regresar a casa?
        `,

        ficha: [
            "Titulo: Abenobashi Mahou☆Shoutengai",
            "Año: 2002",
            "Formato: Serie TV",
            "Director: Hiroyuki Yamaga",
            "Estudio de animación: Gainax, Madhouse",
            "Demografía: Seinen",
            "Género: Comedia, fantasía, aventura, isekai",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 852x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,15GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdhL73SWQAASLv7?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AbenobashiGD" }
        ]
    },

    "black-magic-m-66": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Black Magic M-66 [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/Gdh7Xa6XsAALDOA?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Black Magic M-66",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDBnewW4AAb_ew?format=jpg&name=medium",

        sinopsis: `
            Black Magic M-66 nos muestra la excitante aventura futurista de Sybel, una periodista independiente que se ve involucrada<br>
            en un peligroso fiasco militar cuando dos androides asesinos militares ultrasecretos, conocidos como unidades M-66, desaparecen.<br>
            Uno de los androides se escapa con la misión de eliminar a Ferris, la nieta de su creador, y Sybel tendrá que encontrarlo<br>
            y detenerlo antes de que sea demasiado tarde.
        `,

        ficha: [
            "Titulo: Black Magic M-66",
            "Año: 1987",
            "Formato: OVA",
            "Director: Hiroyuki Kitakubo, Masamune Shirow",
            "Estudio de animación: AIC, Animate",
            "Demografía: Seinen",
            "Género: Ciencia ficción, acción, mecha, drama",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 696x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 831,04MB",
            "Audio: Japonés e Inglés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdh7QTrWIAAkPul?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/BlackmagicGD" }
        ]
    },

    "california-crisis": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "California Crisis: Tsuigeki no Juuka [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdiOZM4WMAEnLaE?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "California Crisis: Tsuigeki no Juuka",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDB9PVWUAAreCD?format=jpg&name=4096x4096",

        sinopsis: `
            Noera se dirige al trabajo después de beber toda la noche con un amigo, cuando se encuentra con Marcia, una motorista joven en dirección a Los Ángeles.<br>
            De repente se involucran en una persecución de coches y Marcia termina por encontrar una caja de metal cerrada de uno de los vehículos.<br>
            Dentro de la caja, una esfera oscura. Muchas personas quieren la esfera a cualquier precio, obligando a Noera y Marcia huir desesperadamente,<br>
            y en su huida, tratan de averiguar qué es exactamente el extraño objeto que están llevando.
        `,

        ficha: [
            "Titulo: California Crisis: Tsuigeki no Juuka",
            "Año: 1986",
            "Formato: OVA",
            "Director: Mizuho Nishikubo",
            "Estudio de animación: Hiro Media, Studio Unicorn",
            "Demografía: Seinen",
            "Género: Ciencia ficción, acción, aventura",
            "Duración: 40 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 720x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 463MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdiOdMTXwAAn2Sr?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CaliforniacrisisGD" }
        ]
    },

    "call-me-tonight": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Call Me Tonight [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdiWqv2W4AAkcMX?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Call Me Tonight",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDCZ1ZXcAA5uym?format=jpg&name=4096x4096",

        sinopsis: `
            Natsumi es una chica normal en apariencia, aunque trabaja en una agencia de acompañantes.<br>
            Todo parecía normal, hasta que un chico de nombre Sugiura la llama para pedirle ayuda con su problema,<br>
            y es que cada vez que ve algo erótico se transforma en un monstruo.
        `,

        ficha: [
            "Titulo: Call Me Tonight",
            "Año: 1986",
            "Formato: OVA",
            "Director: Tatsuya Okamoto",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Comedia, acción, ecchi, gore",
            "Duración: 30 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 276,68MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdiWjFhWwAAQRte?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/CallmeGD" }
        ]
    },

    "digital-juice": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Digital Juice [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/GdlWPenXEAAnMVS?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Digital Juice",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDDBhqWwAAOHSQ?format=jpg&name=small",

        sinopsis: `
            Digital Juice está compuesta de 6 OVAs de Studio 4ºC dirigidos por diferentes directores.<br><br>
            
            - KEIKAKU<br>
            2'08" Dir.Hidekazu Ohara<br><br>
            
            - Chicken's insurance:<br>
            3'24'' Dir. Hiroaki Ando<br><br>
            
            - TOJIN KIT<br>
            2'09" Dir.Tatsuyuki Tanaka<br><br>
            
            - In the evening of a moonlight night<br>
            4'27" Dir.Kazuyoshi Yaginuma<br><br>
            
            - Table & fishman<br>
            5'18" Dir. Osamu Kobayashi<br><br>
            
            - The Saloon in the Air:<br>
            4'26" Dir. Koji Morimoto
        `,

        ficha: [
            "Titulo: Digital Juice",
            "Año: 2002",
            "Formato: OVA",
            "Director: Hidekazu Ohara, Hiroaki Ando, Kazuyoshi Yaginuma, Koji Morimoto, Osamu Kobayashi, Tatsuyuki Tanaka",
            "Estudio de animación: Studio 4°C",
            "Demografía: Seinen",
            "Género: Fantasía, romance, comedia, etc",
            "Duración: 3 min por ova",
            "Ovas: 6/6(6x1)",
            "Resolución: 640x328p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 219,45MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdlWKETXgAEoZr2?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/djGD" }
        ]
    },

    "gunnm": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Battle Angel Alita [Varios Idiomas] [2/2]",
        portada: "https://pbs.twimg.com/media/GdlZGcMXkAA2GXw?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Battle Angel Alita",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD5Hc4WkAA3Xsz?format=jpg&name=4096x4096",

        sinopsis: `
            Nos encontramos en un futuro lejano e indeterminado donde existen dos mundos: la ciudad flotante donde viven los mejores seres humanos<br>
            entendidos como una raza superior, y la ciudad de los desperdicios, que es la tierra, donde va a parar toda la basura de la ciudad flotante<br>
            y donde se encuentran los yonkis, renegados, androides, y el resto de humanos calificados de purria.<br>
            En el mundo de los desperdicios un doctor y mecánico de cyborgs llamado Ido encuentra una cabeza de androide con cerebro humano a la que llama Alita<br>
            (Gally) a la que consigue un cuerpo. A partir de ese momento convivirán juntos, casi como padre e hija,<br>
            pero Alita no recuerda nada de su pasado y en lo más profundo de su ser sabe que está destinada a usar su fuerza y bondad para ayudar a la gente.<br>
            Alita tiene la apariencia de una jovencita feliz e inocente, y poco a poco irá descubriendo cosas de su pasado que harán que ella intente cambiar las cosas.
        `,

        ficha: [
            "Titulo: Battle Angel Alita",
            "Año: 1993",
            "Formato: OVA",
            "Director: Hiroshi Fukutomi",
            "Estudio de animación: Animate Film, Madhouse",
            "Demografía: Seinen",
            "Género: Ciencia ficción, acción, mecha, drama",
            "Duración: 30 min por ova",
            "Ovas: 2/2",
            "Resolución: 700x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,14GB",
            "Audio: Español, Español Latino, Japonés, Inglés, Catalán, Ruso e Italiano",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdlZCmxXMAAvUs_?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GunnmGD" }
        ]
    },

    "gantz": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Gantz [Español] [26/26]",
        portada: "https://pbs.twimg.com/media/GdlYkz9XIAAXAmZ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gantz",
        portadaBusqueda: "https://pbs.twimg.com/media/GcDDN2PWUAAslUH?format=jpg&name=4096x4096",

        sinopsis: `
            Kei Kurono es un estudiante de instituto bastante normal, un poco obsesionado por el sexo femenino, egoísta, preocupado sólo por sí mismo.<br>
            Considera a la gente poco interesante, aburrida y la desprecia desde su pequeño mundo.<br>
            Pero un día, en el metro se encuentra a un viejo amigo de la infancia, Masaru Kato, que no le reconoce en un principio.<br>
            Cuando un mendigo cae en la vía del metro y Masaru salta para salvarle ve a Kei y le pide ayuda.<br>
            Algo mueve a Kei a saltar a la vía, pese a que va contra su forma de pensar.<br>
            Entre los dos salvan al mendigo, pero son atropellados por un expreso que no para en esa estación.<br>
            Su último pensamiento antes de morir es de resignación.<br>
            ¿O quizás no hayan muerto?
        `,

        ficha: [
            "Titulo: Gantz",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Ichiro Itano",
            "Estudio de animación: Gonzo",
            "Demografía: Seinen",
            "Género: Acción, ciencia ficción, ecchi, gore",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 720x384p (DVD-RIP)",
            "Tamaño: 1,37GB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GdlYqyQXYAAXMKb?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GantzGD" }
        ]
    },

    "hanappe-bazooka": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hanappe Bazooka [Tri Audio]",
        portada: "https://pbs.twimg.com/media/Gdldu0UXUAADu11?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hanappe Bazooka",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD5hIHXEAEam-q?format=jpg&name=4096x4096",

        sinopsis: `
            Hanappe, un joven algo descarriado, se ve sorprendido una noche por dos demonios, un macho y una hembra,<br>
            que salen de su televisor y convierten el dedo índice de su mano derecha en el dedo más poderoso del mundo,<br>
            capaz tanto de matar como de volver locas de deseo a las mujeres. Sin embargo, Hanappe no sabe muy bien cómo controlar su dedo,<br>
            lo que da pie a situaciones de enredo desternillantes.
        `,

        ficha: [
            "Titulo: Hanappe Bazooka",
            "Año: 1992",
            "Formato: OVA",
            "Director: Takamasa Ikegami",
            "Estudio de animación: Studio Signal",
            "Demografía: Seinen",
            "Género: Acción, comedia, ecchi",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 696x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,05GB",
            "Audio: Español, Españolx2, Japonés e Italiano",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gdld5xpXsAAVWIs?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/HanabaGD" }
        ]
    },

    "hataraki-man": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hataraki Man [Sub Español] [11/11]",
        portada: "https://pbs.twimg.com/media/GdmWWaBXIAABDZY?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hataraki Man",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD7RB1WYAAo44W?format=jpg&name=large",

        sinopsis: `
            Matsukata Hiroko es una auténtica trabajadora. Su trabajo como redactora en un semanario la estresa,<br>
            no aguanta a algunos de sus compañeros y por si fuera poco apenas tiene tiempo para su novio, igual de ocupado en su propio trabajo.<br>
            Lleva una vida apresurada y sin descanso, apenas duerme y suele estar de mal humor. Pero pese a ello da todo de sí,<br>
            se pone el turbo y se convierte en... ¡Hataraki-man!
        `,

        ficha: [
            "Titulo: Hataraki Man",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Katsumi Ono",
            "Estudio de animación: Gallop",
            "Demografía: Seinen",
            "Género: Drama, comedia, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 11/11",
            "Resolución: 1024x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,88GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmWQ8IXsAASc_h?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/HatarakiGD" }
        ]
    },

    "houma-hunter-lime": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Houma Hunter Lime [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GdmiWYhWcAAINz1?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Houma Hunter Lime",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD7pZ8W4AAw-1U?format=jpg&name=large",

        sinopsis: `
            Una vez durante el mes, una puerta detrás de la luna llena, se abre. Esta puerta comunica el mundo humano del mundo mágico.<br>
            Un día cualquiera, Bass y Lime, enviados por el rey mago, están en la búsqueda de un demonio que había robado seis gemas de poder del mundo mágico.<br>
            El demonio se escapa al mundo humano por la puerta abierta, y los dos lo siguen. En la batalla, las gemas caen al vacío, al mundo humano;<br>
            en su búsqueda, se inician las aventuras de este particular dúo.
        `,

        ficha: [
            "Titulo: Houma Hunter Lime",
            "Año: 1996",
            "Formato: OVA",
            "Director: Tetsuro Amino",
            "Estudio de animación: Ashi Productions",
            "Demografía: Seinen",
            "Género: Comedia, aventura, fantasía",
            "Duración: 30 min por ova",
            "Ovas: 3/3",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 713MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdmifRAXIAA859v?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mega", url: "https://exe.io/HoumahlGD" }
        ]
    },

    "kirara": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kirara [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/Gdm7otBWoAAJU1X?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kirara",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD-N-QWYAAbSi6?format=jpg&name=large",

        sinopsis: `
            Cuando la protagonista de 24 años Kirara se dirige a su boda, muere en un lamentable accidente automovilistico.<br>
            Sin embargo, es tal su amor por su prometido Konpei, que regresa en forma de fantasma, pero ocho años menor.<br>
            A partir de ese momento, se desatará una serie de situaciones curiosas debido a la joven fantasma influida por la sensual alma madura.
        `,

        ficha: [
            "Titulo: Kirara",
            "Año: 2000",
            "Formato: OVA",
            "Director: Kiyoshi Murayama",
            "Estudio de animación: Ashi Productions, Toho",
            "Demografía: Seinen",
            "Género: Romance, comedia, ecchi",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 704x528p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 546,41MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gdm8B57XoAIqnkE?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/KiraraGD" },
            { servidor: "mega", url: "https://exe.io/KiraraMG" }
        ]
    },

    "honoo-no-labyrinth": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Honoo no Labyrinth [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GdnACZYXsAAw-wo?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Honoo no Labyrinth",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD-fA1XcAAuqy0?format=jpg&name=medium",

        sinopsis: `
            Él es Galan, un joven que hará cualquier cosa con tal de ser un auténtico samurái. Pero ¿será una simple quimera o de verdad podrá lograrlo?<br>
            Cuando su novia le regala una espada antigua, comienzan a suceder hechos extraños e, incluso, caen personas del cielo para atacarle.<br>
            Ahora Galan debe superar su ineptitud y reunir a un puñado de mujeres hermosas en un disparatado juego a lo largo de un reino olvidado en el tiempo.
        `,

        ficha: [
            "Titulo: Honoo no Labyrinth",
            "Año: 2000",
            "Formato: OVA",
            "Director: Katsuhiko Nishijima",
            "Estudio de animación: Studio Fantasia",
            "Demografía: Seinen",
            "Género: Comedia, ecchi",
            "Duración: 40 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 603,33MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/Gdm_6raW4AAkVZO?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/honooGD" }
        ]
    },

    "mask-of-zeguy": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Unkai no Meikyuu Zeguy [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GdnDfwQXcAA1DU1?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Unkai no Meikyuu Zeguy",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD-24GWEAAPVjR?format=jpg&name=900x900",

        sinopsis: `
            Miki pierde su pequeña campana y su amiga de la escuela lo recoge. Cuando van de regreso a casa en autobús,<br>
            inexplicablemente este comienza a retroceder y entra en un túnel largo y oscuro, transportando a las dos chicas a otro mundo.<br>
            Al despertar, Miki ve a unos guerreros monstruosos que secuestran a su amiga (porque tenía la ampana).<br>
            Miki intenta seguir los extraños monstruos para salvar a su amiga. Atrapada en un mundo de monstruos y personajes que traman la caída de la Tierra,<br>
            el único poder que puede salvarla a ella (y al mundo) es el de la máscara misteriosa de Zeguy.<br>
            Miki debe embarcarse en una aventura peligrosa por esa reliquia y enfrentarse a los villanos.
        `,

        ficha: [
            "Titulo: Unkai no Meikyuu Zeguy",
            "Año: 1993",
            "Formato: OVA",
            "Director: Akinobu Takahashi",
            "Estudio de animación: KSS",
            "Demografía: Seinen",
            "Género: Acción, aventura, fantasía",
            "Duración: 40 min por ova",
            "Ovas: 2/2",
            "Resolución: 720x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 966MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdnDl1qWYAAIORM?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ZeguyGD" }
        ]
    },

    "mouse": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mouse [Sub Español e Inglés] [12/12]",
        portada: "https://pbs.twimg.com/media/GdqEl0dWwAA7SCg?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mouse",
        portadaBusqueda: "https://pbs.twimg.com/media/GcD_qf5XQAAtB06?format=jpg&name=medium",

        sinopsis: `
            El maestro Sorata Muon continúa con la tradición centenaria de su familia de ser el maestro ladrón Ratón<br>
            que puede robar cualquier cosa después de alertar adecuadamente a las autoridades de sus intenciones para que puedan estar allí<br>
            y no lograr detenerlo. Él es asistido por 3 asistentes femeninas núbiles que también usan la cubierta de enseñanza y que,<br>
            en el típico Satoru Akahori, prefieren atuendos ajustados/diminutos/bondage sobre sus amplias curvas,<br>
            ya que constantemente persiguen a Sorata mucho más de lo que él las persigue a ellas, aunque las chicas se ponen alguna atención de su amo.<br>
            Mouse no solo es perseguido por las chicas y las autoridades locales encargadas de hacer cumplir la ley,<br>
            también hay una sociedad secreta de protección del arte que emplea los servicios de un antiguo aliado de Sorata después de su bonito pellejo.
        `,

        ficha: [
            "Titulo: Mouse",
            "Año: 2003",
            "Formato: Serie TV",
            "Director: Yorifusa Yamaguchi",
            "Estudio de animación: Studio Deen",
            "Demografía: Seinen",
            "Género: Acción, comedia, ecchi",
            "Duración: 15 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,49GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdqEh0vWwAAd8c7?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/MouseGD" }
        ]
    },

    "nekojiru-sou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Nekojiru-sou [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/GdqQyy0XMAAcBzL?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Nekojiru-sou",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEAGioWoAAJ4Mo?format=jpg&name=4096x4096",

        sinopsis: `
            Cuando la Muerte se llevó la mitad del alma de la pequeña gatita Nayaako, ella y su hermano Nyatta embarcaron en un extraño viaje para hacerla volver.<br>
            En el surrealista escenario del Otro Mundo, se encontrarán con personajes fantásticos y extraordinarios que dificultarán sus aventuras.<br>
            Desde un alucinante viaje por el mar hasta un excéntrico carnaval, los dos gatitos viajarán muy lejos de su hogar<br>
            para descubrir cómo de extraño y miraculoso el mundo puede llegar a ser.
        `,

        ficha: [
            "Titulo: Nekojiru-sou",
            "Año: 2001",
            "Formato: OVA",
            "Director: Tatsuo Satō",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Aventura, drama, fantasía",
            "Duración: 40 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 507,83MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdqQtj7XwAAwQ59?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/NekojiruGD" },
            { servidor: "mega", url: "https://exe.io/NekojiruMG" }
        ]
    },

    "ojousama-sousamou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ojousama Sousamou [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/GdrEAjoXwAA-AJA?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ojousama Sousamou",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEFGolXsAADwox?format=jpg&name=medium",

        sinopsis: `
            Ojousama Sousamou comienza con la presentación de las 5 protagonistas: Miyuki, Reika, Youko, Nina y Kimiko.<br>
            Parece ser que estas 5 chicas son increíblemente ricas y que les ha llegado una cinta con amenazas de procedencia desconocida;<br>
            para protegerlas, un policía es destinado a la escuela en la que las niñas se han inscrito.<br>
            Pero a Kimiko no le gusta la idea de ir escoltada a clase y convence al resto de las chicas para engañar al policía y escapar.<br>
            No obstante, nada más librarse del guardia, son asaltadas por tres terroristas armados.<br>
            Lo que sigue es su ridícula huída con nuestras heroínas intentando evitar a sus atacantes.
        `,

        ficha: [
            "Titulo: Ojousama Sousamou",
            "Año: 1996",
            "Formato: OVA",
            "Director: Akiyuki Shinbo",
            "Estudio de animación: Daume",
            "Demografía: Seinen",
            "Género: Acción, comedia, ecchi",
            "Duración: 30 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 663,79MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrEEiqW8AECYb_?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/OjousamaGD" },
            { servidor: "mega", url: "https://exe.io/OjousamaMG" }
        ]
    },

    "okusama-wa-joshikousei": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Okusama wa Joshikousei [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/GdrFrpqXwAA2pmR?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Okusama wa Joshikousei",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEFpi0XkAAkrPf?format=jpg&name=900x900",

        sinopsis: `
            Asami Onohara es una preciosa estudiante de 17 años que guarda un secreto que no le ha contado a nadie: en realidad ella ya está casada.<br>
            Su marido, Kyosuke Ichimaru, es su profesor de física.<br>
            Ahora además de sus obligaciones como estudiante, tiene que cuidar de su casa y mantener en secreto su matrimonio en la escuela<br>
            ¿Podrá Asami con todo esto? ¿Tendrá éxito en que su danna-sama se "interese" en ella?
        `,

        ficha: [
            "Titulo: Okusama wa Joshikousei",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Jun Shishido",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Romance, comedia, ecchi",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 2,22GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrFlZ-WMAUCfgy?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/OkusamaGD" }
        ]
    },

    "onkyo-seimeitai-noiseman": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Onkyo Seimeitai Noiseman [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdrJYbpWoAAKq8-?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Onkyo Seimeitai Noiseman",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEGIdjXEAAmC3m?format=jpg&name=medium",

        sinopsis: `
            Noiseman es una bestia infantiloide y cruel que solo piensa en jugar y en comer sonidos.<br>
            Odia a quienes le desafían y le lava el cerebro a los humanos para que sirvan a sus caprichos.
        `,

        ficha: [
            "Titulo: Onkyo Seimeitai Noiseman",
            "Año: 1997",
            "Formato: OVA",
            "Director: Koji Morimoto",
            "Estudio de animación: Studio 4°C",
            "Demografía: Seinen",
            "Género: Acción, ciencia ficción, fantasía",
            "Duración: 15 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 1920x1080p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 1,02GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrJRg6WYAA6Ktk?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/OnkyoGD" }
        ]
    },

    "akagi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Touhai Densetsu Akagi: Yami ni Maiorita Tensai [Sub Español e Inglés] [26/26]",
        portada: "https://pbs.twimg.com/media/GdrNoYgXUAAaAg1?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Touhai Densetsu Akagi: Yami ni Maiorita Tensai",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEGkWdWUAAuB3D?format=jpg&name=small",

        sinopsis: `
            Una noche de tormenta, Nangou está jugando un juego de Mahjong con la yakuza local. Pronto, él se encuentra en una racha perdedora.<br>
            Si Nangou pierde, tendrá que pagar con su vida. De pronto, un joven, Akagi Shigeru, en barcazas, empapado por la lluvia.<br>
            Después de ver un par de juegos, ofrece para sustituir la lucha Nangou. Ese es el momento en que la leyenda nace.
        `,

        ficha: [
            "Titulo: Touhai Densetsu Akagi: Yami ni Maiorita Tensai",
            "Año: 2005",
            "Formato: Serie TV",
            "Director: Yūzō Satō",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Mahjong, suspenso, psicológico",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 720x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,33GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrNlr7W4AADDw9?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/AkagiGD" }
        ]
    },

    "rec": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Rec [Sub Español e Inglés] [9/9 + Especial]",
        portada: "https://pbs.twimg.com/media/GdrPtnVWoAEJGLO?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Rec",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEG5RUW4AAsBdJ?format=jpg&name=4096x4096",

        sinopsis: `
            La historia narra un intrincado romance entre Aka Onda, una actriz de doblaje principiante, y Matsumaru Fumihiko,<br>
            un hombre común y corriente que trabaja como publicista en una empresa de comida.<br>
            Ambos se conocen por casualidad en un cine, y, después de un incidente desagradable para Aka Onda, deciden vivir juntos.<br>
            A partir de ese momento, sus vidas cambian totalmente, ya que ninguno de los dos había tenido éxito en su vida profesional antes<br>
            y es a partir de aquí cuando empiezan a ver la vida de otro modo.<br>
            Pero, eso sí, nadie puede descubrir que ambos viven juntos bajo el mismo techo.
        `,

        ficha: [
            "Titulo: Rec",
            "Año: 2006",
            "Formato: Serie TV",
            "Director: Ryūtarō Nakamura",
            "Estudio de animación: Shaft",
            "Demografía: Seinen",
            "Género: Comedia romántica",
            "Duración: 15 min por capítulo",
            "Capítulos: 9/9+ Especial x1?",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,96GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdrPy8iXoAISqYw?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/RecGD" }
        ]
    },

    "riding-bean": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Riding Bean [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdrRNRdXwAA_muR?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Riding Bean",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEHS9PWMAADPNF?format=jpg&name=medium",

        sinopsis: `
            En Chicago, el experto mensajero Bean Bandit controla la carretera, y trabaja para los dos lados de la ley.<br>
            Si un cargamento tiene que estar allí AHORA, Bean es tu hombre, por un precio, claro.<br>
            ¿Quieres asegurarte que el botín de tu último atraco pasa desapercibido? No hay problema, pero te va a costar dinero.<br>
            EL último cargamento de Bean es una niña de 10 años que vale 50 de los grandes si llega sana y salva a casa.<br>
            Lo que él no sabe, es que la niña ha sido raptada y está a punto de ser atacado por la fuerza. Mientras tanto,<br>
            los auténticos secuestradores están cobrando los 2 millones de dólares de la recompensa por atraparlo.<br>
            ¿Descubrirá Bean el ardid a tiempo y conseguir el dinero para él? ¿Conseguirá evitar la persecución incansable del Inspector Percy?<br>
            Independientemente del resultado, el Departamento de Policía de Chicago va a tener una gran factura del taller de reparación de automóviles...
        `,

        ficha: [
            "Titulo: Riding Bean",
            "Año: 1989",
            "Formato: OVA",
            "Director: Yasuo Hasegawa",
            "Estudio de animación: AIC, Artmic",
            "Demografía: Seinen",
            "Género: Comedia, acción",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 699,76MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrRHpUWkAAZVVD?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/RidingbeanGD" }
        ]
    },

    "shinpi-no-sekai-el-hazard": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shinpi no Sekai El-Hazard [Dual Audio] [7/7]",
        portada: "https://pbs.twimg.com/media/GdrdumjWoAAvbff?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shinpi no Sekai El-Hazard",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEHz4mXsAABbDe?format=jpg&name=4096x4096",

        sinopsis: `
            La historia relata la historia de un estudiante de secundaria llamado Makoto.<br>
            Un día, en su escuela, tratando de escapar del presidente del consejo estudiantil ve que todo se congela y una voz lo llama.<br>
            Sigue a esta voz que lo lleva a las ruinas que se hallaron el sótano de su escuela<br>
            y se encuentra con una joven mujer que cambiara la vida para siempre y darán comienzo a sus aventuras en el mundo de El Hazard.
        `,

        ficha: [
            "Titulo: Shinpi no Sekai El-Hazard",
            "Año: 1995",
            "Formato: OVA",
            "Director: Hiroki Hayashi",
            "Estudio de animación: AIC, Pioneer LDC",
            "Demografía: Seinen",
            "Género: Aventura, comedia, romance, fantasía",
            "Duración: 50 min por ova",
            "Ovas: 7/7",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,26GB",
            "Audio: Japonés y Español",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrdqjBWwAARFMB?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/elhazardGD" }
        ]
    },

    "koukou-tekken-den-tough": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Koukou Tekken-den Tough [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GdrfM6AWsAA8O1-?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Koukou Tekken-den Tough",
        portadaBusqueda: "https://pbs.twimg.com/media/GcEJzpNWYAAc8PB?format=jpg&name=medium",

        sinopsis: `
            Hace algunos años atras en una pelea clandestina entre un Profesional de la Lucha Libre y el sucesor del Estilo Nadashinkage<br>
            (una forma secreta asesina) por saber cual arte marcial era la más fuerte del mundo, el Estilo Nadashinkage logró salir victorioso de ese encuentro.<br>
            Sin embargo, en el presente, el hombre que defendió la Lucha Profesional a regresado con la intención de destruir el Estilo Nadashinkage<br>
            a cualquier costo; ahora será el turno de Keybo, el sucesor del Estilo Nadashinkage y es su deber defenderlo.
        `,

        ficha: [
            "Titulo: Koukou Tekken-den Tough",
            "Año: 2002",
            "Formato: OVA",
            "Director: Yukio Nishimoto",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Acción, gore, peleas",
            "Duración: 50 min por ova",
            "Ovas: 3/3",
            "Resolución: 704x400p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 818,58MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrfP83XgAAstB4?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/shootfighterGD" }
        ]
    },

    "mudazumo-naki-kaikaku-the-legend-of-koizumi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mudazumo Naki Kaikaku: The Legend of Koizumi [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GdrrgPLX0AAEbNe?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mudazumo Naki Kaikaku: The Legend of Koizumi",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNu6EAWcAAEsMd?format=jpg&name=medium",

        sinopsis: `
            Cuando todo lo demás falla, la diplomacia de los países se resuelve mediante una partida de Mahjong.<br>
            El Primer Ministro de Japón, Junichiro Koizumi se enfrentará a los líderes más poderosos del mundo para demostrarles que la gloriosa nación nipona<br>
            no es ninguna islita desdeñable. En su misión lo acompañarán el ministro de Relaciones Exteriores Taro Aso y Taizo Sugimura, un miembro de la Dieta.
        `,

        ficha: [
            "Titulo: Mudazumo Naki Kaikaku: The Legend of Koizumi",
            "Año: 2010",
            "Formato: OVA",
            "Director: Tsutomu Mizushima",
            "Estudio de animación: TYO Animations",
            "Demografía: Seinen",
            "Género: Comedia, mahjong, política",
            "Duración: 30 min",
            "Ovas: 3/3(3x1)",
            "Resolución: 848x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 345,33MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrrjngXkAAnzoj?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/LegendkoizumiGD" }
        ]
    },

    "the-samurai": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "The Samurai [Dual Audio]",
        portada: "https://pbs.twimg.com/media/GdrtHwDWIAA2sz_?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "The Samurai",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNvaMjWIAAuJdO?format=jpg&name=small",

        sinopsis: `
            En el pasado, un poderoso líder ninja fue derrotado por un valiente samurái.<br><br>
            
            Años más tarde, un descendiente de ese samurái va a clase como un chico normal y corriente,<br>
            pero un día su vida se vuelve del revés cuando dos chicas descendientes del ninja<br>
            bastante atractivas van buscando venganza por la derrota de su antepasado.<br><br>
            
            El joven samurái es un maestro en todas las artes de lucha, pero es un completo inútil con el sexo contrario, y esas chicas lo saben.
        `,

        ficha: [
            "Titulo: The Samurai",
            "Año: 1987",
            "Formato: OVA",
            "Director: Kazuko Kodama y Takayuki Goto",
            "Estudio de animación: Ginga Teikoku",
            "Demografía: Seinen",
            "Género: Comedia, drama, ecchi, vida escolar",
            "Duración: 50 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 674x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,50GB",
            "Audio: Japonés e Inglés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdrtDebWIAAMCCK?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/ThesamuraiGD" }
        ]
    },

    "trava-fist-planet": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Trava: Fist Planet [Sub Español] [4/4]",
        portada: "https://pbs.twimg.com/media/GdsMhBmXwAAPDbI?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Trava: Fist Planet",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNv_uBW8AAnOwx?format=jpg&name=4096x4096",

        sinopsis: `
            En un futuro muy, muy lejano, dos alienígenas son enviados al planeta Fable para marcar el Área 78.<br>
            La recompensa por cumplir con su contrato es muy rentable, así que ¿por qué iban a tener un mal presentimiento por un trabajo tan fácil?<br><br>
            
            Como si eso no fuera suficiente, recogen a una extraña chica llamada Mikuru, a quien encuentran cerca del planeta y sin ningún recuerdo.<br>
            Los tres pronto descubrirán las sorpresas que les aguardan en el planeta.
        `,

        ficha: [
            "Titulo: Trava: Fist Planet",
            "Año: 2002",
            "Formato: OVA",
            "Director: Takeshi Koike",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Acción, mecha, ciencia ficción",
            "Duración: 50 min",
            "Ovas: 4/4(4x1)",
            "Resolución: 720x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 615,87MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdsMdOZXwAAv4Bq?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/TravaGD" }
        ]
    },

    "kyoufu-no-bio-ningen-saishuu-kyoushi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kyoufu no Bio Ningen Saishuu Kyoushi [Sub Español]",
        portada: "https://pbs.twimg.com/media/GdsNmHtWEAAQF0k?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kyoufu no Bio Ningen Saishuu Kyoushi",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNwRYdXgAA7R9L?format=jpg&name=medium",

        sinopsis: `
            En una escuela deteriorada, el "Maestro Definitivo" Ganpachi es enviado para volver a encarrilar las cosas<br>
            y preparar a los estudiantes delincuentes para el mundo real. Pero los estudiantes no quieren que Ganpachi arruine la pandilla que formaron,<br>
            por lo que su jefa, Hinako, contraataca a Ganpachi ayudada por su poder secreto... su ropa interior de gatito de la suerte.<br>
            Las cosas se ponen más interesantes cuando descubrimos que Ganpachi es el resultado de experimentos genéticos.
        `,

        ficha: [
            "Titulo: Kyoufu no Bio Ningen Saishuu Kyoushi",
            "Año: 1988",
            "Formato: OVA",
            "Director: Toyoo Ashida",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Acción, aventura, comedia, sobrenatural",
            "Duración: 60 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (LD-RIP) (SOFT-SUBS)",
            "Tamaño: 454MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdsNqFwXIAA1-dJ?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/UltimateacherGD" }
        ]
    },

    "usagi-chan-de-cue!!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Usagi-chan de Cue!! [Dual Audio] [3/3]",
        portada: "https://pbs.twimg.com/media/GdsPFGqXUAAlyFQ?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Usagi-chan de Cue!!",
        portadaBusqueda: "https://pbs.twimg.com/media/GcNwgKGXYAAoQHe?format=jpg&name=medium",

        sinopsis: `
            Haru Matogi es un chico que se preocupa por los animales, especialmente por los conejos que hay en el tejado de su instituto.<br>
            Un día, su compañera de clases Mikami Inaba, sostiene una pelea contra un individuo muy fuerte en el tejado y se cae del edificio por proteger a una coneja.<br> ¡Pero en vez de matarse, se combina con la coneja! La nueva apariencia de Mimika es rubia,<br>
            es su combinación de Inaba y la coneja, quien es realmente feliz estando con Haru.<br>
            Pero su amiga de la infancia Miku, quien esta enamorada en secreto de Haru, hará lo posible para no perder al amor de su vida.
        `,

        ficha: [
            "Titulo: Usagi-chan de Cue!!",
            "Año: 2001",
            "Formato: OVA",
            "Director: Tooru Yoshida",
            "Estudio de animación: Chaos Project",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar, acción",
            "Duración: 30 min por ova",
            "Ovas: 3/3",
            "Resolución: 720x540p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,60GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GdsPAWxWEAAGZP0?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/UsagichanGD" }
        ]
    },

    "one-outs": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "One Outs [Sub Español] [25/25]",
        portada: "https://pbs.twimg.com/media/HULVeaQWYAAheFl?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "One Outs",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv5-AloXcAABNm0?format=png&name=large",

        sinopsis: `
            La historia se basa en un pitcher llamado Tokuchi Toa capaz de lanzar rectas a tan solo 134 km/h (8 3 m/h),<br>
            a pesar de no contar con un amplio repertorio de lanzamientos ni contar con una buena velocidad es el rey indiscutible de una forma de béisbol llamda "One Out".<br>
            La historia empieza cuando Hiromichi Kojima; el bateador estrella del ficticio equipo de los Lycaons de la Liga Japonésa del Pacífico,<br>
            viaja a la isla de Okinawa para entrenarse y superar una mala racha y aquí es donde conoce a Tokuchi.<br>
            Debido a la insistencia de Kojima, Tokuchi firma con los Lycaons pero con un contrato inusual: gana 5.000.000 yen por cada bateador que elimine,<br>
            pero pierde 50.000.000 de yen por cada punto que pierda, significando esto que no puede dar bases por bola, ni permitir hits ni errores.<br>
            Llegarán o no los Lycaons a ganar la liga...
        `,

        ficha: [
            "Titulo: One Outs",
            "Año: 2008",
            "Formato: Serie TV",
            "Director: Yuzo Sato",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Deporte, suspenso, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 1280x720p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 7,91GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwPO8eCW4AAWLx-?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/one-outs-TBX" }
        ]
    },

    "tenjou-tenge": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tenjou Tenge [Dual Audio] [24/24]",
        portada: "https://pbs.twimg.com/media/GwUUP5yWgAE1OOD?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tenjou Tenge",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv5-iSwXcAEST4x?format=png&name=large",

        sinopsis: `
            Sōichiro Nagi y Bob Makihara son dos estudiantes que han tomado el control de 99 colegios a través de sus puños,<br>
            escogiendo la academia Tōdō como la número 100, pero se encuentran con que en este lugar hay personas mucho más fuertes que ellos.<br>
            Esto se debe a que Tōdō fue fundada con el propósito de convertirse en un lugar donde mantener vivas las artes marciales de antaño.<br>
            Ellos se encuentran con Maya Natsume, quien es la capitana del último club que se interpone ante el control total del Consejo Disciplinario, el Club Jūken.<br>
            Cada año los diferentes grupos pelean por el control de la escuela, aunque antes de empezar, ya el Consejo Disciplinario ha empezado a destruir a sus opositores.
        `,

        ficha: [
            "Titulo: Tenjou Tenge",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Toshifumi Kawase",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Acción, ecchi, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1440x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 14,10GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwUUgeTXQAI7Vl6?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/tenjou-tenge-TBX" }
        ]
    },

    "hyper-police": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hyper Police [Dual Audio] [25/25]",
        portada: "https://pbs.twimg.com/media/GwUnnrhXQAAoC9E?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hyper Police",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6Bj5LX0AAhYXz?format=png&name=large",

        sinopsis: `
            Natsuki Sasahara, una excelente cazarrecompensas, hija de un humano y una demonio-gato del futuro, protege las leyes de los humanos y de los monstruos.<br>
            Después de un trágico accidente, Natsuhime es reclutada por el Cuerpo de Policía junto con Sakura, una zorra de nueve colas con grandes deseos de conseguir nuevos poderes.<br>
            Ubicada en el futuro con una buena combinación entre ciencia ficción, novela policíaca, monstruos y una cómica fantasía.
        `,

        ficha: [
            "Titulo: Hyper Police",
            "Año: 1997",
            "Formato: Serie TV",
            "Director: Takahiro Ōmori",
            "Estudio de animación: Pierrot",
            "Demografía: Seinen",
            "Género: Acción, comedia, post-apocalíptico",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 5,75GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwUlkxlXwAADc_z?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/hyper-police-TBX" }
        ]
    },

    "ryuusei-sentai-musumet": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ryuusei Sentai Musumet [Dual Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/GwPyS18XkAA4FMH?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ryuusei Sentai Musumet",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6CdjRXwAAfTEb?format=png&name=medium",

        sinopsis: `
            Un día, siete estrellas fugaces cayeron en Japón, las cuales eran de 7 colores y con poderes terribles.<br>
            Los que tocaron las estrellas fueron convertidos en monstruos.<br>
            Fue entonces cuando dos científicos, consiguieron 3 estrellas secretamente y las estudiaron,<br>
            descubrieron que podían controlar sus poderes por medio de un casco especial que ellos diseñaron.<br>
            El nuevo casco, llamado "Musumet", le da al que lo posee superfuerza, amplifica la agilidad y el poder ilimitadamente.
        `,

        ficha: [
            "Titulo: Ryuusei Sentai Musumet",
            "Año: 2004",
            "Formato: Serie TV",
            "Director: Shigeru Kimiya",
            "Estudio de animación: TNK",
            "Demografía: Seinen",
            "Género: Aventura, comedia, ecchi",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1024x768p (DVD-RIP)",
            "Tamaño: 4,73GB",
            "Audio: Español Latino y Japonés",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwPwenGWQAAUHAR?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/ryuusei-sentai-musumet-TBX" }
        ]
    },

    "buttobi!!-cpu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Buttobi!! CPU [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/GwPTUuUXMAAZItm?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Buttobi!! CPU",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6EpyxXQAA-iWt?format=png&name=large",

        sinopsis: `
            Akira es un chico normal... bueno, normal si no tenemos en cuenta el hecho de que a veces se olvide que hay un mundo fuera del ciberespacio<br>
            y que no sea consciente de las diferencias entre chicos y chicas.<br>
            Su vida da un dramático giro el día en que atreve a salir al mundo real a comprarse un nuevo ordenador<br>
            y ... acaba con algo mucho mejor de lo que podía imaginar Cuando abre la caja descubre que su ordenador es mucho más potente de lo que podía imaginar, en muchos sentidos.<br>  Se trata de una máquina biomecánica llamada Mimi A partir de ahí, la vida de Akira se vuelve mucho más complicada.<br>
            Por suerte, tiene algo anhelado por cualquiera: una compañera leal y una colega que hará literalmente cualquier cosa por él.<br>
            No obstante, Akira descubrirá que la única forma de mantener funcionando a Mimi es algo que nunca hubiera imaginado, puesto que su principal fuente de energía es la actividad sexual.
        `,

        ficha: [
            "Titulo: Buttobi!! CPU",
            "Año: 1997",
            "Formato: OVA",
            "Director: Masamitsu Hidaka",
            "Estudio de animación: OLM",
            "Demografía: Seinen",
            "Género: Comedia, ecchi",
            "Duración: 30 min por ova",
            "Ovas: 3/3",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 643,61MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwPRtDRW8AUYVyB?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/buttobi-cpu-TBX" }
        ]
    },

    "bokura-wa-minna-kawai-sou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bokura wa Minna Kawai-sou [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/GwLUVM8XAAAjpxA?format=png&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bokura wa Minna Kawai-sou",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6FALEWkAAaVdD?format=png&name=4096x4096",

        sinopsis: `
            Usa, un estudiante de secundaria que aspira a comenzar un estilo de vida de soltero, se muda a un apartamento nuevo,<br>
            solo para descubrir que no sólo comparte una habitacion con un compañero de cuarto pervertido que tiene una obsesion para las niñas menores de edad,<br>
            sino tambien que otra chica, Ritsu, un amor a primera vista, que vive en el mismo edificio.
        `,

        ficha: [
            "Titulo: Bokura wa Minna Kawai-sou",
            "Año: 2014",
            "Formato: Serie TV",
            "Director: Shigeyuki Miya",
            "Estudio de animación: Brain's Base",
            "Demografía: Seinen",
            "Género: Vida escolar, comedia, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 8,14GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwLUHpHXIAAW9BX?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/bokura-wa-minna-TBX" }
        ]
    },

    "kyoukasho-ni-nai!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kyoukasho ni Nai! [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/GwO3rGeWoAEcC6D?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kyoukasho ni Nai!",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6MSM6XAAEnANk?format=png&name=large",

        sinopsis: `
            Oraku es un hombre afortunado... Tiene un cómodo trabajo como profesor de un instituto cercano.<br>
            Tiene a Satsuki, una compañera de trabajo con la cual espera casarse algun día.<br>
            Tiene a Aya, una bella estudiante que se ha enamorado de él.<br>
            Tiene al padre de Aya, un millonario que desea que su hijita sea feliz y la ha mandado a vivir con Oraku.<br>
            Oraku es un hombre muy afortunado...<br>
            Por supuesto a Aya no hay nada que le guste más que provocar a Oraku paseándose por su apartamento medio desnuda.<br>
            Desgraciadamente el padre de Aya ha conseguido el dinero que tiene al convertirse en un capo del crimen, y matará a Oraku lentamente si Aya no permanece totalmente pura.<br>
            Ahora bien, Oraku no sólo tiene que reprimirse si no que además tiene que proteger a Aya de las hordas de hombres y mujeres que quieren poner las manos en su cuerpo.<br>
            Y, claro está, si Satsuki o cualquiera del resto de profesores descubren que está viviendo con una de sus estudiantes,<br>
            será despedido para siempre de su empleo como profesor. Realmente Oraku es un hombre afortunado...
        `,

        ficha: [
            "Titulo: Kyoukasho ni Nai!",
            "Año: 1998",
            "Formato: OVA",
            "Director: Ooba Hideaki",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 40 min por ova",
            "Ovas: 2/2",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 779,20MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwO3n9FXgAA-yk_?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/kyoukasho-ni-nai-TBX" }
        ]
    },

    "maison-ikkoku": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Maison Ikkoku [Dual Audio] [96/96]",
        portada: "https://pbs.twimg.com/media/GwO_g40XUAAmWr_?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Maison Ikkoku",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6Mw6NXgAADn2s?format=png&name=4096x4096",

        sinopsis: `
            Godai es un pésimo estudiante universitario que vive en una destartalada casa de apartamentos llamada Maison Ikkoku.<br>
            Entre los demás residentes se encuentran la entrometida señora Ichinose, la sexy Akemi Roppongi y el misterioso Yotsuya.<br>
            Todos ellos son muy dados a celebrar fiestas desenfrenadas lo que dificulta el estudio de Godai. En medio de este caos llega Kyoko,<br>
            que acaba de enviudar, como nueva encargada de la casa de huéspedes. Godai enseguida se enamora de ella, pero no se atreve a decírselo.<br>
            A medida que pasa el tiempo, su relación afectiva se desarrolla lentamente en medio de la pintoresca vida de la Maison Ikkoku<br>
            y a pesar de todo tipo de obstáculos para el amor.
        `,

        ficha: [
            "Titulo: Maison Ikkoku",
            "Año: 1986",
            "Formato: Serie TV",
            "Director: Kazuo Yamazaki (eps 1-26), Takashi Anno (eps 27-52), Naoyuki Yoshinaga (eps 53-96)",
            "Estudio de animación: Studio Deen",
            "Demografía: Seinen",
            "Género: Comedia, drama, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 96/96",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 21,83GB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwO_cVJW8AAvTf9?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/maison-ikkoku-TBX" }
        ]
    },

    "master-keaton": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Master Keaton [Sub Español] [39/39]",
        portada: "https://pbs.twimg.com/media/GwLRemHWwAAin9P?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Master Keaton",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6NoR9WEAAR_ED?format=png&name=large",

        sinopsis: `
            Taichi Keaton es un arqueologo y veterano en la guerra de las Malvinas para las SAS.<br>
            Aunque imparte clases en la universidad, su verdadera profesion es investigador privado para la prestigiosa aseguradora Lloyd's of London<br>
            para la cual viaja por todo el globo resolviendo misterios e intentos de fraude.
        `,

        ficha: [
            "Titulo: Master Keaton",
            "Año: 1998",
            "Formato: Serie TV",
            "Director: Masayuki Kojima",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Aventura, drama, misterio",
            "Duración: 25 min por capítulo",
            "Capítulos: 39/39 (24+15 Ovas)",
            "Resolución: 940x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 25,08GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwLRPvSW8AIVH8E?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/master-keaton-TBX" }
        ]
    },

    "spirit-of-wonder-china-san-tanpenshuu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Spirit of Wonder: China-san Tanpenshuu [Dual Audio] [3/3]",
        portada: "https://pbs.twimg.com/media/GwQHzHRWEAAngHn?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Spirit of Wonder: China-san Tanpenshuu",
        portadaBusqueda: "https://pbs.twimg.com/media/GwQHJtpWgAA_Jfm?format=png&name=medium",

        sinopsis: `
            3 nuevos cortos que tendrán como protagonista a Miss China.<br>
            <br>
            1ª: “Empequeñeciendo a Miss China”<br>
            El huésped más problemático de Miss China es el Dr. Breckenridge, un científico loco que invierte todo su dinero en nuevos inventos en lugar de pagar su alquiler.<br>
            Los problemas empezarán cuando la joven es alcanzada por una de sus invenciones y empieza a reducir su tamaño.<br>
            <br>
            2ª: “El Planeta de Miss China”<br>
            Para compensar a Miss China por su retraso en el pago del alquiler, el Dr. Breckenridge, <br>
            ofrece a la muchacha la posibilidad de dar un paseo por Marte gracias a un sorprendente telescopio capaz de reflejar un lugar lejano en el sitio donde se encuentra.<br>
            <br>
            3ª: “Miss China y sus copas de sake”<br>
            En este corto episodio, vemos a Miss China luego de una ardua jornada de trabajo, recordando su infancia y como siente el hecho de vivir en otro país,<br>
            repleta de responsabilidades luego de la muerte de sus padres.
        `,

        ficha: [
            "Titulo: Spirit of Wonder: China-san Tanpenshuu",
            "Año: 2001",
            "Formato: OVA",
            "Director: Mitsuru Hongo",
            "Estudio de animación: Ajia-do",
            "Demografía: Seinen",
            "Género: Comedia, ciencia ficción",
            "Duración: 15 min por especial",
            "Capítulos/Ovas: 3/3",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 590,49MB",
            "Audio: Español y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwQHxNOXgAENvDn?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/Spirit-Wonder-Tanpenshuu" }
        ]
    },

    "sakura-tsuushin": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sakura Tsuushin [Español] [12/12]",
        portada: "https://pbs.twimg.com/media/GwP0-9cWUAAwhoQ?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sakura Tsuushin",
        portadaBusqueda: "https://pbs.twimg.com/media/Gv6SRXaWYAARGZ8?format=jpg&name=medium",

        sinopsis: `
            Touma llega a Tokio para presentarse a los exámenes de acceso a la universidad, pero la misma noche, llega una joven muy guapa a su habitación.<br>
            Parece que lo conoce, pero él no la reconoce a ella, al menos, no la recuerda. La arpía adolescente es Urara, su prima.<br>
            Parece ser que está enamorada de Touma, pero se enfada cuando ve a una modelo, Mieko, allá donde él va.<br>
            Desafortunadamente, Touma suspendió el examen, pero le dice a Mieko que lo aprobó.<br>
            Así que ella acude a la Universidad, creyendo que Touma también irá.<br>
            Así empezará la misión de Urara de intentar separarlos.
        `,

        ficha: [
            "Titulo: Sakura Tsuushin",
            "Año: 1997",
            "Formato: OVA",
            "Director: Kunitoshi Okajima",
            "Estudio de animación: Shaft",
            "Demografía: Seinen",
            "Género: Ecchi, comedia, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 688x516p (DVD-RIP)",
            "Tamaño: 659,07MB",
            "Audio: Español",
            "Subs: No"
        ],

        capturas: "https://pbs.twimg.com/media/GwPzp6xXwAA4x1q?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/sakura-mail-TBX" }
        ]
    },

    "ike!-ina-chuu-takkyuu-bu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ike! Ina-chuu Takkyuu-bu [Sub Español] [26/26]",
        portada: "https://pbs.twimg.com/media/GwVa4BhW8AA0A1G?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ike! Ina-chuu Takkyuu-bu",
        portadaBusqueda: "https://pbs.twimg.com/media/GuwrrSTXAAICgtZ?format=png&name=small",

        sinopsis: `
            El club de Ping Pong masculino tiene 6 miembros.<br>
            Dos son relativamente "normales"; sin embargo el resto consiste en un amante de las bromas tontas con un olor corporal capaz de tumbar a un elefante,<br>
            un completo depravado sexual y dos pervertidos aficionados al cosplay.<br>
            Añadámosle una atractiva aunque dictatorial mánager y un pusilánime profesor encargado de la supervisión del club y tendremos al grupo al completo,<br>
            auténtica carne de frenopático.
        `,

        ficha: [
            "Titulo: Ike! Ina-chuu Takkyuu-bu",
            "Año: 1995",
            "Formato: Serie TV",
            "Director: Masami Hata",
            "Estudio de animación: Grouper Productions",
            "Demografía: Seinen",
            "Género: Comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 4,41GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GwVWrsLWkAEPLtH?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://exe.io/ping-pong-club-TBX" }
        ]
    },

    "gun-frontier": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Frontera sin ley [Dual Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/GcdXmeyX0AAk2L2?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gun Frontier",
        portadaBusqueda: "https://pbs.twimg.com/media/GbuBrOiWEAkVj74?format=jpg&name=4096x4096",

        sinopsis: `
            Gun Frontier es una tierra dura y estéril, donde a los débiles no se les permite soñar.<br>
            También es una tierra sagrada para los hombres verdaderos, porque no hay ningún otro lugar que los pueda hacer sentir tan vivos.<br>
            El legendario pirata Capitán Harlock y el samurai errante Tochiro llegan al territorio de los Estados Unidos,<br>
            a la frontera occidental, acompañados por una misteriosa mujer a la que conocieron en el camino.<br>
            Ellos están buscando un clan perdido de inmigrantes japoneses.
        `,

        ficha: [
            "Titulo: Gun Frontier",
            "Año: 2002",
            "Formato: Serie TV",
            "Director: Soichiro Zen",
            "Estudio de animación: Vega Entertainment",
            "Demografía: Seinen",
            "Género: Acción, Western",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,21GB",
            "Audio: Español Latino y Japonés(el capitulo 2 sólo está en español)",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/GcdXde7WAAAxYTP?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/GunfrontierGD" }
        ]
    },

    "hareluya-boy": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hareluya II Boy [Sub Español e Inglés] [25/25]",
        portada: "https://pbs.twimg.com/media/GdxCJ7AWwAAm2wQ?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hareluya II Boy",
        portadaBusqueda: "https://pbs.twimg.com/media/GbknATyWQAAugDR?format=jpg&name=4096x4096",

        sinopsis: `
            Hareluya Hibino tiene una ambición en la vida: ¡conquistar el mundo entero! A pesar de su exterior duro, no es una mala persona y,<br>
            cuando llegue el momento, hará todo lo posible para ayudar a los necesitados. Junto con el aspirante a pintor Kiyoshiro,<br>
            Hareluya se enfrentará a cualquier obstáculo que la vida le depare.
        `,

        ficha: [
            "Titulo: Hareluya II Boy",
            "Año: 1997",
            "Formato: Serie TV",
            "Director: Kiyoshi Egami",
            "Estudio de animación: Triangle Staff",
            "Demografía: Shōnen",
            "Género: Acción, comedia, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 25/25",
            "Resolución: 1920x1080p (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 16,63GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/GdxB42kWMAEeGih?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/hareluya-ll-boyGDS" },
            { servidor: "terabox", url: "https://exe.io/hareluya-ll-boyTBX" }
        ]
    },

    "batsu-and-terry": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Batsu & Terry [Sub Español e Inglés]",
        portada: "https://pbs.twimg.com/media/G7UQDNVXwAAZ3Eo?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Batsu & Terry",
        portadaBusqueda: "https://pbs.twimg.com/media/G6zc62yXAAAB_Y4?format=png&name=large",

        sinopsis: `
            Bats y Terry son el pitcher y el catcher del equipo de béisbol del instituto, además de ser dos chicos duros<br>
            dispuestos a ayudar a cualquiera (en especial a las chicas guapas) en peligro.
        `,

        ficha: [
            "Titulo: Batsu & Terry",
            "Año: 1987",
            "Formato: Película",
            "Director: Nobuo Mizuta",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Comedia, drama, deporte",
            "Duración: 80 min",
            "Capítulos/Ovas: 1/1",
            "Resolución: 640x480p (LaserDisc-RIP) (SOFT-SUBS)",
            "Tamaño: 445,09MB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/G7tk7WuXUAAg0cn?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/batsu-and-terryGDS" },
            { servidor: "terabox", url: "https://exe.io/batsu-and-terryTBX" }
        ]
    },

    "bad-boys": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bad Boys [Sub Español e Inglés] [5/5]",
        portada: "https://pbs.twimg.com/media/Gdx7WVnWEAAJO5X?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bad Boys",
        portadaBusqueda: "https://pbs.twimg.com/media/GbkgL3sXYAE_F3x?format=jpg&name=small",

        sinopsis: `
            Tsukasa, Yoji y Eiji son amigos y miembros de una pandilla de motociclistas.<br>
            Paseando por las calles de Hiroshima, su objetivo en la vida es superar a todas las demás bandas de su ciudad.
        `,

        ficha: [
            "Titulo: Bad Boys",
            "Año: 1998",
            "Formato: OVA",
            "Director: Osamu Sekita (ep 1) Takeshi Yamaguchi (eps 2-5)",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Comedia, acción, pandilleros",
            "Duración: 50 min por ova",
            "Ovas: 5/5",
            "Resolución: 700x476p (1-3) 640x478p (4-5)  (VHS-RIP) (SOFT-SUBS)",
            "Tamaño: 3,60GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/Gdx7aQ3XUAAGFr1?format=jpg&name=4096x4096",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/bad-boysGDS" },
            { servidor: "terabox", url: "https://exe.io/bad-boysTBX" }
        ]
    },

    "pat": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yakyuukyou no Uta [Sub Español] [2/25]",
        portada: "https://pbs.twimg.com/media/G7UcQrGW0AAj8F5?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yakyuukyou no Uta",
        portadaBusqueda: "https://pbs.twimg.com/media/GeAdNVMWIAAOfWk?format=png&name=small",

        sinopsis: `
            Los Tokyo Mets, un equipo de béisbol profesional que lucha por salir del fondo de la tabla, sacuden al mundo del deporte con una decisión histórica:
            fichar a Yuki Mizuhara, la primera mujer jugadora en la liga.<br>
            <br>
            Enfrentando prejuicios y grandes rivales, la joven lanzadora zurda deberá demostrar su valía utilizando su técnica secreta, la "Dream Ball",<br>
            mientras forma una alianza única con el veterano lanzador de 50 años, Tetsugoro Iwata.
        `,

        ficha: [
            "Titulo: Yakyuukyou no Uta",
            "Año: 1977",
            "Formato: Serie TV",
            "Director: Tameo Kohanawa",
            "Estudio de animación: Nippon Animation",
            "Demografía: Shōnen",
            "Género: Deporte, drama",
            "Duración: 50 min por capítulo",
            "Capítulos: 2/25",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: N/A",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/G7tlI6vXwAAh7y5?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/patGD" },
            { servidor: "terabox", url: "https://exe.io/patTBX" }
        ]
    },

    "haikara-san-ga-tooru-1978": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Haikara-san ga Tooru 1978 [Sub Español, Ruso e Inglés] [42/42]",
        portada: "https://pbs.twimg.com/media/G7UhAeyX0AA_l4T?format=png&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Haikara-san ga Tooru 1978",
        portadaBusqueda: "https://pbs.twimg.com/media/G6zc33WWwAA87vD?format=jpg&name=medium",

        sinopsis: `
            En el Japón de 1920, Benio es una chica extrovertida y deportista, muy segura de su misma y de sus ideas.<br>
            Cuando conoce a Shinobu, un soldado alemán-japonés, ella inmediatamente lo despecia, pese a que le salva de diferentes situaciones embarazosas.<br>
            Al llegar a casa, descubre que su familia ha arreglado un matrimonio concertado con la familia de Shinobu para que ambos se casen.
        `,

        ficha: [
            "Titulo: Haikara-san ga Tooru 1978",
            "Año: 1978",
            "Formato: Serie TV",
            "Director: Kazuyoshi Yokota",
            "Estudio de animación: Nippon Animation",
            "Demografía: Shōjo",
            "Género: Drama, romance, comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 42/42",
            "Resolución: 1480x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 85,79GB",
            "Audio: Japonés",
            "Subs: Español, Ruso e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/G7tlApxWQAATlGh?format=jpg&name=medium",  

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "drive", url: "https://exe.io/haikara-san-1978GD" },
            { servidor: "terabox", url: "https://exe.io/haikara-san-1978TBX" }
        ]
    },


    "record-of-lodoss-war-ovas": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Record of Lodoss War Ovas [Dual Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/HT24DKoXMAAkn1Z?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Record of Lodoss War Ovas",
        portadaBusqueda: "https://pbs.twimg.com/media/HT24smbXgAA1dwA?format=jpg&name=large",

        sinopsis: `
            Junto a aliados nuevos y antiguos, Parn salva a su aldea de los despiadados ataques de una tribu de goblins.<br> 
            Tras la victoria, Parn, su amigo sacerdote Etoh, la elfa Deedlit,<br> 
            el enano Ghim y el mago Slayn emprenden un viaje conjunto para investigar el mal que ha comenzado a acechar la isla de Lodoss.<br> 
            El grupo se enfrenta a sospechosas criaturas demoníacas, pero termina siendo arrestado por los soldados de una ciudad fortificada.<br> 
            Aunque Parn y sus amigos son liberados rápidamente,<br> 
            no logran impedir que Ashram —un poderoso guerrero al que el héroe renegado Beld ha encomendado la tarea de someter a Lodoss— conquiste la ciudad y asesine a su querido capitán.

Avergonzado de su propia debilidad, Parn jura superar a Ashram.<br> 
Sin embargo, oculta tras las ambiciones políticas de Beld, la bruja Karla parece haber puesto en marcha planes más siniestros,<br> 
y Parn tendrá que buscar ayuda adicional para evitar una catástrofe mayor que destruya Lodoss y todo cuanto él aprecia.<br>
        `,

        ficha: [
            "Titulo: Record of Lodoss War Ovas",
            "Año: 1990",
            "Formato: OVA",
            "Estudio de animación: Madhouse",
            "Demografía: Seinen",
            "Género: Acción, aventura, fantasía",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,88GB",
            "Audio: Japonés y Español",
            "Subs: Español",
            "Contraseña: Deedlit13"
        ],

        capturas: "https://pbs.twimg.com/media/HT26QgAW0AAlFYM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [ {plataforma: "Crunchyroll", url:"https://www.crunchyroll.com/es/series/G6KE59GE6/record-of-lodoss-war"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/mRHH6CB" },
        ]
    },


    "tokyo-daigaku-monogatari": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tokyo Daigaku Monogatari [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HT3IUuJWQAAbbKg?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tokyo Daigaku Monogatari",
        portadaBusqueda: "https://pbs.twimg.com/media/HT3IRUbWMAAFexg?format=png&name=900x900",

        sinopsis: `
            Naoki Murakami es el estudiante más inteligente de su instituto, pero no puede dejar de obsesionarse con una chica llamada Haruka Mizuno.<br> 
            Finalmente la invita a salir y, para su sorpresa, ella acepta.<br> 
            Tras varios meses de un romance cariñoso pero claramente condenado al fracaso, llega el momento de presentarse a los exámenes de acceso a la Universidad de Tokio.<br> 
            Pero ¿qué pasaría con su relación si solo uno de los dos fuera admitido?
        `,

        ficha: [
            "Titulo: Tokyo Daigaku Monogatari",
            "Año: 2004",
            "Formato: OVA",
            "Estudio de animación: Shinkuukan",
            "Demografía: Shōjo",
            "Género: Comedia, romance, ecchi",
            "Duración: 30 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 467,67MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Koizumi986"
        ],

        capturas: "https://pbs.twimg.com/media/HT3HkCgWYAAlGWm?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/vYB9Hi" },
        ]
    },


   "twilight-q": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Twilight Q [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HT3OPNFXgAAgw14?format=jpg&name=small",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Twilight Q",
        portadaBusqueda: "https://pbs.twimg.com/media/HT3OLAxWIAAdTwH?format=jpg&name=large",

        sinopsis: `
            OVA 1: Mayu encuentra una cámara en las profundidades de océano durante las vacaciones. Se trata de una cámara de lo más inusual.<br> 
            El carrete, en su mayor parte intacto, aparece una fotografía de ella con un hombre que nunca había visto.<br> 
            Pero eso no es lo más raro, lo más raro es que esa cámara todavía no ha salido a la venta, y que no saldrá a la venta hasta dentro de dos años…<br>
<br>
OVA 2: Un detective en sus horas bajas acepta como caso, vigilar a un hombre y a una niña.<br> 
¿Pero quiénes son? ¿Y por qué los aviones que pasan por encima de ellos se convierten en carpas gigantes? <br>
Los métodos tradicionales de investigación no sirven de nada cuando el caso va más allá de la realidad.

        `,

        ficha: [
            "Titulo: Twilight Q",
            "Año: 1987",
            "Formato: OVA",
            "Estudio de animación: Ajia-do, Studio Deen",
            "Demografía: Seinen",
            "Género: Ciencia ficción, misterio",
            "Duración: 30 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 714x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,44GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: 2358943XSANIME"
        ],

        capturas: "https://pbs.twimg.com/media/HT3OSp6XYAAEXKT?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/ASJO84s" },
        ]
    },


   "ultimate-girls": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "UG☆Ultimate Girls [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HT3TB8jXwAAIZnf?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "UG☆Ultimate Girls",
        portadaBusqueda: "https://pbs.twimg.com/media/HT3S-FjWMAAb1IZ?format=jpg&name=900x900",

        sinopsis: `
            Durante el ataque de un monstruo sobre la ciudad, que es algo que pasa bastante a menudo,<br> 
            Silk y sus 2 amigas se ponen cerca del monstruo para verlo mejor.<br> 
            Una elección desafortunada de posición para mirar, que conduce a UFO-man, el protector gigantesco de la ciudad,<br> 
            a aterrizar sobre las muchachas aplastandolas hasta matarlas.<br>
            Sintiendolo, UFO-man culpa de su muerte a el monstruo y promete devolver la vida a Silk y sus amigas prestándoles su poder,<br> 
            pero esto conlleva que ahora ellas tienen que convertirse en las protectoras de la ciudad.

        `,

        ficha: [
            "Titulo: UG☆Ultimate Girls",
            "Año: 2005",
            "Formato: Serie TV",
            "Estudio de animación: Studio Matrix",
            "Demografía: Seinen",
            "Género: Comededia, ciencia ficción, ecchi",
            "Duración: 15 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 848x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 960,51MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HT3TIXTWwAAG6Ok?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/CUWh2dh" },
        ]
    },


      "yoiko": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yoiko [Sub Español] [20/20]",
        portada: "https://pbs.twimg.com/media/HT3Wa8RWEAAohQD?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yoiko",
        portadaBusqueda: "https://pbs.twimg.com/media/HT3WY1KWcAAuolZ?format=jpg&name=900x900",

        sinopsis: `
            Esumi Fuuka es una muchacha magnífica. mide 1.63 m y pesa 53Kg ella tiene un cuerpo que captura la atención de todos los estudiantes de universidad.<br> 
            Sin embargo, en realidad, ella es sólo una estudiante de primaria.<br> 
            Con una figura del cuerpo de un adulto y la mentalidad de una niña pequeña, ella crea muchos malentendidos en torno a ella.

        `,

        ficha: [
            "Titulo: Yoiko",
            "Año: 1998",
            "Formato: Serie TV",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Seinen",
            "Género: Comededia, ecchi, vida escolar",
            "Duración: 12 min por capítulo",
            "Capítulos: 20/20",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 1,95GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HT3WVNqX0AAkY3j?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/pNTI5L" },
        ]
    },


          "princesa-sara": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "La Princesa Sara [Español] [46/46]",
        portada: "https://pbs.twimg.com/media/HT3s58nWsAAbwOz?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "La Princesa Sara",
        portadaBusqueda: "https://pbs.twimg.com/media/HT3s3eZWsAArpDb?format=jpg&name=medium",

        sinopsis: `
            Sara Crewe, enviada a un internado femenino debido al trabajo de su padre en el extranjero,<br> 
            es una joven prometedora que destaca tanto académica como socialmente en su nueva vida en Londres.<br> 
            Sin embargo, su mundo da un vuelco cuando la llaman al despacho de la directora para comunicarle una noticia que ningún niño quiere oír: su padre ha fallecido.<br>
<br>
Convertida en huérfana, Sara pierde su estatus de alumna y se ve obligada a trabajar como criada en el internado para mantenerse.<br> 
Para empeorar las cosas, sus compañeras —antes amables— se vuelven repentinamente en su contra al enterarse de que ha perdido su fortuna.<br> 
Ante esta desafortunada situación, Sara debe aprender a perseverar y a forjar nuevas amistades para recuperar tanto su dignidad como su identidad.

        `,

        ficha: [
            "Titulo: Princess Sara",
            "Año: 1985",
            "Formato: Serie TV",
            "Estudio de animación: Nippon Animation",
            "Demografía: Shōjo",
            "Género: Drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 46/46",
            "Resolución: 1920x1080p (BD-RIP)",
            "Tamaño: 36,96GB",
            "Audio: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HT3tOAZWAAA1rDj?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/xe5Zk5" },
        ]
    },


      "titan-sim-bionico": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Titán Sim-Biónico [Dual Audio] [20/20]",
        portada: "https://pbs.twimg.com/media/HT4V8T6WMAAazjI?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Titán Sim-Biónico",
        portadaBusqueda: "https://pbs.twimg.com/media/HT4WHAcWsAAlTHI?format=jpg&name=large",

        sinopsis: `
            Sym-Bionic Titan muestra las aventuras de tres seres del lejano planeta Galaluna, que tras verse obligados a abandonarlo,<br> 
            se estrellaron con su nave en la Tierra intentando escapar de su mundo colapsado por la guerra que los invadió sorpresivamente.<br> 
            La serie sigue la vida de Ilana, Lance y Octus, dos extraterrestres y un robot con forma humanoide, que no demuestra ser una máquina ni un ser vivo en totalidad,<br> 
            quienes llegan a la Tierra, la cual es un planeta muy parecido a Galaluna en su atmósfera y flora. mientras escapaban,<br> 
            un malvado general que traiciono al rey se apodera de su planeta natal con la ayuda de monstruosas criaturas llamadas mutraddi, esto más que una invasión, <br>
            fue un golpe de estado con motivos de cobrara venganza de parte del general supuestamente "abandonado en el pasado".

        `,

        ficha: [
            "Titulo: Titán Sim-Biónico",
            "Año: 2010",
            "Formato: Serie TV",
            "Estudio de animación: Cartoon Network Studios",
            "Demografía: Otro",
            "Género: Acción, ciencia ficción, drama",
            "Duración: 23 min por capítulo",
            "Capítulos: 20/20",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 9,47GB",
            "Audio: Español Latino e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HT4VzuDWQAA7OHf?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Apple TV", url: "https://tv.apple.com/ar/show/titan-sim-bionico/umc.cmc.1l29x60g40lfhlbcwolvl05j8"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/jlCB48v" },
        ]
    },


      "offside": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Offside (TV) [Dual Audio] [39/39]",
        portada: "https://pbs.twimg.com/media/HT4fRQUW0AANQ7R?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Offside (TV)",
        portadaBusqueda: "https://pbs.twimg.com/media/HT4fMesXAAAvwEE?format=jpg&name=large",

        sinopsis: `
            Goro Kumagaya es un portero de secundaria alto y consolidado que aspiraba a ingresar en el instituto Yokonan —considerado de élite por su equipo de fútbol—,<br> 
            pero que, debido a un accidente, terminó en la escuela rival de menor categoría situada justo enfrente.<br> 
            Allí conoció a Shingo, Hideki y Kazuhito Oda, futbolistas de gran talento; juntos, como parte del equipo de fútbol del instituto Kawasaki,<br> 
            desafían al Yokonan y a cualquier otro rival para mejorar y proclamarse campeones.<br> 
            Los contratiempos que encuentran se convierten en oportunidades para progresar; una de ellas fue el descubrimiento del talento innato de Goro como delantero estrella.

        `,

        ficha: [
            "Titulo: Offside (TV)",
            "Año: 2001",
            "Formato: Serie TV",
            "Estudio de animación: Ashi Productions",
            "Demografía: Shōnen",
            "Género: Deporte, drama",
            "Duración: 25 min por capítulo",
            "Capítulos: 39/39",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 45,13GB",
            "Audio: Español y Japonés"
        ],

        capturas: "https://pbs.twimg.com/media/HT4hkL3WAAAdSYy?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G3KHEVDV7/offside"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/8HhJyT" },
        ]
    },


      "tasogare-out-focus": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tasogare Out Focus [Multíples Subs] [12/12]",
        portada: "https://pbs.twimg.com/media/HT8eDyoXoAEUiBV?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tasogare Out Focus",
        portadaBusqueda: "https://pbs.twimg.com/media/HT8d-HUXsAEsOjL?format=jpg&name=large",

        sinopsis: `
            A pesar de un comienzo difícil en su relación, Mao Tsuchiya y Hisashi Ootomo, estudiantes de segundo año de preparatoria,<br> 
            han logrado convivir en su habitación de la residencia estudiantil durante un año más.<br> 
            Ambos se comprometen a cumplir tres reglas sencillas: Mao no debe revelar que Ootomo es gay ni que tiene novio; Ootomo, por su parte,<br> 
            no debe enamorarse de Mao; y ambos deben respetar la privacidad del otro cuando alguno "necesite tiempo a solas".<br> 
            Aunque parecen peticiones simples, el nuevo proyecto del club de cine de la escuela pone en peligro este equilibrio.<br>
<br>
El cortometraje anual del club narra una historia de amor entre chicos protagonizada por un delegado de clase y un joven problemático;<br> 
un papel para el que Ootomo resulta ser el candidato ideal. <br>
Como director de fotografía encargado de la composición de cada escena, Mao supervisa todos los momentos íntimos entre los protagonistas y,<br> 
aunque quisiera negarlo, la creciente atracción que siente por su compañero de cuarto está afectando la producción de la película.<br> 
Sin embargo, a medida que la situación se intensifica —tanto en el filme como en su vida personal—, Mao se ve obligado a afrontar directamente estas complejas emociones.

        `,

        ficha: [
            "Titulo: Tasogare Out Focus",
            "Año: 2024",
            "Formato: Serie TV",
            "Estudio de animación: Studio Deen",
            "Demografía: Josei",
            "Género: Yaoi, drama, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 8,97GB",
            "Audio: Japonés",
            "Subs: Español, Portugués, Inglés, Francés, Alemán, Ruso e Italiano",
            "Contraseña: kaede669"
        ],

        capturas: "https://pbs.twimg.com/media/HT8dyc4WQAADhnj?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GMEHME751/twilight-out-of-focus"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/1cVDoP" },
        ]
    },


      "guardian-hearts": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Guardian Hearts [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HT8glgZWoAASTwP?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Guardian Hearts",
        portadaBusqueda: "https://pbs.twimg.com/media/HT8gqHXWMAA-QWo?format=png&name=900x900",

        sinopsis: `
            Maya, Kurusu y Chelsea congeniaron muy bien al intentar vengarse de Guardian Hearts por haberlas hecho sufrir.<br> 
            Maya y sus compañeras creían que Guardian Hearts solía aparecer cuando Kazuya estaba intimando con alguna chica;<br> 
            sin saber que Guardian Hearts era en realidad Hina, la dejaron a solas con Kazuya en un intento por atraer a Guardian Hearts.<br>

        `,

        ficha: [
            "Titulo: Guardian Hearts",
            "Año: 2003",
            "Formato: OVA",
            "Estudio de animación: Venet",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, romance",
            "Duración: 15 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 628MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Koizumi124"
        ],

        capturas: "https://pbs.twimg.com/media/HT8guOlWgAAzCNi?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/jY1HAbi" },
        ]
    },


      "getsuyoubi-no-tawawa": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Getsuyoubi no Tawawa [Sub Español] [14/14]",
        portada: "https://m.media-amazon.com/images/M/MV5BNzQwMWMyNzItOWI4Zi00NTJiLWJiM2UtMWFkNDQxOGIzZDQ5XkEyXkFqcGc@._V1_.jpg",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Getsuyoubi no Tawawa",
        portadaBusqueda: "https://pbs.twimg.com/media/HT8o7noWAAEucaA?format=jpg&name=small",

        sinopsis: `
            Getsuyoubi no Tawawa es la historia de un oficinista que, por casualidades de la vida, conoce a una joven estudiante llamada Ai tras un pequeño accidente.<br> 
            A partir de ese día, se encuentran en la estación todos los lunes, donde el hombre le hace de guardaespaldas a la chica contra los acosadores del tren.<br> 
            Más adelante, se unirán otras chicas y sus diferentes historias de amor basadas en puras casualidades.<br> 
            Cabe destacar que todas ellas tienen algo en común, una gran delantera.

        `,

        ficha: [
            "Titulo: Getsuyoubi no Tawawa",
            "Año: 2016",
            "Formato: ONA",
            "Estudio de animación: PINE JAM",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 5 min por capítulo",
            "Capítulos: 12/12 (+2 Especiales)",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,50GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT8ovBWXoAASG-2?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GNVHKNW5K/tawawa-on-monday"}],

        // Descargas directas (sin secciones)
               tipoDescarga: "secciones",
        descargas: [
            {
                titulo: "Capítulos 1-12",
                links: [ { servidor: "mediafire", url: "https://ouo.io/XAnWmq4" } ]
            },
            {
                titulo: "Especiales",
                links: [ { servidor: "mediafire", url: "https://ouo.io/JXyhR7B" } ]
            }
        ]
    },


         "hatsukoi-limited.": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hatsukoi Limited. [Sub Español] [18/18]",
        portada: "https://pbs.twimg.com/media/HT8vH9pXYAAAHBx?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hatsukoi Limited.",
        portadaBusqueda: "https://pbs.twimg.com/media/HT8vLBdW8AAkr5h?format=jpg&name=medium",

        sinopsis: `
            Una serie de historias cortas sobre el primer amor, estas giran en torno a grupo de estudiantes, sus familiares y compañeros. 
            Poco a poco estas historias se van mezclado llevando a una historia principal donde participan la mayoría de los personajes principales.

        `,

        ficha: [
            "Titulo: Hatsukoi Limited.",
            "Año: 2009",
            "Formato: Serie TV",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Romance, ecchi, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 12/12 (+6 Especiales)",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,66GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT8ved_XMAAcG7a?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
                tipoDescarga: "secciones",
        descargas: [
            {
                titulo: "Capítulos 1-12",
                links: [ { servidor: "mediafire", url: "https://ouo.io/g7nieO" } ]
            },
            {
                titulo: "Especiales",
                links: [ { servidor: "mediafire", url: "https://ouo.io/W9sWrYB" } ]
            }
        ]
    },


      "lets-nupu-nupu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Let's Nupu Nupu [Sub Español] [16/16]",
        portada: "https://pbs.twimg.com/media/HT81_08XoAI2TKK?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Let's Nupu Nupu",
        portadaBusqueda: "https://pbs.twimg.com/media/HT814wXWQAA-Pli?format=png&name=900x900",

        sinopsis: `
            Este anime es una adaptación del manga realizado por Akira Mitsumori, en el que se muestran varias historias entrelazadas cuyo punto en común es el absurdo,<br> 
            el doble sentido y la comedia. De cinco minutos de duración, de las historias que aparecen en ella se destacan las desafortunadas aventuras de Sushi Neko,<br> 
            el gato heroíco y a la vez idiota, El Hamster Aruu cuyos dueños no lo entienden, la heroína Marimo-chan y sus pastillas mágicas, la malvada niña Asame-chan,<br> 
            así como los intentos fallidos de la pervertida Profesora Shitara para lograr seducir a su joven alumno Takagi,<br> 
            todo junto en un paquete que trata de conservar la brevedad y comicidad del manga original.<br>
<br>
Originalmente Let's Nupu Nupu era parte de un programa de Variedades y Humor llamado Wonderful que se emitía todas las noches por el canal TBS.

        `,

        ficha: [
            "Titulo: Let's Nupu Nupu",
            "Año: 1998",
            "Formato: Serie TV",
            "Estudio de animación: Ajia-do, Group TAC",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 5 min por capítulo",
            "Capítulos: 16/16",
            "Resolución: 640x480p (VHS-RIP) (HARD-SUBS)",
            "Tamaño: 719,72MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT82DuQXMAAx39T?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/E8KOxE" },
        ]
    },


          "recorder-to-randoseru-do": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Recorder to Randoseru Do♪ [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HT9ne7gW0AAt9AS?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Recorder to Randoseru Do♪",
        portadaBusqueda: "https://pbs.twimg.com/media/HT9ncpGWMAAutH_?format=jpg&name=medium",

        sinopsis: `
            La historia se centra en dos hermanos algo peculiares. Atsushi es un niño de 10 años que tiene el cuerpo de un tío adulto,<br> 
            y Atsumi es su hermana mayor, pero ella parece una niña pequeña; es como si se hubieran invertido los papeles.<br> 
            El problema está en que ninguno de los dos puede llevar su vida con normalidad,<br> 
            sobre todo Atsushi, ya que está enamorado de su compañera del colegio... y es constantemente confundido por un pederasta.

        `,

        ficha: [
            "Titulo: Recorder to Randoseru Do♪",
            "Año: 2012",
            "Formato: Serie TV",
            "Estudio de animación: Seven",
            "Demografía: Seinen",
            "Género: Comedia, vida escolar",
            "Duración: 3 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 456,48MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT9nvfrXEAAjkfy?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GY49PE8WR/recorder-and-randsell"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/ZPghb3" },
        ]
    },


              "seihou-tenshi-angel-links": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Seihou Tenshi Angel Links [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HT90pgtXUAAuHCj?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Seihou Tenshi Angel Links",
        portadaBusqueda: "https://pbs.twimg.com/media/HT90mIEWkAAgES6?format=jpg&name=large",

        sinopsis: `
Las galaxias de Oracion son el recurso mineral más rico del universo, y gracias a la robótica moderna naves de carga viajan a través de estas galaxias sin tripulación, pero estas son presas fáciles para los piratas.
<br>
La policía está en huelga, así que las compañías de carga se ven obligadas a contratar protección.<br>
<br>
Ahí es donde entra una agencia llamada Private Guard Company, que tiene una nave pilotada por Fong, una persona de 16 años de edad que vaga por la galaxia exterminando piratas.

        `,

        ficha: [
            "Titulo: Seihou Tenshi Angel Links",
            "Año: 1999",
            "Formato: Serie TV",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, ciencia ficción",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 800x600p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,98GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT90dJ3WEAAcXGq?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/lPp4TI" }, 
        ]
    },


              "teekyuu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Teekyuu [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HT95KVUWkAAGu0w?format=jpg&name=small",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Teekyuu",
        portadaBusqueda: "https://pbs.twimg.com/media/HT95MkRWUAAOw7v?format=jpg&name=medium",

        sinopsis: `
            Cuatro chicas conforman el Club de Tennis de la Escuela Secundaria Kameido, pero en realidad no se involucran mucho con las prácticas de tennis.<br> 
            Yuri Oshimoto es la única de primer año y la más cuerda de este coctel de excéntricas personalidades. Cada día se pasa en diversión con sus compañeras,<br> 
            Kanae Shinjou que es totalmente inepta en tennis, Nasuno Takamiya,<br>
            que trata de resolver todos sus problemas usando dinero y Marimo Bandou que a pesar de su elegante apariencia es una pervertida de tiempo completo.

        `,

        ficha: [
            "Titulo: Teekyuu",
            "Año: 2012",
            "Formato: Serie TV",
            "Estudio de animación: MAPPA",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar, ecchi",
            "Duración: 2 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 447,12MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT95bwlXMAAr62U?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GY49G291R/teekyu"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/H5Cg7F" },
        ]
    },


              "usakame": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Usakame [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HT97L4TWAAEHnx8?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Usakame",
        portadaBusqueda: "https://pbs.twimg.com/media/HT97PVsXEAAMjXF?format=jpg&name=medium",

        sinopsis: `
            Los personajes de Usakame fueron rivales de las protagonistas de Teekyu en el torneo nacional,<br>
            y aunque parezca increíble, ¡ellas sí que juegan al tenis!. Diversión en este nuevo spinoff de Teekyu.

        `,

        ficha: [
            "Titulo: Usakame",
            "Año: 2016",
            "Formato: Serie TV",
            "Estudio de animación: Millepensee",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar, ecchi",
            "Duración: 4 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (TV-RIP) (SOFT-SUBS)",
            "Tamaño: 760,17MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT97HO8XEAAEe1t?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G675K3Q3R/usakame"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/rV1DjvZ" },
        ]
    },


              "issho-ni-training-training-with-hinako": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Issho ni Training: Training with Hinako [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HT-Bn0UWwAEX9Aa?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Issho ni Training: Training with Hinako",
        portadaBusqueda: "https://pbs.twimg.com/media/HT-BjSaX0AAJ_GW?format=png&name=small",

        sinopsis: `
            Un día, mientras ve un anime interesante, Hinako es transportada repentinamente al interior del televisor, ¡convirtiéndose en un personaje animado! Al darse cuenta de que tiene público,<br> 
            Hinako enseña a quien la ve los fundamentos de la actividad física y comparte algunas de sus técnicas para mantenerse en forma, como sentadillas, flexiones y abdominales.

        `,

        ficha: [
            "Titulo: Issho ni Training: Training with Hinako",
            "Año: 2009",
            "Formato: OVA",
            "Estudio de animación: Studio Hibari",
            "Demografía: Seinen",
            "Género: Comedia, ecchi",
            "Duración: 24 min",
            "Capítulos: 1/1",
            "Resolución: 848x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 294,26MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: AnimePlus"
        ],

        capturas: "https://pbs.twimg.com/media/HT-B2JmWEAEXrXP?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/VUEyPR" },
        ]
    },


              "yume-de-aetara": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yume de Aetara [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/HUBi_LHWkAEeFVq?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yume de Aetara",
        portadaBusqueda: "https://pbs.twimg.com/media/HUBjNUfX0AAqlrg?format=jpg&name=large",

        sinopsis: `
            Se trata de una breve y encantadora comedia romántica. Basada en el típico triángulo amoroso y el malentendido. Masuo Fuguno, tiene 24 años, es un hombre amable,<br> 
            caballeroso y dulce, pero totalmente inexperto en las lides del amor, quien trabaja en ventas en una empresa igualmente común, llamada Kabushiki-gaisha Umiyama. 
            Por esas cosas del destino, se ha enamorado de Nagisa Shiozaki, una hermosísima profesora de preescolar de 22 años.<br> 
            Nagisa es también inexperta con los hombres, aunque no tanto como Masuo. Fuera de eso, no confía para nada en el gremio masculino, por cierto trauma juvenil.<br>
<br>
A Fuguno, una adivina le asegura que nunca conocerá lo que es el amor, sin embargo trata de conquistar de cualquier forma a Nagiza,<br> 
pero gracias a su talento para acabar en situaciones comprometidas con otras mujeres en el momento más inoportuno, siempre termina cometiendo errores que lo alejan cada vez más de ella.

        `,

        ficha: [
            "Titulo: Yume de Aetara",
            "Año: 1998",
            "Formato: OVA",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Comedia, drama, romance",
            "Duración: 26 min por capítulo",
            "Capítulos: 3/3",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 978,46MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUBizb0XUAAmh62?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/3zmLjw" },
        ]
    },


              "astroboy-vs-invasores-planeta-diablo": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Astroboy contra los invasores del planeta del diablo [Español latino] [1/1]",
        portada: "https://pbs.twimg.com/media/HUBrgU9XUAAqIqr?format=jpg&name=small",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Maken Liner 0011 Henshin Seyo!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUBrdn_W8AA9bww?format=png&name=small",

        sinopsis: `
            En un futuro lejano, el profesor Hayashi intenta alertar al mundo de una invasión alienígena, sin embargo es ridiculizado.<br> 
            Salvado por los 4 perros de su hijo en un atentado de los invasores pero quedando gravemente heridos,<br> 
            el científico los transforma en cyborgs con increíbles habilidades los cuales regala a su hijo el día de su cumpleaños poco antes de morir.<br> 
            Tsutomu, Queen, Ace, Jack y Joker deben combatir juntos la amenaza extraterrestre.

        `,

        ficha: [
            "Titulo: Maken Liner 0011 Henshin Seyo!",
            "Año: 1972",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Mecha, ciencia ficción, aventura",
            "Duración: 50 min",
            "Capítulos: 1/1",
            "Resolución: 1920x800p (WEB-RIP)",
            "Tamaño: 1,09GB",
            "Audio: Español Latino",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUBrmB1XEAAlSSP?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/JBNFjs" },
        ]
    },


              "urban-square-kohaku-no-tsuigeki": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Urban Square: Kohaku no Tsuigeki [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUB798tWMAAinSC?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Urban Square: Kohaku no Tsuigeki",
        portadaBusqueda: "https://pbs.twimg.com/media/HUB8AIqWIAAR1mx?format=jpg&name=medium",

        sinopsis: `
            Ryo Matsumoto es un guionista que se encuentra con un hombre y es testigo de su asesinato. Sin que él lo sepa,<br> 
            queda atrapado en una red ilegal de antigüedades junto con una chica que conoce llamada Yuki.<br> 
            Para sobrevivir, termina interpretando el papel de «héroe de acción» que escribe en sus guiones.

        `,

        ficha: [
            "Titulo: Urban Square: Kohaku no Tsuigeki",
            "Año: 1986",
            "Formato: OVA",
            "Estudio de animación: Network Kouenji Studio",
            "Demografía: Seinen",
            "Género: Acción, misterio",
            "Duración: 56 min",
            "Capítulos: 1/1",
            "Resolución:  624x392p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 602MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUB7wbpXgAAUvRF?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/EWYFxM" },
        ]
    },


             "cyborg-009-kaijuu-sensou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Cyborg 009: Kaijuu Sensou [Español Latino] [1/1]",
        portada: "https://pbs.twimg.com/media/HUCC7lKXwAAqyb0?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Cyborg 009: Kaijuu Sensou",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCFrk0XAAAsL2C?format=jpg&name=4096x4096",

        sinopsis: `
            La malvada organización Black Ghost ataca en todo el mundo usando robots gigantes parecidos a dinosaurios (plesiosaurios),<br> 
            y el equipo de 9 cyborgs lanza su búsqueda del escondite black ghost. 009 conoce a una chica llamada Helena…

        `,

        ficha: [
            "Titulo: Cyborg 009: Kaijuu Sensou",
            "Año: 1967",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Acción, aventura, ciencia ficción",
            "Duración: 60 min",
            "Capítulos: 1/1",
            "Resolución: 1280x544p (WEB-RIP)",
            "Tamaño: 1,18GB",
            "Audio: Español Latino",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCDPCfXIAA02OE?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/a2h9Jvm" },
        ]
    },


              "minna-agechau": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Minna Agechau♡ [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUCMGq2XoAAMTJu?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Minna Agechau♡",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCMCUhWUAAiwZ1?format=jpg&name=small",

        sinopsis: `
            Un hermoso día Rokuro, un estudiante solitario resive la visita de una hermosa chica.<br> 
            ¿Necesitas una sirvienta? Y así comienza la historia.<br> 
            Pero Rokuro no sabía que esta hermosa chica tenia una loca y millonaria familia.

        `,

        ficha: [
            "Titulo: Minna Agechau♡",
            "Año: 1987",
            "Formato: OVA",
            "Estudio de animación: animate Film",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, romance",
            "Duración: 45 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (LD-RIP) (HARD-SUBS)",
            "Tamaño: 602MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCMO0jWYAE9bUg?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/pEYfZyk" },
        ]
    },


       "green-green": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Green Green [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUCRHBGWkAE-tkQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Green Green",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCRCbGWEAE8JrK?format=jpg&name=medium",

        sinopsis: `
            Es el refrescante comienzo del verano. Entre las solitarias montañas y perdida entre la naturaleza hay una base secreta. Está situada en el Campus "Hane no Oto".<br> 
            Allí se encuentra el "Baka Trio" (Trío Idiota), formado por el optimista "Bachigoo", el típico idiota "Ichibansei" y el gigantón "Tenjin".<br> 
            Y por último, pero no menos importante, el típico protagonista Takasaki Yuusuke. Preocupados por su vida en el campus, un desastre decide hacerles una visita.<br>
<br>
Para que todos puedan ir a clase juntos, se permite venir a un instituto de chicas durante un periodo de tiempo para hacer una prueba.<br> 
El Baka Trio son los primeros en emocionarse con la idea. <br>
Sin embargo, ahora que están frente a frente con el sexo opuesto proveniente de la ciudad, no saben cómo deberían abordarlas... Y así, el autobús con las chicas se aproxima...<br>
<br>
"¡Yuusuke-kun!" Una chica llamada Chitoshe Midori aparece ante Yuusuke y lo saluda efusivamente. Los ojos de la chica y de Yuusuke se encuentran... ¿¡Quién es esa chica!?
        `,

        ficha: [
            "Titulo: Green Green",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: Studio Matrix",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, romance",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,03GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCRQIZW4AE9m78?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/YYu0nBU" },
        ]
    },



       "Lime-iro Senkitan": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Lime-iro Senkitan [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUCcTKxXsAAGraR?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Lime-iro Senkitan",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCcOPSXsAA6bmS?format=jpg&name=medium",

        sinopsis: `
            Era el año 37 de la era Meiji (1904), cuando el gran Imperio japonés comenzó a incrementar su poder nacional rápidamente debido a la occidentalización durante la era Meiji.<br> 
            En otra parte del mundo, Rusia estaba extendiendo su hegemonía al este y pronto entró en guerra contra Japón.<br> 
            La Guerra fue conocida como la guerra "Ruso-Japonesa" a partir de ese momento. El ejército japonés, con una rápida serie de victorias sobre Rusia, asombró al mundo.<br> 
            La guerra finalizó con la caída del puerto ruso de Arthur (Lushun en China) de mano de la armada japonesa.<br>
<br>
La historia de este anime comienza cuando el ejército japonés se prepara para atacar el Puerto Arthur, estableciendo un campo de entrenamiento (llamado Tendai Genjo Gakuin) formado por pilotos femeninas en Hokkaido.<br> 
Makai Shintaro. Un antiguo diplomático, que una vez residió en Rusia, es elegido para supervisar el entrenamiento.<br> 
Seis chicas (Sanada Momen, Honda Sarasamu, Katou Asa, Fukushima Kinu, Kuroda Rinzu y Ichijouji Sumi) son asignadas para aplastar al enemigo.<br> 
El sentido como profesor de Umakai Shintaro le ayuda a guiarlas para completar esta misión secreta, misión que desconoce por completo.
        `,

        ficha: [
            "Titulo: Lime-iro Senkitan",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: Studio Hibari",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, mecha",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,65GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCcXwLWEAAsDoY?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/4fqj6bb" },
        ]
    },


       "ninja-cadets": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ninja Mono [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUCiZ8nWYAAuEZB?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ninja Mono",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCikmlWAAAk6_u?format=jpg&name=medium",

        sinopsis: `
            La historia se desarrolla en el Japón feudal, en el transcurso de una guerra entre dos clanes ninja: los Byakuro y los Kabusu.<br> 
            El clan Kabusu, con la esperanza de capturar a la princesa Byakuro, lanza un ataque nocturno a su castillo.<br> 
            Pero un ninja leal consigue evitar la tentativa de secuestro y huye junto a la princesa a una aldea, en la que la entrenará como ninja.<br>
<br>
Varios años después, seis prometedores estudiantes ninja, entre los que se encuentra la antigua princesa,<br> 
están a punto de pasar una prueba final para completar su entrenamiento: recuperar un pergamino sagrado del castillo Byakuro, ahora ocupado por los Kabusu.<br> 
Sus habilidades serán puestas a prueba cuando se encuentren con tres miembros de Kabusu, maestros en las artes oscuras.
        `,

        ficha: [
            "Titulo: Ninja Mono",
            "Año: 1996",
            "Formato: OVA",
            "Estudio de animación: AIC",
            "Demografía: Shōnen",
            "Género: Acentura, comedia, fantasía",
            "Duración: 30 min",
            "Capítulos: 2/2 por capítulo",
            "Resolución: 720x540p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 927,63MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCivF7XkAIfIND?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/9nLtUF" },
        ]
    },



       "cleopatra": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Cleopatra [Sub Español e Inglés] [1/1]",
        portada: "https://pbs.twimg.com/media/HUCmr8MXsAAq-7Z?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Cleopatra",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCmwW1WQAA2319?format=jpg&name=900x900",

        sinopsis: `
            En un futuro lejano, los terrícolas descubren el planeta alienígena de Pasatorine.<br> 
            Se sabe poco sobre este mundo, pero está claro que los terrícolas no son bienvenidos allí.<br> 
            No obstante, los habitantes de Pasatorine han puesto en marcha algo llamado el "Plan Cleopatra". <br>
            Intrigados por el hecho de que un planeta alienígena haya bautizado un plan con el nombre de una mujer de la Tierra,<br> 
            los militares deciden enviar las mentes de tres soldados al pasado para estudiar la vida de Cleopatra.<br>
<br>
El Reino de Egipto, gobernado por el borracho Ptolomeo, se ve amenazado por Julio César y el Imperio romano.<br> 
En un intento por salvar Egipto, Cleopatra, la hermana menor de Ptolomeo, decide someterse a un procedimiento que hace que su cuerpo resulte irresistible para César.<br>
Este queda prendado al instante y desea gobernar Egipto junto a Cleopatra, sin sospechar que ella planea asesinarlo en cuanto tenga la oportunidad.
        `,

        ficha: [
            "Titulo: Cleopatra",
            "Año: 1970",
            "Formato: Película",
            "Estudio de animación: Mushi Production",
            "Demografía: Seinen",
            "Género: Ciencia Ficción, romance, histórico, drama",
            "Duración: 112 min",
            "Capítulos: 1/1",
            "Resolución: 1920x832p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,0GB",
            "Audio: Japonés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCmnKLWIAA1x4b?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/rhs42z" },
        ]
    },


       "la-sirenita": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Andersen Douwa: Ningyohime [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUCxetHW0AAQO_1?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Andersen Douwa: Ningyohime",
        portadaBusqueda: "https://pbs.twimg.com/media/HUCxiuqXcAAIBF1?format=jpg&name=medium",

        sinopsis: `
            Marina, la sirena más hermosa de la familia real submarina, siente curiosidad por el mundo de los humanos.<br> 
            Un día, ve a un apuesto príncipe en un barco. De repente, se desata una tormenta que lo arroja al mar.<br> 
            Marina salva a su apuesto príncipe y lo guía hasta la orilla. <br>
            Marina se enamora profundamente y desea con desesperación convertirse en humana. A pesar de los peligros, está dispuesta a arriesgarlo todo por amor.<br>
        `,

        ficha: [
            "Titulo: Andersen Douwa: Ningyohime",
            "Año: 1975",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Fantasía, romance drama",
            "Duración: 68 min",
            "Capítulos: 1/1",
            "Resolución: 1920x804p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,73GB",
            "Audio: Español Latino, Castellano, Japonés e Inglés",
            "Subs: Español, Castellano e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUCxtsAXcAEMs8w?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/3ahAPY2" },
        ]
    },


       "shinkon-gattai-godannar!!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shinkon Gattai Godannar!! [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUD_IiOWMAA3EoD?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shinkon Gattai Godannar!!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUD--sMWAAADkL-?format=jpg&name=medium",

        sinopsis: `
            En el año 2042 hubo una gran batalla entre numerosos Super Robots y unas enormes criaturas sin identificar llamadas "Bestias Miméticas".<br>
<br>
En la batalla final entre el Super Robot japonés Godanner y el último jefe de las Bestias Miméticas, el piloto, Saruwatari Goh pierde a Mira Ackerman, quien era su compañera de combate y amante.<br> 
Pero a cambio, Goh rescata a una niña pequeña. Esa niña, de sólo doce años, es Aoi Anna.<br>
<br>
Cinco años más tarde, Goh se retira del frente de combate, y para olvidar la tragedia de Mira, decide casarse con Anna, que por entonces había recibido experto entrenamiento para pilotar un Robot. Los dos estaban enamorados.<br>
<br>
Sin embargo, en el día de la boda, reciben una llamada de emergencia. Goh se va de la boda a toda prisa, y Anna se queda conmocionada en su vestido de novia.<br> 
Sin embargo, ella no es el tipo de chica que se queda a esperar a que vuelva su marido...<br>
<br>
¿Podrán casarse algún día? ¿Y cuál será el destino de la Tierra?
        `,

        ficha: [
            "Titulo: Shinkon Gattai Godannar!!",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: OLM, AIC ASTA",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, mecha",
            "Duración: 24 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x360p y 704x396 (TV-RIP) (HARD-SUBS)",
            "Tamaño: 2,18GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUD_Ot-WEAAptXW?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/lfGzqe" },
        ]
    },


           "rescue-me!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Rescue Me! [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUGn8hTXsAIwfaG?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Rescue Me!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUGn3zkW8AQMt3U?format=png&name=900x900",

        sinopsis: `
            Masayuki Mizutani espera disfrutar de un tiempo a solas cuando sus padres se marchan a un viaje de negocios prolongado.<br> 
            Sin embargo, al llegar a casa, se encuentra con que una compañera de clase, Sayaka Shimizu, lo recibe en la puerta ¡vistiendo poco más que un delantal!<br> 
            Sayaka es una amiga de la familia a quien los padres de Masayuki pidieron que cuidara de él durante su ausencia; para cumplir esta misión, ella se ha entregado por completo: en cuerpo y alma.<br>
<br>
Pero cuando otras chicas intentan acercarse a Masayuki y a su recién estrenada libertad, Sayaka jura hacer lo que haga falta para quedárselo solo para ella.
        `,

        ficha: [
            "Titulo: Rescue Me!",
            "Año: 2013",
            "Formato: OVA",
            "Estudio de animación: Hoods Entertainment",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, harem",
            "Duración: 27 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (BD-RIP) (HARD-SUBS)",
            "Tamaño: 649MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUGoDo9WMAEAlYS?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/vbiqIx" },
        ]
    },


           "ufo-robo-grendizer-tai-great-mazinger": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "UFO Robo Grendizer tai Great Mazinger [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUGuMRbXgAENTBF?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "UFO Robo Grendizer tai Great Mazinger",
        portadaBusqueda: "https://pbs.twimg.com/media/HUGuQYoWkAAm6ov?format=jpg&name=small",

        sinopsis: `
            Unos invasores alienígenas se apoderan de Great Mazinger, que se encontraba a la entrada de un museo junto a Mazinger Z como símbolo de paz.<br> 
            Grendizer combate a los malvados invasores y logra recuperar a Great Mazinger.<br>
<br>
Cuando el Imperio de Vega envía a un nuevo general para supervisar la conquista de la Tierra, este captura rápidamente a Koji Kabuto y,<br> 
tras averiguar la existencia de Great Mazinger durante el interrogatorio, se apodera de él en el museo donde se conservaba como símbolo de paz.<br>
<br>
Ahora depende de Duke Fleed, a los mandos de Grendizer, evitar que el antiguo defensor de la humanidad se convierta en su destructor.
        `,

        ficha: [
            "Titulo: UFO Robo Grendizer tai Great Mazinger",
            "Año: 1976",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōnen",
            "Género: Acción, mecha, ciencia ficción",
            "Duración: 24 min",
            "Capítulos: 1/1",
            "Resolución: 1920x780p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,41GB",
            "Audio: Español Latino, Castellano y Japonés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUGuVijWIAASqSr?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/AwYzzR" },
        ]
    },


           "heat-guy-j": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Heat Guy J [Tri Audio] [25/25]",
        portada: "https://pbs.twimg.com/media/HUGztLpXkAAursJ?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Heat Guy J",
        portadaBusqueda: "https://pbs.twimg.com/media/HUGzl0dXQAAMa89?format=jpg&name=medium",

        sinopsis: `
            En la ciudad de Judoh, el Servicio de Operaciones Especiales intenta atrapar por todos los medios a la organización criminal Vampiro, liderada por Claire Leonelli.<br> 
            Los agentes Daisuke Aurora y el androide J unirán sus fuerzas para atrapar a la organización, quien se está apoderando del control de la ciudad.<br> 
            Sin embargo, los tentáculos de Claire y sus secuaces son más largos de lo que nuestros protagonistas puedan.<br>
        `,

        ficha: [
            "Titulo: Heat Guy J",
            "Año: 2002",
            "Formato: Serie TV",
            "Estudio de animación: Satelight",
            "Demografía: Seinen",
            "Género: Acción, mecha, ciencia ficción",
            "Duración: 24 min por capítulo",
            "Capítulos: 25/25 (+1 Especial)",
            "Resolución: 720x384p (DVD-RIP)",
            "Tamaño: 2,03GB",
            "Audio: Castellano",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUGzgIAWkAAchxN?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/kGo7MTR" },
        ]
    },



           "boku-no-marie": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Boku no Marie [Sub Español e Inglés] [3/3]",
        portada: "https://pbs.twimg.com/media/HUHDLIOWYAAR-Xz?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Boku no Marie",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHC40iW0AAKGRi?format=jpg&name=900x900",

        sinopsis: `
            En el año 2042 hubo una gran batalla entre numerosos Super Robots y unas enormes criaturas sin identificar llamadas "Bestias Miméticas".<br>
<br>
En la batalla final entre el Super Robot japonés Godanner y el último jefe de las Bestias Miméticas, el piloto, Saruwatari Goh pierde a Mira Ackerman, quien era su compañera de combate y amante.<br> 
Pero a cambio, Goh rescata a una niña pequeña. Esa niña, de sólo doce años, es Aoi Anna.<br>
<br>
Cinco años más tarde, Goh se retira del frente de combate, y para olvidar la tragedia de Mira, decide casarse con Anna, que por entonces había recibido experto entrenamiento para pilotar un Robot. Los dos estaban enamorados.<br>
<br>
Sin embargo, en el día de la boda, reciben una llamada de emergencia. Goh se va de la boda a toda prisa, y Anna se queda conmocionada en su vestido de novia.<br> 
Sin embargo, ella no es el tipo de chica que se queda a esperar a que vuelva su marido...<br>
<br>
¿Podrán casarse algún día? ¿Y cuál será el destino de la Tierra?
        `,

        ficha: [
            "Titulo: Boku no Marie",
            "Año: 1996",
            "Formato: OVA",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Seinen",
            "Género: Comedia, romance, ecchi",
            "Duración: 28 min por capítulo",
            "Capítulos: 3/3",
            "Resolución: 1430x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,95GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHDdQQW4AAVTKr?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/0yBrqz" },
        ]
    },


           "virus-buster-serge": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Virus: Virus Buster Serge [Castellano] [12/12]",
        portada: "https://pbs.twimg.com/media/HUHHlOSXEAAKoNG?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Virus: Virus Buster Serge",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHHopiXoAAeEJa?format=jpg&name=medium",

        sinopsis: `
            Neo Hong Kong 2097. La ingeniería genética y la cibernética avanzada han fusionado con éxito a hombre y máquina.<br> 
            Pero junto a esta nueva tecnología, la humanidad se enfrenta a una nueva amenaza maligna…el Virus.<br> 
            Humanos mejorados artificialmente y superordenadores inteligentes operan como uno solo utilizando software biológico.<br> 
            Pero la misma tecnología que ha permitido fusionarse a hombre y máquina los ha hecho a ambos susceptibles a virus digitales capaces de controlar a sus anfitriones.<br> 
            La última línea de defensa contra esta peligrosa amenaza es una fuerza de choque de élite conocida como S.T.A.N.D.<br> 
            Equipados con el más actualizado equipamiento de combate cibernético, tan sólo este equipo especial al servicio de la ley puede ocuparse de las máquinas de guerra infectadas por los virus.<br> 
            Cuando un misterioso extraño conocido como Serge entra en escena y demuestra una habilidad de combate única, es invitado a unirse al equipo.<br> 
            ¿Pero cuál es el misterio oculto tras la excepcional fuerza y destreza de Serge y qué oscuro secreto oculta su pasado?

        `,

        ficha: [
            "Titulo: Virus: Virus Buster Serge",
            "Año: 1997",
            "Formato: Serie TV",
            "Estudio de animación: Plum",
            "Demografía: Seinen",
            "Género: Ciencia ficción, acción, mecha",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 1,25GB",
            "Audio: Castellano",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHHBvUWUAAVIk7?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/eCu14c" },
        ]
    },


               "_summer": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "_Summer [Sub Español e Inglés] [2/2]",
        portada: "https://pbs.twimg.com/media/HUHRag2WAAAhveO?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "_Summer",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHRTJ9W4AAS19f?format=png&name=small",

        sinopsis: `
            "¿Hay alguna chica que ames?"<br>
<br>
Con esta palabra que le preguntó su amigo durante la excursión escolar, el protagonista, Kaizu Takumi, comienza a ser consciente de su interés por el sexo opuesto. <br>
Por supuesto, hay chicas a su alrededor, por ejemplo, su amiga de la infancia, Hatano Konami, su compañera de clase, Ebizuka Shino, un ídolo de la escuela, Shimazu Kakana, etc.<br> 
Sin embargo, él mismo no se ha dado cuenta de sus sentimientos hasta que su amigo le pregunta. <br>
Se pone ansioso al ver a su amigo intentar encontrar a su novia, y decide buscar una amiga durante el último verano de su vida en la escuela secundaria.

        `,

        ficha: [
            "Titulo: _Summer",
            "Año: 2006",
            "Formato: OVA",
            "Estudio de animación: Rikuentai",
            "Demografía: Seinen",
            "Género: Drama, romance, harem",
            "Duración: 24 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 716x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 393MB",
            "Audio: Japonés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHRpmGWwAA0yO6?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/moG50E" },
        ]
    },


      "_summer-specials": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "_Summer Specials [Sub Español e Inglés] [2/2]",
        portada: "https://pbs.twimg.com/media/HUHSwPGWoAAKdiq?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "_Summer Specials",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHSznfXsAAjFMD?format=jpg&name=large",

        sinopsis: `
            Cortos especiales protagonizados por los personajes de la serie principal.

        `,

        ficha: [
            "Titulo: _Summer Specials",
            "Año: 2006",
            "Formato: Especial",
            "Estudio de animación: Rikuentai",
            "Demografía: Seinen",
            "Género: Drama, romance, harem",
            "Duración: 4 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 716x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 57,7MB",
            "Audio: Japonés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHS7hDWAAAy45_?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/5UGmof" },
        ]
    },



          "doukyuusei": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Doukyuusei [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUHbfWGWcAA2P9F?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Doukyuusei",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHbcTrWgAAsHn9?format=jpg&name=medium",

        sinopsis: `
            Hikaru Kusakabe, un joven de carácter inquieto y despreocupado que toca la guitarra en un grupo de rock y no se muestra muy acongojado acerca de su futuro,<br> 
            y Rihito Sajou, un estudiante modelo y sombrío que no parece encajar del todo en el instituto, son compañeros de instituto que no tienen absolutamente nada en común.<br> 
 Pero un día, Kusakabe se da cuenta de que Sajou no canta en los ensayos del coro debido a su falta de oído musical, por lo que se ofrece a sí mismo para darle lecciones de música.<br>
<br>
Entre refrescos compartidos bajo el sol de verano, nace entre ellos un amor de adolescencia que crecerá con el devenir de las estaciones.

        `,

        ficha: [
            "Titulo: Doukyuusei",
            "Año: 2016",
            "Formato: Película",
            "Estudio de animación: A-1 Pictures",
            "Demografía: Josei",
            "Género: Romance, vida escolar, shonen-ai",
            "Duración: 60 min",
            "Capítulos: 1/1",
            "Resolución: 1920x816p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,07GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHbXJpW8AAY8Fp?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/xvSamy" },
        ]
    },



          "kuttsukiboshi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kuttsukiboshi [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUHjKxUXUAAlL51?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kuttsukiboshi",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHjFi_WcAAabSz?format=jpg&name=4096x4096",

        sinopsis: `
            Kiiko es una muchacha normal excepto por su secreto: es capaz de mover objetos con la mente.<br> 
            Cuando una nueva estudiante llamada Aaya se acerca a ella, Kiiko comienza a desarrollar ciertos sentimientos hacia ella. Poco después se embarcan en una relación romántica.<br> 
            Y aunque todo parezca ir bien, Kiiko no sabe que Aaya tiene otro secreto, uno que podría arruinar los sentimientos de Kiiko y su confianza en Aaya.

        `,

        ficha: [
            "Titulo: Kuttsukiboshi",
            "Año: 201O",
            "Formato: OVA",
            "Estudio de animación: Primastea",
            "Demografía: Seinen",
            "Género: Romance, Ecchi, Vida Escolar, Yuri",
            "Duración: 22 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 396,15MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHjQ81WYAAVDBS?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/uZelDf" },
        ]
    },


          "renkin-san-kyuu-magical?-pokaan": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Renkin San-kyuu Magical? Pokaan [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUHtt67XsAE65pE?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Renkin San-kyuu Magical? Pokaan",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHuCNSX0AAAmnE?format=jpg&name=4096x4096",

        sinopsis: `
            Cuatro princesas del mundo de las tinieblas llegan al mundo de los humanos: Uma (hechicera), Pachira (vampiresa), Liru (mujer lobo) y Aiko (androide).<br> 
            A partir de entonces vivirán múltiples aventuras mientras se acostumbran al mundo de los humanos.

        `,

        ficha: [
            "Titulo: Renkin San-kyuu Magical? Pokaan",
            "Año: 2006",
            "Formato: Serie TV",
            "Estudio de animación: Remic",
            "Demografía: Seinen",
            "Género: Comedia, Ecchi, fantasía",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 800x608p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,02GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHuKRyXYAA8GG-?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/x2T21PV" },
        ]
    },



              "renkin-san-kyuu-magical?-pokaan-specials": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Renkin San-kyuu Magical? Pokaan Specials [Sub Español] [3/3]",
        portada: "https://pbs.twimg.com/media/HUHtt67XsAE65pE?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Renkin San-kyuu Magical? Pokaan Specials",
        portadaBusqueda: "https://pbs.twimg.com/media/HUHu454XcAEVLCC?format=jpg&name=900x900",

        sinopsis: `
            Especiales del DVD.

        `,

        ficha: [
            "Titulo: Renkin San-kyuu Magical? Pokaan Specials",
            "Año: 2006",
            "Formato: Especial",
            "Estudio de animación: Remic",
            "Demografía: Seinen",
            "Género: Comedia, Ecchi, fantasía",
            "Duración: 13 min por capítulo",
            "Capítulos: 3/3",
            "Resolución: 800x608p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 294MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUHuzZGWoAAoGgT?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/ic04zL" },
        ]
    },



      "asobi-ni-iku-yo!-asobi-ni-oide": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Asobi ni Iku yo!: Asobi ni Oide [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUH2CtdXwAEgBIW?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Asobi ni Iku yo!: Asobi ni Oide",
        portadaBusqueda: "https://pbs.twimg.com/media/HUH1y08XcAAbPdq?format=jpg&name=4096x4096",

        sinopsis: `
            La nueva misión de Eris, en esta divertida OVA, será aprender cosas sobre los juegos de la Tierra, entre esas cosas, naturalmente, cómo jugar a esos juegos.<br>
Sin embargo, las prendas de vestir tomarán una importancia muy relevante a la hora de hacer las apuestas.

        `,

        ficha: [
            "Titulo: Asobi ni Iku yo!: Asobi ni Oide",
            "Año: 2011",
            "Formato: OVA",
            "Estudio de animación: AIC PLUS+",
            "Demografía: Seinen",
            "Género: Comedia, Ecchi, ciencia ficción",
            "Duración: 28 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (BD-RIP) (HARD-SUBS)",
            "Tamaño: 800,37MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUH2ToCXIAAHeke?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/4ia4o4J" },
        ]
    },


            "kizuoibito": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kizuoibito [Sub Español] [5/5]",
        portada: "https://pbs.twimg.com/media/HUIN9J0WYAAGllx?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kizuoibito",
        portadaBusqueda: "https://pbs.twimg.com/media/HUIOA3LWIAAYjaN?format=jpg&name=small",

        sinopsis: `
            Keisuke Ibaraki no es el tipo de hombre con el que se juega y la compañía pornográfica, GPX, comete un grave error al secuestrarlo junto a su novia,<br> 
            obligarlos a cometer actos atroces y luego hacer que ella se suicide.<br>
Keisuke sobrevive y jura venganza, y no se detendrá ante nada hasta reivindicar la memoria de su novia muerta.<br>
Yuko Kusaka, periodista japonesa, quien busca alguna historia que le otorgue gran reconocimiento, viaja a Brasil para investigar sobre la fiebre del oro.<br> 
En Brasil, comenzaron a circular rumores de que en la selva amazónica hay un misterioso buscador de oro, un japonés llamado Rio Baraki, también conocido como el demonio de cabello blanco.

        `,

        ficha: [
            "Titulo: Kizuoibito",
            "Año: 1986",
            "Formato: OVA",
            "Estudio de animación: Magic Bus",
            "Demografía: Seinen",
            "Género: Acción, ecchi",
            "Duración: 35 min por capítulo",
            "Capítulos: 5/5",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,27GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUIN29MWIAADx5g?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/XF8ild" },
        ]
    },


            "kaitouranma-the-animation": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kaitouranma The Animation [Dual Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/HUIRjDzWYAAMLXm?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kaitouranma The Animation",
        portadaBusqueda: "https://pbs.twimg.com/media/HUIRlCPXcAA1WMo?format=png&name=900x900",

        sinopsis: `
            El joven discípulo de una escuela de Samuráis aliado al Shogun ha de enfrentarse a una Escuela opositora al régimen que ha robado una espada mística.

        `,

        ficha: [
            "Titulo: Kaitouranma The Animation",
            "Año: 1999",
            "Formato: OVA",
            "Estudio de animación: AIC",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, aventura",
            "Duración: 28 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 712x476p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 649,57MB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUISNHDXQAA_Wp7?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/KywYBRt" },
        ]
    },



            "mahoromatic-automatic-maiden": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mahoromatic: Automatic Maiden [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUIWnLvXwAAwzcD?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mahoromatic: Automatic Maiden",
        portadaBusqueda: "https://pbs.twimg.com/media/HUIWk_oWwAA5YK5?format=jpg&name=large",

        sinopsis: `
            Suguru, un despreocupado niño de 14 años es huérfano y vive solo en una mansión, por lo tanto su casa es un lo más parecido a un estercolero,<br> 
            por eso mismo decide contratar una asistenta para volver a vivir en en una pulcritd decente, ella será Mahoro, un antiguo androide de combate de Vesper,<br> 
            que por voluntad propia se hizo criada, ya que la propia empresa que le creo decidió darle voluntad a hacer lo que quiera porque tras 12 años de existencia<br> 
            si continuaba luchando tendría 50 días de vida, mientras que si se dedicaba a otra cosa tendría aproximadamente 1 año de vida. Junto a los amigos de Suguru,<br> 
            su profesora, Mahoro, Slash (guardian protector de Mahoro) tendrán peripecias de lo mas insólitas, hasta que aparezca un miembro de Saint buscando venganza...

        `,

        ficha: [
            "Titulo: Mahoromatic: Automatic Maiden",
            "Año: 2001",
            "Formato: Serie TV",
            "Estudio de animación: Gainax, Shaft",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1024x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,99GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUIWhGXWcAAeRe4?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/v2yXZQH" },
        ]
    },


  "amaenaide-yo!!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Amaenaide yo!! [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUIjlR_XQAAAXQV?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Amaenaide yo!!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUInx72WsAAkHMz?format=jpg&name=900x900",

        sinopsis: `
            Satonake es un aprendiz que quiere llegar a ser un gran monje budista. 
            Con el propósito de avanzar en su aprendizaje, es enviado a Saienji para un entrenamiento riguroso... con 6 preciosas sacerdotisas de su misma edad.

Para muchos, esta situación podría parecer un paraíso, pero para él supone un sinfín de experiencias horribles: el cruel trato al que es sometido por sus compañeras, 
las terribles pruebas que tiene que superar para despertar sus poderes... 
En tales condiciones, ¿qué será lo que despierte en él: su poder para el budismo o su deseo sexual?

        `,

        ficha: [
            "Titulo: Amaenaide yo!!",
            "Año: 2005",
            "Formato: Serie TV",
            "Estudio de animación: Studio Deen",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, harem",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 848x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,0GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUIoiPZWwAAb5nX?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/jhn6XW" },
        ]
    },


  "amaenaide-yo!!-yasumanaide yo!!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Amaenaide yo!!: Yasumanaide yo!! [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUIjlR_XQAAAXQV?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Amaenaide yo!!: Yasumanaide yo!!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUInuqiXwAAf5yV?format=jpg&name=4096x4096",

        sinopsis: `
            Ikko y las chicas del templo budista Saienji participan en un concurso televisivo y ganan un viaje a una posada apartada. 
            Allí, Ikko se enfrenta al reto de no despertarse mientras todas las chicas están sonámbulas.

        `,

        ficha: [
            "Titulo: Amaenaide yo!!: Yasumanaide yo!!",
            "Año: 2005",
            "Formato: Especial",
            "Estudio de animación: Studio Deen",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, harem",
            "Duración: 23 min",
            "Capítulos: 1/1",
            "Resolución: 848x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 168MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUIobr_XAAA_lq5?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/IKOLjgC" },
        ]
    },


 "hand-maid-may": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hand Maid May [Tri Audio] [10/10]",
        portada: "https://pbs.twimg.com/media/HULVNEaXkAAnsSc?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hand Maid May",
        portadaBusqueda: "https://pbs.twimg.com/media/HULVSymWwAAtn16?format=jpg&name=medium",

        sinopsis: `
            El protagonista es Kazuya Saotome, un estudiante de 2º de electrónica aplicada de la Universidad politécnica de Ochanomizu amante de la construcción de robots. 
            Su objetivo es el de hacer realidad el llamado «proyecto Doraemon». 
            Un día, cuando acaba uno de sus exámenes, en el Campus se encuentra con Kōtarō Nanbara, amigo y rival desde su infancia, quien le ofrece un programa que supuestamente le permitirá acceder, de forma gratuita, a todos los archivos que Kazuya desee. 
            Éste lo acepta sin dudar, pero el verdadero propósito de dicho programa es informar a Kōtarō Nanbara de todos los adelantos que realice el ingenuo protagonista en la construcción de robots y de instalar un virus creado por Nanbara. 
            De esta manera, Kazuya nunca estaría técnicamente más adelantado que Nanbara. 
            Tras instalar el programa, se realiza una orden de compra por una muñeca-robot por error. 
            Inmediatamente después de ello, una extraña mensajera le entrega un paquete que contiene una preciosa Cyberdoll llamada May. 
            Desde ese momento, comenzarán las desventuras, enredos y líos amorosos de Kazuya y May.

        `,

        ficha: [
            "Titulo: Hand Maid May",
            "Año: 2000",
            "Formato: Serie TV",
            "Estudio de animación: TNK",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, harem",
            "Duración: 23 min por capítulo",
            "Capítulos: 10/10",
            "Resolución: 710x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,94GB",
            "Audio: Español, Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HULVJfqXIAAiGCg?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/D1P8rt" },
        ]
    },



 "hand-maid-may-akiramemasen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hand Maid May [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HULVPjBXIAAL1io?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hand Maid May: Akiramemasen",
        portadaBusqueda: "https://pbs.twimg.com/media/HULVVF8W0AAEv_Z?format=jpg&name=medium",

        sinopsis: `
            Hand Maid May: Akiramemasen es el episodio especial que sirve como cierre y continuación directa de las aventuras de la serie de televisión original. 
            En esta historia, la tranquila pero caótica vida de Kazuya Saotome vuelve a ponerse de cabeza cuando recibe un paquete misterioso enviado por Cyberdoll Mami que contiene cinco réplicas miniatura llamadas Chibi-Cyberdoll Mays. 
            Tras un inesperado accidente, la personalidad y la conciencia de la May original se fragmentan por completo, dividiéndose de forma aleatoria entre estas cinco pequeñas versiones, 
            por lo que cada una pasa a manifestar un rasgo o aspecto muy exagerado y único de su carácter. Mientras Kazuya intenta desesperadamente lidiar con el desastre en su apartamento y encontrar una forma de devolver a May a la normalidad, 
            la trama se complica con una simpática historia secundaria en la que Rena encuentra a un niño perdido en la calle y decide llevarlo a casa, 
            desatando una divertida serie de enredos domésticos llenos de comedia y la habitual perseverancia que define a los protagonistas.

        `,

        ficha: [
            "Titulo: Hand Maid May: Akiramemasen",
            "Año: 2001",
            "Formato: Especial",
            "Estudio de animación: Ashi Productions",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, harem",
            "Duración: 27 min",
            "Capítulos: 1/1",
            "Resolución: 710x476p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 686MB",
            "Audio: Español, Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HULaf1tW8AAaU-g?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/AmoU7s" },
        ]
    },


 "sono-ki-ni-sasete-yo-my-my-mai": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sono Ki ni Sasete yo: My My Mai [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUSBfFOX0AAQ0pH?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sono Ki ni Sasete yo: My My Mai",
        portadaBusqueda: "https://pbs.twimg.com/media/HUSBbaTW0AAbyPp?format=jpg&name=small",

        sinopsis: `
            Mai dirige una consultora y a menudo es la última esperanza de la gente con problemas. <br>
            Usará cualquier método necesario para realizar su trabajo.

        `,

        ficha: [
            "Titulo: Sono Ki ni Sasete yo: My My Mai",
            "Año: 1993",
            "Formato: OVA",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, fantasía",
            "Duración: 39 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,17GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUSBkykWIAAiwKV?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/jX7XR0" },
        ]
    },


"tenamonya-voyagers": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tenamonya Voyagers [Dual Audio] [4/4]",
        portada: "https://pbs.twimg.com/media/HUSGc4UWIAIuNCA?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tenamonya Voyagers",
        portadaBusqueda: "https://pbs.twimg.com/media/HUSGe0ZXoAAi58V?format=jpg&name=medium",

        sinopsis: `
            Las chicas de hoy son fuego: no hay distancia que no puedan vencer, no existe planeta en el que no deseen batallar,<br> 
            no hay calor infernal que las haga dudar de sus capacidades ni policía de Hiroshima ni mafia del espacio sideral que las subestime... son las Tenamonya Voyagers.<br>
<br>
¿Llegarán o no a la Tierra del encierro y de la persecución?

        `,

        ficha: [
            "Titulo: Tenamonya Voyagers",
            "Año: 1999",
            "Formato: OVA",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, mecha",
            "Duración: 28 min por capítulo",
            "Capítulos: 4/4",
            "Resolución: 714x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,58GB",
            "Audio: Japonés e Inglés",
            "Subs: Español, Ruso e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUSGhzlXsAEcxdB?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/UwLYcoc" },
        ]
    },



"yakumotatsu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yakumotatsu [Tri Audio] [2/2]",
        portada: "https://pbs.twimg.com/media/HUSRxNvXIAAIi1q?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yakumotatsu",
        portadaBusqueda: "https://pbs.twimg.com/media/HUSRzg8WAAALdJD?format=jpg&name=large",

        sinopsis: `
            Esta es la historia de dos jóvenes que están vinculados por una espada que puede romper almas.<br>
<br>
Todo empieza con Fuzuchi Kuraki, un tranquilo estudiante de secundaria bendecido con enormes poderes psíquicos <br>
y una espada antigua que tiene como objetivo buscar otros artefactos mágicos con la ayuda de Nanachi Takeo, un compañero de la escuela con poderes latentes.<br>
<br>
Tras cierto suceso, ambos se verán envueltos por la magia negra de Izumo y tendrán que afrontar un terrible destino.

        `,

        ficha: [
            "Titulo: Yakumotatsu",
            "Año: 1997",
            "Formato: OVA",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōjo",
            "Género: Aventura, horror, sobrenatural",
            "Duración: 29 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,03GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUSRua8WQAEe0rq?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/WujuJT" },
        ]
    },


"kiss-x-sis": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kiss x Sis [Sub Español y Catalán] [12/12]",
        portada: "https://pbs.twimg.com/media/HUSZSzNXwAA2Co0?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kiss x Sis",
        portadaBusqueda: "https://pbs.twimg.com/media/HUSZQDWXQAAxYYI?format=jpg&name=4096x4096",

        sinopsis: `
            Keita tiene dos hermanas gemelas que son mayores que él, Ako y Riko, pero como no tienen relación sanguínea, lo aman en forma lujuriosa.<br> 
            Después de algunos pormenores en la escuela, Ako y Riko finalmente le confiesan su amor.<br> 
            Keita odia la idea de verse más allá de una simple relación entre hermanos y hermanas, <br>
            pero mientras intenta entrar en la misma escuela que sus hermanas, poco a poco comienza a sentirse atraído por ellas.


        `,

        ficha: [
            "Titulo: Kiss x Sis",
            "Año: 2008",
            "Formato: OVA",
            "Estudio de animación: feel.",
            "Demografía: Seinen",
            "Género: Comedia, harem, echhi, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,15GB",
            "Audio: Japonés",
            "Subs: Español y Catalán",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUSZWfkXQAA1GUo?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/ombaXI" },
        ]
    },


"tobira-wo-akete": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tobira wo Akete [Dual Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUSdpSBXcAAYVC_?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tobira wo Akete",
        portadaBusqueda: "https://pbs.twimg.com/media/HUSdm1uWoAAjDo7?format=jpg&name=medium",

        sinopsis: `
            Una mujer con cuerpo despampanante que posee poderes de bruja y su "mejor amigo" que en realidad es su simp 
            y que tiene el poder de transformarse en un león son isekaizeados (transportados a otro mundo) a un mundo conocido como el "Reino Medio" 
            con la misión de liberar este extraño mundo de la opresión de un malvado general llamado Duran III.


        `,

        ficha: [
            "Titulo: Tobira wo Akete",
            "Año: 1986",
            "Formato: Película",
            "Estudio de animación: Magic Bus",
            "Demografía: Shōjo",
            "Género: Fantasía, aventura, ecchi",
            "Duración: 81 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,36GB",
            "Audio: Castellano y Japonés",
            "Subs: Español, Portugués e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUSdi1XWcAAX_OM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/sR7t7s" },
        ]
    },




"hajimete-no-gal": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hajimete No Gal [Sub Español] [10/10]",
        portada: "https://pbs.twimg.com/media/HUTAe__XYAAIoYy?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hajimete No Gal",
        portadaBusqueda: "https://pbs.twimg.com/media/HUTAYenXMAAsIqk?format=jpg&name=medium",

        sinopsis: `
            Tras una broma pesada de sus amigos pervertidos, Junichi Hashiba invita a salir a una chica popular (*gal*) en un intento por dejar de ser un virgen sin remedio. 
            Yukana Yame, la chica en cuestión, siente rechazo ante la actitud suplicante de Junichi; sin embargo, tras una serie de comentarios burlones, empieza a conectar con él 
            y termina aceptando su confesión, para gran sorpresa de él.

*Hajimete no Gal* sigue a Junichi mientras supera su falta de confianza y reprime sus impulsos sexuales, todo ello inmerso en una nueva vida escolar llena de chicas vivaces y un caos impredecible.


        `,

        ficha: [
            "Titulo: Hajimete No Gal",
            "Año: 2017",
            "Formato: Serie TV",
            "Estudio de animación: Funimation",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 23 min por capítulo",
            "Capítulos: 10/10",
            "Resolución: 1280x720p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 3,79GB",
            "Audio: Japonés",
            "Subs: Español Latino y Castello",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUTAiuOXEAAc5Zy?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G675N15MR/my-first-girlfriend-is-a-gal"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/nA5jP0X" },
        ]
    },


    "asa-made-jugyou-chu!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Asa made Jugyou Chu! [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUTOwFeWoAAv2nm?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Asa made Jugyou Chu!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUTOJ1iXsAAP0Jo?format=png&name=900x900",

        sinopsis: `
            La historia gira en torno a Yuuki Kagami, un chico que se inscribe en la academia de sus sueños como estudiante becado y es puesto en el dormitorio de las chicas, 
            donde los chicos están prohibidos, por error. Ante la posibilidad de tener que dejar la escuela, Yuuki tiene que vestirse como una chica en el dormitorio. 
            Ademas, termina compartiendo la habitación con la profesora Kakinozaka Ayane, que tiene que velar por él.


        `,

        ficha: [
            "Titulo: Asa made Jugyou Chu!",
            "Año: 2012",
            "Formato: OVA",
            "Estudio de animación: GoHands",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 29 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,19GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUTM1siW4AAy2ya?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/3Xh159" },
        ]
    },



       "sunabouzu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Desert Punk [Tri Audio] [24/24]",
        portada: "https://pbs.twimg.com/media/HUT2BPGXUAAx5R3?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Desert Punk",
        portadaBusqueda: "https://pbs.twimg.com/media/HUT13laWsAAY4s3?format=jpg&name=medium",

        sinopsis: `
            El Gran Desierto de Kanto es un territorio abrasador cubierto de arena y ruinas, el último vestigio de un Japón postapocalíptico. 
            Lo que alguna vez fue una sociedad floreciente ahora sobrevive aferrada a unas dunas implacables.
 
Para la mayoría, el desierto es solo miseria y resistencia diaria; sin embargo, para quienes han pasado demasiado tiempo bajo el sol de Kanto, 
también puede convertirse en el escenario perfecto para forjar una reputación y destacar entre el caos. 
Uno de ellos es el manitas enmascarado conocido como Sunabouzu, o Desert Punk, célebre por cumplir siempre sus encargos sin importar cuán cuestionables o costosos resulten. 
Ingenioso y cruel, se ha ganado fama como una amenaza temible para los habitantes del desierto. 
No obstante, Junko Asagiri, apodada la “zorra del desierto”, descubre que tras su imagen implacable se esconden debilidades muy humanas, 
especialmente su falta de autocontrol ante sus deseos. A través de sus desventuras en Kanto, se despliega un peculiar grupo de personajes entregados a la violencia absurda 
y la perversión, 
herederos de un mundo destruido por generaciones pasadas… y que no parecen haber aprendido nada de ello.


        `,

        ficha: [
            "Titulo: Sunabouzu",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: Gonzo",
            "Demografía: Seinen",
            "Género: Comedia, ecchi,post-Apocalíptico",
            "Duración: 24 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 640x480p (WEB-DL) (SOFT-SUBS)",
            "Tamaño: 10,29GB",
            "Audio: Castellano, Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUT7_x_XIAAbdZM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{ plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GR9P7MP06/desert-punk"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/GaPkgE" },
        ]
    },




       "chocotto-sister": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Chocotto Sister [Sub Español] [24/24]",
        portada: "https://pbs.twimg.com/media/HUT1p4RX0AA563V?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Chocotto Sister",
        portadaBusqueda: "https://pbs.twimg.com/media/HUT1z5FXsAA5o79?format=jpg&name=medium",

        sinopsis: `
            Haruma Kawagoe es hijo único. Por Navidad cuando era un niño pequeño, su madre perdió al bebé que iba a ser su hermana. 
            Esa noche, el pequeño Haruma se arrodilló y ofreció una inocente oración: "Por favor, haz que mi madre mejore otra vez, y por favor, dame una hermana pequeña". 
            Los años han pasado, y Haruma ha olvidado su oración, pero Papá Noel no... 
            Una Navidad, cuando Haruma menos lo espera, obtiene un inusual regalo: una hermana pequeña.


        `,

        ficha: [
            "Titulo: Chocotto Sister",
            "Año: 2006",
            "Formato: Serie TV",
            "Estudio de animación: Nomad",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, drama",
            "Duración: 23 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 888x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 4,08GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUT2ey-XgAAOfhO?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/kPBWjb" },
        ]
    },



       "asobi-ni-iku-yo!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Asobi ni Iku yo! [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUUd-WsW0AA2JCu?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Asobi ni Iku yo!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUUd0AZWQAAXOvv?format=jpg&name=large",

        sinopsis: `
            Un estudiante de lo más normal llamado Kio se ve sorprendido ante la aparición de una bella chica con orejas de gato que se presenta ante él como Eris, 
            y diciéndole que es una extraterreste... 
            Ella es perseguida por agencias secretas, y Kio decide ayudarla para que no la capturen.


        `,

        ficha: [
            "Titulo: Asobi ni Iku yo!",
            "Año: 2010",
            "Formato: Serie TV",
            "Estudio de animación: Funimation",
            "Demografía: Seinen",
            "Género: Comedia, ecchi",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,57GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUUdrB4WEAAlzmz?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G6WE417M6/cat-planet-cuties"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/4dZvz5" },
        ]
    },



       "shamanic-princess": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Shamanic Princess [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HUUmDfFXgAEkMcG?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Shamanic Princess",
        portadaBusqueda: "https://pbs.twimg.com/media/HUUmAdcWEAESrBP?format=jpg&name=large",

        sinopsis: `
            Nos situamos en el Mundo de los Guardianes, hogar de los magos. Tiara, nuestra protagonista, tiene una misión; 
            recuperar el robado Trono de Yord, el artefacto mágico más poderoso de todos. 
            La situación empeora cuando Tiara descubre que el Trono ha sido robado por su ex amante y entonces la situación se complica más de lo que en un principio podría parecer.


        `,

        ficha: [
            "Titulo: Shamanic Princess",
            "Año: 1996",
            "Formato: OVA",
            "Estudio de animación: Triangle Staff",
            "Demografía: Shōjo",
            "Género: Acción, fantasía, romance",
            "Duración: 28 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,58GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUW_NzgWcAAs_2m?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/vtR1LA" },
        ]
    },


       "chuu-bra!!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Chuu Bra!! [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUXE7roW8AAKUvG?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Chuu Bra!!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUXErMmWYAAWv9p?format=jpg&name=4096x4096",

        sinopsis: `
            Una joven sufre un terrible percance en su primer día de instituto con sus "bragas de adulta", debido a este incidente, 
            varios estudiantes entusiastas de las bragas y gayumbos junto con la joven deciden crear la "Sociedad de Apreciación de Bragas y Gayumbos", 
            para investigar las motivaciones de los diseñadores con sus diseños en bragas y gayumbos 
            y enseñar a la gente descarriada cómo vestir bragas y gayumbos de acuerdo a cada momento cotidiano de la vida.


        `,

        ficha: [
            "Titulo: Chuu Bra!!",
            "Año: 2010",
            "Formato: Serie TV",
            "Estudio de animación: Zexcs",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,88GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUXEaMOWEAAe3OT?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/7zEaNgQ" },
        ]
    },



           "009-1": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "009-1 [Tri Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUXGcx9WwAAION3?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "009-1",
        portadaBusqueda: "https://pbs.twimg.com/media/HUXGa0MXEAAtET4?format=jpg&name=small",

        sinopsis: `
            En un mundo alternativo, la Guerra Fría ha persistido durante 140 años y, como resultado de ello, el mundo está dividido en dos facciones: el bloque occidental-capitalista, liderado por Estados Unidos, y el bloque oriental-comunista, liderado por la Unión Soviética.

A causa de la prolongación de la Guerra Fría, la tensión entre las dos facciones, así como el arsenal de armas nucleares que poseen, va aumentando.

Mylene Hoffman es una mujer que se convierte en una espía para el bloque occidental, y, junto a otros 3 agentes, participa en diversas misiones emitidas por sus superiores.


        `,

        ficha: [
            "Titulo: 009-1",
            "Año: 2006",
            "Formato: Serie TV",
            "Estudio de animación: Ishimori Entertainment",
            "Demografía: Seinen",
            "Género: Acción, ecchi, mecha",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,74GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUXLS2KXkAAwhBR?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/O3f2fi" },
        ]
    },




           "009-1-R&B": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "009-1: R&B [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUXOWVjXMAAXSP7?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "009-1: R&B",
        portadaBusqueda: "https://pbs.twimg.com/media/HUXOCJhWUAA3mUW?format=jpg&name=4096x4096",

        sinopsis: `
           Mylene Hoffman, también conocida por el nombre en clave "009-1", es una hermosa espía cíborg. 
           Por órdenes de su superior, "Number Zero", se le asigna la misión de eliminar a un músico de jazz sospechoso de ser un agente doble. 
           Sin embargo, a medida que se acerca al músico, sus sospechas comienzan a disiparse poco a poco. 
           ¿Podrá completar la misión antes de enamorarse?


        `,

        ficha: [
            "Titulo: 009-1: R&B",
            "Año: 2007",
            "Formato: Especial",
            "Estudio de animación: Ishimori Entertainment",
            "Demografía: Seinen",
            "Género: Acción, ecchi, mecha",
            "Duración: 24 min",
            "Capítulos: 1/1",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 375MB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español, Ruso e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUXM5aBWAAA2yF7?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/v5drIy" },
        ]
    },


               "top-wo-nerae!-gunbuster": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Top wo Nerae! Gunbuster [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HUYl7u-WkAABR3o?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Top wo Nerae! Gunbuster",
        portadaBusqueda: "https://pbs.twimg.com/media/HUYnD_DW0AAAPwY?format=jpg&name=small",

        sinopsis: `
            La vida en la Tierra a principios del siglo XXI está llena de ventajas tras los últimos avances tecnológicos, y más tras el descubrimiento del viaje superlumínico a través de la Puerta de Tanhoizer. Pero los días de paz acabarán bruscamente después del ataque de una fuerza alienígena desconocida a la flota estelar terrestre situada en el Brazo de Perseo.

La destrucción de esa flota, junto a su nave insignia Luxion, comandada por el capitán Takaya será el prólogo de un ataque futuro. Por eso, las autoridades terrestres procederán a poner en marcha el plan de defensa denominado Buster Machine, que con la nueva nave de combate Exelion será la última esperanza de la humanidad.

De entre todos los pilotos que intentarán ser escogidos, encontraremos a Takaya Noriko, hija del capitán Takaya, que pretenderá vengar su muerte. Pero el camino hacia ese objetivo no será nada fácil.


        `,

        ficha: [
            "Titulo: Top wo Nerae! Gunbuster",
            "Año: 1988",
            "Formato: OVA",
            "Estudio de animación: Gainax",
            "Demografía: Seinen",
            "Género: Acción, ecchi, mecha",
            "Duración: 26 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,47GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUYop1VXEAA1zBa?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/WiFjC9x" },
        ]
    },



                   "top-wo-nerae!-kagaku-kouza": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Top wo Nerae! Kagaku Kouza [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HUYl0UfXQAACBz9?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Top wo Nerae! Kagaku Kouza",
        portadaBusqueda: "https://pbs.twimg.com/media/HUYmCyTWEAIntrt?format=jpg&name=small",

        sinopsis: `
            Las lecciones de ciencia son breves segmentos extra (*omake*) que aparecían originalmente en los dos primeros volúmenes de la edición inicial. 
            Cada cápsula dura alrededor de dos minutos y 
            está protagonizada por versiones *super deformed* de Noriko, Kazumi y el Entrenador, quienes explican diversos aspectos científicos de la serie.


        `,

        ficha: [
            "Titulo: Top wo Nerae! Kagaku Kouza",
            "Año: 1988",
            "Formato: Especial",
            "Estudio de animación: Gainax",
            "Demografía: Seinen",
            "Género: Acción, comedia, mecha",
            "Duración: 2 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 186MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUYrX3zXAAAzwyo?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/7ythCx" },
        ]
    },




                   "wanwan-sanjuushi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "D' Artacán y los tres Mosqueperros [Castellano] [26/26]",
        portada: "https://pbs.twimg.com/media/HUbUD6iWwAAaCOM?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "D' Artacán y los tres Mosqueperros",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbT7X1XcAAdnUg?format=jpg&name=large",

        sinopsis: `
            D´Artacan es un joven espadachín que viaja a París con la intención de ser un mosqueperro, un guardia real.

Allí se hará amigo de Portos, Dogos y Aramis, tres magníficos mosqueperros, conocidos por su valentía, y los cuatro lucharán contra el cardenal Richelieu y sus secuaces, 
que conspiran contra el rey de Francia para arrebatarle el poder, mientras D´Artacan hará lo posible para llamar la atención de Julieta, una doncella de la casa real.


        `,

        ficha: [
            "Titulo: Wanwan Sanjuushi",
            "Año: 1981",
            "Formato: Serie TV",
            "Estudio de animación: Nippon Animation",
            "Demografía: Kodomo",
            "Género: Aventura, histórico",
            "Duración: 24 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 4,32GB",
            "Audio: Castellano",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbT05wXoAE0Sg0?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Pluto Tv", url: "https://pluto.tv/latam/shows/dog-tanian-and-the-three-muskehounds/season/1/"}, {plataforma: "Youtube", url: "https://www.youtube.com/playlist?list=PL6R-pzwN8UB0ZrRehIJpKL-PNnajrpxRl"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/idCGkn3" },
        ]
    },


                       "juliet": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Juliet [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUbjKqUX0AAU1SF?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Juliet",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbi-i3WkAAHRR8?format=jpg&name=900x900",

        sinopsis: `
            Naruto y Anzu son hermanos que viven solos tras el asesinato de sus padres, pero no han quedado desamparados ya que han heredado una gran fortuna. 
            Sin embargo, a Naruto le preocupa que algo malo le pueda suceder a Anzu, por lo cual siempre la está vigilando sin darle un respiro; 
            no puede dar dos pasos fuera de la casa sin que su hermano le siga en todo momento.

Anzu, cansada de una vida llena de restricciones, desea vivir en completa libertad e independencia, y en su cumpleaños 16 escapa de casa tomando a su nuevo amigo, un gatito.


        `,

        ficha: [
            "Titulo: Juliet",
            "Año: 1998",
            "Formato: OVA",
            "Estudio de animación: Public & Basic",
            "Demografía: Seinen",
            "Género: Ecchi, romance",
            "Duración: 27 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 405,95MB",
            "Audio: Castellano, Japonés y Alemán",
            "Subs: Español, Ruso y Alemán",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbiruQWcAAzSuq?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/5AX1s1" },
        ]
    },



                   "iketeru-futari": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Iketeru Futari [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HUbbvuLXEAAj4xN?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Iketeru Futari",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbbyGNWMAA5D_3?format=png&name=900x900",

        sinopsis: `
            Saji Keisuke es un muchacho de 16 años que fantasea con las mujeres, en especial con Akira Koizumi, objeto de su amor. 
            Sin embargo Koizumi odia a Saji, al igual que a todos los hombres, hasta el punto de pegarle.
Aun así Saji no se rendirá en su objetivo principal: cortejar a Koizumi para que sea su novia.


        `,

        ficha: [
            "Titulo: Iketeru Futari",
            "Año: 1999",
            "Formato: Serie TV",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 8 min por capítulo",
            "Capítulos: 16/16",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 626,88MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbbsRSW8AEKAC-?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/PEDt1DW" },
        ]
    },



                   "eiken-eikenbu-yori-ai-wo-komete": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Eiken: Eikenbu yori Ai wo Komete [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUbfhzBWEAAob-9?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Eiken: Eikenbu yori Ai wo Komete",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbfdeiWMAAlEGy?format=jpg&name=medium",

        sinopsis: `
            La escuela privada Zasshono, con un total de 54000 estudiantes de todos los niveles preuniversitarios, desde los más elementales hasta el bachillerato superior, es un colosal centro de enseñanza. Dispone de una gran variedad de actividades culturales organizadas por sus clubs, 
            pero entre todos estos grupos hay uno cuyas actividades están envueltas por un halo de misterio, el Club Eiken, lo que provoca que sea mirado con suspicacia.


        `,

        ficha: [
            "Titulo: Eiken: Eikenbu yori Ai wo Komete",
            "Año: 2003",
            "Formato: OVA",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, vida escolar, harem",
            "Duración: 30 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 971,96MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbio7kXwAAy4d2?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/bsdiG1" },
        ]
    },

     "yotsunoha": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yotsunoha [Sub Español e Inglés] [2/2]",
        portada: "https://pbs.twimg.com/media/HUbr4uhXkAARDEQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yotsunoha",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbsz1hWAAExPT3?format=jpg&name=4096x4096",

        sinopsis: `
            Un grupo de amigos arman una cápsula del tiempo con el objetivo de conservar por siempre los recuerdos que los unen y la entierran bajo tierra.

Tres años después, durante una inesperada reunión, el grupo desentierra la cápsula únicamente para descubrir los secretos que se habían guardado entre ellos.



        `,

        ficha: [
            "Titulo: Yotsunoha",
            "Año: 2008",
            "Formato: OVA",
            "Estudio de animación: HAL Film Maker",
            "Demografía: Seinen",
            "Género: Romance, vida escolar",
            "Duración: 36 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 517,80MB",
            "Audio: Japonés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbs3keXUAA-Bor?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/YNwSku" },
        ]
    },


     "danna-ga-nani-wo-itteiru-ka-wakaranai-ken": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Danna ga Nani wo Itteiru ka Wakaranai Ken [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUbwZKVW8AAvfLc?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Danna ga Nani wo Itteiru ka Wakaranai Ken",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbwWwmXkAAnSBc?format=jpg&name=4096x4096",

        sinopsis: `
            La serie gira en torno a la vida de una pareja recién casada.
            Mientras que ella es una trabajadora oficinista, su marido es un otaco que desperdicia todo su tiempo viendo monas chinas.



        `,

        ficha: [
            "Titulo: Danna ga Nani wo Itteiru ka Wakaranai Ken",
            "Año: 2014",
            "Formato: Serie TV",
            "Estudio de animación: Seven",
            "Demografía: Seinen",
            "Género: Comedia, romance",
            "Duración: 3 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 695,67MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbwcWrXEAAyTeU?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G65VK1N76/i-cant-understand-what-my-husband-is-saying"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/GkPh8B" },
        ]
    },


     "tie-shan-gongzhu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tie Shan Gongzhu [Sub Español e Inglés] [1/1]",
        portada: "https://pbs.twimg.com/media/HUb5wP2XYAA8eHm?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tie Shan Gongzhu",
        portadaBusqueda: "https://pbs.twimg.com/media/HUbz95DWUAAdZXp?format=jpg&name=4096x4096",

        sinopsis: `
            La historia fue libremente adaptada de una historia corta del popular cuento tradicional chino "Viaje al Oeste". La Princesa del abanico de hierro es el personaje principal.

En concreto, la película enfoca el duelo entre el Rey Mono y una princesa vengativa, cuyo abanico es necesitado desesperadamente para apagar las llamas que rodean un pueblo campesino.



        `,

        ficha: [
            "Titulo: Tie Shan Gongzhu",
            "Año: 1941",
            "Formato: Película",
            "Estudio de animación: N/A",
            "Demografía: Kodomo",
            "Género: Acción, fantasía",
            "Duración: 73 min",
            "Capítulos: 1/1",
            "Resolución: 708x416p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,08GB",
            "Audio: Chino",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUbz56vWkAAZzIW?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/0lJP1s" },
        ]
    },


     "chocotan!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Chocotan! [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUb32g9XwAE7pJQ?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Chocotan!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUb3z0LWQAE4_qA?format=jpg&name=4096x4096",

        sinopsis: `
           Tras comer unas extrañas flores, Chocotan, un pequeño perro salchicha, puede hablar, así que no duda en apoyar a su dueña, Nao, en todo lo que hace.



        `,

        ficha: [
            "Titulo: Chocotan!",
            "Año: 2013",
            "Formato: Especial",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōjo",
            "Género: Comedia",
            "Duración: 10 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 163MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUb3t1cWQAESHhH?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/lAc7ElB" },
        ]
    },


         "blame!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Blame! [Sub Español] [6/6]",
        portada: "https://pbs.twimg.com/media/HUb8Q1nXYAAwdwz?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Blame!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUb8M_zXsAAYc9k?format=jpg&name=4096x4096",

        sinopsis: `
            La historia tiene lugar en una ciudad de la que se dice que tiene miles de niveles, un área abandonada donde llena de capas superpuestas.
             Es imposible distinguir el suelo del cielo, ni siquiera qué es arriba y qué abajo. 
             Puede que el propósito original de esta historia sea revelar los misterios ocultos en esta ciudad.

Kirii, el misterioso protagonista, vaga en busca de los "Genes de red terminales" que no han sido infectados.
 Ese es el deber de Kirii, una complicada meta en forma de búsqueda que básicamente supone el mayor misterio de esta historia. 
 Los seis episodios cuentan la historia de Cibo, que no fue hecha en el original:
Un disco tirado en las ruinas. Cibo comienza a descargar. ¿De quién será la memoria con la que acabará?



        `,

        ficha: [
            "Titulo: Blame!",
            "Año: 2003",
            "Formato: ONA",
            "Estudio de animación: Group TAC",
            "Demografía: Seinen",
            "Género: Acción, ciencia ficción, mecha",
            "Duración: 6 min por capítulo",
            "Capítulos: 6/6 (6x1)",
            "Resolución: 708x360p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 368,63MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUb9Ff0WcAAzJci?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/2KBHxM" },
        ]
    },


     "tenshi-ni-narumon!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Tenshi ni Narumon! [Español Latino y Japonés] [26/26]",
        portada: "https://pbs.twimg.com/media/HUcFA06WYAA_3cj?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Tenshi ni Narumon!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUcE-u-WEAA_jKC?format=jpg&name=medium",

        sinopsis: `
            Yuusuke era tan sólo un chico normal que iba al instituto. 
            Pero un día, la guapa (y futura ángel) Noelle cae (literalmente) en su vida, desnuda como un bebé e igual de inocente. 
            Antes de que pueda si quiera entender lo que ha pasado, Yuusuke es introducido en una extraña familia de seres del otro mundo que parecen salidos de un capítulo de la Familia Monster. 
            Papá es un monstruo tipo Frankenstein aficionado a la calistenia (un tipo de gimnasia que desarrolla la fuerza y la gracia de los movimientos). 
            Mamá es una mujer despampanante con una predilección por los objetos redondos (de verdad).
             Sara, la hermana mayor, es literalmente invisible; el hermano, Gabriel, es un vampiro adolescente con un problema de actitud y a la hermana mas pequeña, Ruka le encanta inventar cosas. 
             Y también está la abuela (y su familiar buitre), una hechicera de alto nivel que no ve con buenos ojos a Yuusuke.
Todo lo que quería Yuusuke era llamar la atención de la hermosísima Natsumi, pero ahora se encuentra con una aprendiz de ángel que le sigue a todas partes. 
Y también Noelle tiene a un guía en su camino para convertirse en ángel, el misterioso Michael (Miguel, o Kaeru-san).



        `,

        ficha: [
            "Titulo: Tenshi ni Narumon!",
            "Año: 1999",
            "Formato: Serie TV",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōnen",
            "Género: Romance, vida escolar, fantasía",
            "Duración: 23 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 4,91GB",
            "Audio: Español Latino y Japonés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUcE6ZAWcAAvyO8?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/2EIkWzx" },
        ]
    },


     "dengeki-oshioki-musume-gootaman-gootaman-tanjou-hen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Dengeki Oshioki Musume Gootaman: Gootaman Tanjou-hen [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUcICq5XMAABZXw?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Dengeki Oshioki Musume Gootaman: Gootaman Tanjou-hen",
        portadaBusqueda: "https://pbs.twimg.com/media/HUcIAkjX0AAxQmo?format=jpg&name=4096x4096",

        sinopsis: `
 Mari Amachi es una devota cristiana transferida a la Academia PR, escuela religiosa para todas las religiones del mundo con el objetivo de convertir
  a sus estudiantes en los próximos líderes religiosos. 
            Su amiga Saori es secuestrada por el culto Buda Negro; un grupo que desea eliminar la libertad de religión a la fuerza, lavándoles el cerebro. 
            Mari ruega ayuda a Dios, pero en lugar de eso Buda responde su llamado. Mari sólo aspira ayudar a su amiga y es transformada en la Chica del Trasero Castigador Gotaman. 
            Entre luchar con los malos, hacer un trato con Buda y llevar puesto un traje de escándalo, ¿podrá Mari soportar todo?



        `,

        ficha: [
            "Titulo: Dengeki Oshioki Musume Gootaman: Gootaman Tanjou-hen",
            "Año: 1994",
            "Formato: OVA",
            "Estudio de animación: animate Film, Studio Kikan",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, vida escolar, shojo-ai",
            "Duración: 45 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 347,71MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUcJYAuXoAAf2JO?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/bXULEfS" },
        ]
    },


     "dengeki-oshioki-musume-gootaman-r-ai-to-kanashimi-no-final-battle": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Dengeki Oshioki Musume Gootaman R: Ai to Kanashimi no Final Battle [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUcL1rbX0AAu8xD?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Dengeki Oshioki Musume Gootaman R: Ai to Kanashimi no Final Battle",
        portadaBusqueda: "https://pbs.twimg.com/media/HUcL3snXUAEB5fJ?format=png&name=small",

        sinopsis: `
En los últimos combates contra los Black Buddha, Mari Amachi se ve incapaz de ocultar su identidad secreta a las pocas personas que son importantes para ella. 
Su faceta de heroína que lucha por la libertad de religión estará más en peligro que nunca.


        `,

        ficha: [
            "Titulo: Dengeki Oshioki Musume Gootaman R: Ai to Kanashimi no Final Battle",
            "Año: 1994",
            "Formato: OVA",
            "Estudio de animación: Studio Kikan",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, vida escolar, shojo-ai",
            "Duración: 46 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 346,82MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUcL6HkXoAAMD-U?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/uUNMw9" },
        ]
    },


         "astarotte-no-omocha!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Astarotte no Omocha! [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUdnakbXIAANkfM?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Astarotte no Omocha!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUdnUiHWcAEdRvt?format=jpg&name=large",

        sinopsis: `
En el fantástico mundo medieval de Alfheimr, la princesa súcubo Astarotte Ygvar es la primera princesa del reino de Ygvar y acaba de alcanzar la edad de 10. 
Durante los años venideros necesitará tener un harén masculino, como todo joven súcubo, ya que para así mantener su cuerpo en buen estado y conservar su aspecto hermoso, 
deben consumir una sustancia sólo encontrada en los varones. 
Esta sustancia es un líquido llamado Sauzfryma (más conocida como semen). 
La princesa, sin embargo, tiene una gran aversión a los hombres, y sólo está de acuerdo con crear un harén si un varón humano se une. 
El problema es que nadie ha sido capaz de viajar entre Alfheimr y el mundo humano, Midgard, desde hace un milenio.


        `,

        ficha: [
            "Titulo: Astarotte no Omocha!",
            "Año: 2011",
            "Formato: Serie TV",
            "Estudio de animación: Diomedéa",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar, romance",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,13GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUdsR8tWwAAqSAK?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G6NQV5WQ6/astarottes-toy"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/0dLgmS" },
        ]
    },



         "astarotte-no-omocha!-ex": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Astarotte no Omocha! EX [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUdq-eKXYAAPspR?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Astarotte no Omocha! EX",
        portadaBusqueda: "https://pbs.twimg.com/media/HUdqmneWIAEppgn?format=jpg&name=medium",

        sinopsis: `
La OVA *Astarotte no Omocha* es una serie de tres historias cortas. En la primera, Lotte y Asuha buscan información para un proyecto escolar. 
La segunda parte narra los antecedentes de cómo Zelda se convirtió en la guardaespaldas de Lotte. 
La última de las tres es un *flashback* que muestra cómo la reina conoció a Naoya y cómo concibieron a Asuha diez años antes de los sucesos del anime.


        `,

        ficha: [
            "Titulo: Astarotte no Omocha! EX",
            "Año: 2011",
            "Formato: OVA",
            "Estudio de animación: Diomedéa",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar, romance",
            "Duración: 23 min",
            "Capítulos: 1/1",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 360,23MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUdsh1zW0AAZb1r?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/IePsgx" },
        ]
    },



         "aki-sora": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Aki-Sora [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUd7ePWWIAAH8At?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Aki-Sora",
        portadaBusqueda: "https://pbs.twimg.com/media/HUd7brYWwAA3LQm?format=jpg&name=medium",

        sinopsis: `
La historia gira alrededor de Aki y Sora Aoi, una pareja de hermanos que han compartido un vínculo íntimo desde la infancia. 
Al crecer, ambos se han dado cuenta de la verdadera profundidad del afecto que sienten uno por el otro, consumando su amor en secreto. 
Viven con su hermana gemela menor, Nami. Ella encuentra extraña la estrecha relación entre Aki y Sora, es por eso que durante algún tiempo intenta establecer una relación entre Sora y su mejor amiga, Kana Sumiya. 
A pesar de que Nami pretende una relación entre Sora y Kana, ella tiene un profundo interés en su amiga.


        `,

        ficha: [
            "Titulo: Aki-Sora",
            "Año: 2009",
            "Formato: OVA",
            "Estudio de animación: Hoods Entertainment",
            "Demografía: Seinen",
            "Género: Romance, ecchi, vida escolar, harem",
            "Duración: 22 min",
            "Capítulos: 1/1",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 302,29MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUd9bG4XkAAEyNY?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/z3cXlz" },
        ]
    },

        "aki-sora-yume-no-naka": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Aki-Sora: Yume no Naka [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUd7ePWWIAAH8At?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Aki-Sora: Yume no Naka",
        portadaBusqueda: "https://pbs.twimg.com/media/HUd8Dt2XUAAEGof?format=png&name=900x900",

        sinopsis: `
Los hermanos Aki y Sora Aoi mantienen una relación secreta desde que se confesaron sus sentimientos en un día lluvioso. 
Nami, la hermana gemela de Sora —sin saber que el corazón de él ya pertenece a otra persona—,
 decide inscribirlo en el Club de Investigación de Moda de la escuela con la intención de emparejarlo con su compañera de clase, Kana Sumiya.

Sin embargo, las acciones de Nami ocultan verdades dolorosas. 
Aunque sus motivos parecen los de una buena hermana que intenta ayudar a su hermano a conseguir novia, ella misma alberga sentimientos secretos y prohibidos.


        `,

        ficha: [
            "Titulo: Aki-Sora: Yume no Naka",
            "Año: 2010",
            "Formato: OVA",
            "Estudio de animación: Hoods Entertainment",
            "Demografía: Seinen",
            "Género: Romance, ecchi, vida escolar, harem",
            "Duración: 24 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 621,03MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUd94DJXEAAXEMT?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/jgbJvP" },
        ]
    },



       "ali-baba-to-40-hiki-no-touzoku": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Alí Babá y los 40 Ladrones [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUeBqvyWMAAF6YS?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Alí Babá y los 40 Ladrones",
        portadaBusqueda: "https://pbs.twimg.com/media/HUeBh8yXwAAXPJx?format=jpg&name=4096x4096",

        sinopsis: `
Un descendiente directo de Alí Babá, Alí Babá XXXIII, se encuentra en la más completa ruina, 
puesto que los tesoros heredados de sus antepasados han sido totalmente gastados en fiestas, pero nuestro amigo encuentra el tesoro más preciado,
 la famosa lámpara del genio, la cual, a partir de este momento le suministrará todos los deseos y placeres que desde hacía tiempo venía padeciendo.

Pero nos encontramos con el problema de que el genio de la lámpara no puede ver a los gatos, 
por lo cual Alí Babá XXXIII se ve en la necesidad de encarcelarlos en las mazmorras de su fabuloso castillo.


        `,

        ficha: [
            "Titulo: Ali Baba to 40-hiki no Touzoku",
            "Año: 1971",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Acción, fantasía, aventura",
            "Duración: 55 min",
            "Capítulos: 1/1",
            "Resolución: 692x408p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,18GB",
            "Audio: Español, Japonés, Ruso e Inglés",
            "Subs: Español, Portugués e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUeCWDyWAAAY8Uh?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/CMk4LRM" },
        ]
    },



    "anju-to-zushioumaru": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Las Aventuras de Robin [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUgrMZWWQAAKP1V?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Las Aventuras de Robin",
        portadaBusqueda: "https://pbs.twimg.com/media/HUgrJ4HWkAAcXal?format=jpg&name=medium",

        sinopsis: `
Japón, siglo XI. La familia de un honesto gobernador sufre después de que él es injustamente encarcelado por un disgustado funcionario de palacio. 
Escapando a la detención, la familia es atacada por bandidos y separada. La hija, Anju, y el hijo, Zushio, 
son vendidos como esclavos al señorío privado de Sansho el Administrador, que es un amo cruel. 
La madre de los niños es vendida como prostituta.


        `,

        ficha: [
            "Titulo: Anju to Zushioumaru",
            "Año: 1961",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Acción, fantasía, histórico",
            "Duración: 83 min",
            "Capítulos: 1/1",
            "Resolución: 716x368p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,62GB",
            "Audio: Español, Japonés e Italiano",
            "Subs: Español, Portugués e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUgrDsgXcAANUSz?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/a9kJh7u" },
        ]
    },



    "sekai-meisaku-douwa-mori-wa-ikiteiru": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Sekai Meisaku Douwa: Mori wa Ikiteiru [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUgvbImWEAAvZKr?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Sekai Meisaku Douwa: Mori wa Ikiteiru",
        portadaBusqueda: "https://pbs.twimg.com/media/HUgv91fWsAAjc9y?format=jpg&name=4096x4096",

        sinopsis: `
A la huérfana Anya le gustan los pájaros, conejos y ardillas, tiene un corazón amable y vive con una anciana que tiene una hija tacaña.

Cuando se acerca la Nochevieja, la anciana y la hija van a la ciudad para hacer compras vestidas elegantemente mientras que a Anya le toca recoger leña en el frío bosque, 
donde se encuentra a un soldado barbudo que se ofrece a ayudar a Anya pues se compadece de ella.

El soldado está en el bosque para conseguir un abeto para decorar el pasillo del palacio, cumpliendo una orden de la Reina, y Anya le enseña el mejor abeto del bosque en gratitud, 
uno que complacerá a la Reina muchísimo. Pero la egoísta Reina insistirá que quiere flores galanthus sobre la mesa para la fiesta del Año nuevo.


        `,

        ficha: [
            "Titulo: Sekai Meisaku Douwa: Mori wa Ikiteiru",
            "Año: 1980",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Drama, fantasía",
            "Duración: 63 min",
            "Capítulos: 1/1",
            "Resolución: 696x520p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,43GB",
            "Audio: Castellano, Español Latino, Gallego, Inglés, Francés, Ruso, Alemán, Japonés e Italiano",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUgwHt4XkAAL9WN?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/ocAwzJ" },
        ]
    },


            "ninin-ga-shinobuden": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ninin ga Shinobuden [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUhEYY4XUAAzUxP?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ninin ga Shinobuden",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhEaxfWIAEy3lR?format=jpg&name=large",

        sinopsis: `
Shinobu es una aprendiz de ninja que esta intentando aprobar un examen. Kaede es una chica normal que se encuentra estudiando. 
Sus caminos se cruzan cuando Shinobu intenta colarse en la habitación de Kaede y robar sus braguitas como parte del examen asignado por su maestro. 
Shinobu no es una ninja muy buena, y Kaede la pilla robando, deteniéndola poco tiempo después. 
Cuando Shinobu empieza a llorar por haber fallado en su cometido, Kaede decide prestarle su par de braguitas, 
dando lugar a una nueva amistad y a una vida llena de locas aventuras junto a su amigo Onsokomaru y los demás ninjas de la academia.


        `,

        ficha: [
            "Titulo: Ninin ga Shinobuden",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: ufotable",
            "Demografía: Shōnen",
            "Género: Comedia, parodia,",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 720x544p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,67GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUhEeNiXsAAdxkM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/tL26UA" },
        ]
    },


                "karigurashi-no-arrietty": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Arrietty y el Mundo de los Diminutos [Tri Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUhIJteWcAAfuMw?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Arrietty y el Mundo de los Diminutos",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhIHaKXgAEg-hv?format=jpg&name=4096x4096",

        sinopsis: `
En Koganei, Tokio occidental, se narra la historia de una familia de "diminutos", pequeños seres de apenas diez centímetros de estatura que viven en una casita oculta bajo las tablas del suelo de una mansión campestre.

Los diminutos tienen la norma de no dejarse ver nunca por los humanos. Sin embargo, su tranquila existencia cambia cuando la joven Arrietty, 
una audaz adolescente, es vista accidentalmente por Shou, un niño que se acaba de establecer en la casa debido a su delicada salud.

Entre ambos surgirá una fuerte amistad, pero a la vez la existencia de los diminutos se verá peligrosamente amenazada.


        `,

        ficha: [
            "Titulo: Karigurashi no Arrietty",
            "Año: 2010",
            "Formato: Película",
            "Estudio de animación: Studio Ghibli",
            "Demografía: Kodomo",
            "Género: Fantasía, drama",
            "Duración: 94 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1040p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 8,20GB",
            "Audio: Español Latino, Castellano, Japonés",
            "Subs: Español y Castellano"
        ],

        capturas: "https://pbs.twimg.com/media/HUhKsUWWQAAoxDm?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Netflix", url: "https://www.netflix.com/title/70216227"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Efzf1K" },
        ]
    },


      "tokidoki-bosotto-russia-go-de-dereru-tonari-no-alya-san": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Alya Sometimes Hides Her Feelings in Russian [Tri Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUhOPcmWcAAHITh?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Alya Sometimes Hides Her Feelings in Russian",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhORqqWsAARRmz?format=jpg&name=medium",

        sinopsis: `
La Academia Seirei es una prestigiosa escuela a la que asisten los mejores estudiantes de Japón. 
Alisa Mikhailovna "Alya" Kujo, de origen ruso y tesorera del consejo escolar, es conocida por su inteligencia, gran belleza y fría personalidad. 
Por contra, su desmotivado compañero de clase, Masachika Kuze, holgazanea durante el día y no parece mostrar ningún interés. 
Alya, irritada al principio, se siente cada vez más intrigada por Masachika y empieza a expresarle su afecto con frases en ruso, confiada en que no las entiende.
 Sin embargo, ella ignora su secreto: él comprende perfectamente el idioma, aunque se lo oculta. 
A medida que los dos pasan más tiempo juntos, su excéntrica relación pronto profundiza y ambos deberán aprender a manejar sus nuevos sentimientos.


        `,

        ficha: [
            "Titulo: Tokidoki Bosotto Russia-go de Dereru Tonari no Alya-san",
            "Año: 2024",
            "Formato: Serie TV",
            "Estudio de animación: Doga Kobo",
            "Demografía: Shōnen",
            "Género: Romance, comedia, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 17,85GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español, Castellano e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUhOLeOXAAAo_kx?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G1XHJV0XM/alya-sometimes-hides-her-feelings-in-russian"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/dzVsNm" },
        ]
    },



          "candy-candy": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Candy Candy [Español Latino] [115/115]",
        portada: "https://pbs.twimg.com/media/HUhTMfoXMAEU9tJ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Candy Candy",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhTPSKXoAAIlfC?format=jpg&name=900x900",

        sinopsis: `
Candy es una niña huérfana a la que le suelen ocurrir numerosas desgracias; abandonada de pequeña, no ha tenido suerte en los hogares de acogida y siempre se enamora sin ser correspondida. 
Una popular serie, que seguía la evolución de la desdichada Candy, desde su infancia en el orfanato hasta su adolescencia y madurez.


        `,

        ficha: [
            "Titulo: Candy Candy",
            "Año: 1976",
            "Formato: Serie TV",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Drama, romance",
            "Duración: 25 min por capítulo",
            "Capítulos: 115/115",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 16,19GB",
            "Audio: Español Latino"
        ],

        capturas: "https://pbs.twimg.com/media/HUhTS0bXMAAEmV0?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/3FriFPw" },
        ]
    },


         "choujikuu-seiki-orguss": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Choujikuu Seiki Orguss [Sub Español] [35/35]",
        portada: "https://pbs.twimg.com/media/HUhXxorXsAA4SZn?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Choujikuu Seiki Orguss",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhXsHHXEAAT2MZ?format=jpg&name=4096x4096",

        sinopsis: `
El año es 2062. El mundo está en guerra. Dos superpotencias chocan en el Elevador Orbital. 
Mucho más peligrosas que las armas atómicas, las armas biológicas, o armas químicas son las armas dimensionales, como la bomba de oscilación del espacio-tiempo.
 A pesar del tremendo poder de esta bomba, debe ser armada en el lugar por un equipo de ingenieros.
Desesperada, la Freedom Space Corps lanza una ofensiva para plantar una bomba de Oscilación Espacio-Tiempo para destruir el Elevador Orbital. 
Durante este ataque, los ingenieros se ven obligados a abortar la misión y destruir la bomba antes de que pueda ser debidamente armada. 
Enfurecido por la decisión de abortar y la sensación de que sus compañeros han muerto en vano, 
el temerario piloto de combate Kei Katsuragi activa al azar la bomba con repercusiones graves. 
Una explosión dimensional transporta a Kei y su nave Bronco 2 a otro mundo. 
Es perseguido por razones desconocidas por los militaristas chilam y ayudado por los emaan, gente como los gitanos.
 Ambas partes tienen algún interés desconocido en Kei refiriéndose a él como un "Tokuiten" ("Singularidad"). 
Durante una batalla el mecha de Kei se daña y luego de ser reconstruido este es rebautizado como Orguss.


        `,

        ficha: [
            "Titulo: Choujikuu Seiki Orguss",
            "Año: 1983",
            "Formato: Serie TV",
            "Estudio de animación: Tokyo Movie Shinsha",
            "Demografía: Seinen",
            "Género: Ciencia ficción, aventura, mecha",
            "Duración: 25 min por capítulo",
            "Capítulos: 35/35",
            "Resolución: 624x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 7,86GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUhXfYIXEAAWMyR?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GXJHM3G47/orguss"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/PqL2mpk" },
        ]
    },


         "touch": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Touch: Bateadores [Dual Audio] [101/101]",
        portada: "https://pbs.twimg.com/media/HUhfIaSXcAA-xtA?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Touch: Bateadores",
        portadaBusqueda: "https://pbs.twimg.com/media/HUhfPovW4AACAp5?format=jpg&name=4096x4096",

        sinopsis: `
Bateadores cuenta la historia de dos hermanos gemelos, César y Carlos. Éstos, a pesar de ser gemelos, son muy diferentes. 
César es serio, responsable y estudioso, y resulta irresistible a las chicas, al ser la estrella del equipo de béisbol, el Mei Sei, pero sobretodo es un gran amigo. 
Carlos, en cambio, es un chico rebelde y gandul, tan esporádico y natural que cae bien sin intentarlo, pero no es responsable y esto le trae muchos problemas. 
Desde pequeños ambos han disfrutado de la compañía de su vecina y amiga Bárbara, por la que los dos sienten una gran atracción


        `,

        ficha: [
            "Titulo: Touch",
            "Año: 1985",
            "Formato: Serie TV",
            "Estudio de animación: Group TAC",
            "Demografía: Shōnen",
            "Género: Deporte, romance, comedia, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 101/101",
            "Resolución: 960x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 20,86GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUhfXUTWkAAqAoO?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/OfmaFbm" },
        ]
    },


           "City Hunter": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "City Hunter [Dual Audio] [51/51]",
        portada: "https://pbs.twimg.com/media/HUh9QPuXYAECEpX?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "City Hunter",
        portadaBusqueda: "https://pbs.twimg.com/media/HUh9DFTXoAABxjt?format=jpg&name=large",

        sinopsis: `
Ryo Saeba es un detective privado un tanto salido, pero muy profesional en su trabajo.

Hace equipo con Kaori Makumura y juntos forman "City Hunter".
Para poder contratarlo, solo hay que dejar un mensaje con las letras XYZ en el tablón de anuncios de la estación de Shinjuku, y él se pondrá en contacto para resolver el caso.

Ryo tiene por costumbre aceptar solo casos de mujeres bonitas, lo cual le traerá más de un quebradero de cabeza.


        `,

        ficha: [
            "Titulo: City Hunter",
            "Año: 1987",
            "Formato: Serie TV",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Acción, comedia, misterio",
            "Duración: 24 min por capítulo",
            "Capítulos: 51/51",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 19,75GB",
            "Audio: Castellano y Japonés"
        ],

        capturas: "https://pbs.twimg.com/media/HUh8-mxXoAABhwU?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Lhxe1r" },
        ]
    },


             "burn-up!": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Burn Up! [Dual Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUiIIFVWoAA8Cn0?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Burn Up!",
        portadaBusqueda: "https://pbs.twimg.com/media/HUiIKXYW4AAYzHX?format=jpg&name=4096x4096",

        sinopsis: `
Los criminales están secuestrando a mujeres jóvenes que son usadas para la venta en el mercado de esclavas sexuales.

Maki, Reimi y Yuka son tres policías de tráfico que deciden ir de incógnito a un club de baile donde presuntamente 
han ocurrido muchos de esos secuestros para así poder atrapar al jefe de la mafia que está detrás de todo. 
Pero las cosas van mal y Yuka termina siendo secuestrada.


        `,

        ficha: [
            "Titulo: Burn Up!",
            "Año: 1991",
            "Formato: OVA",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Acción, comedia, ecchi",
            "Duración: 45 min",
            "Capítulos: 1/1",
            "Resolución: 696x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 799,74MB",
            "Audio: Japonés e Inglés",
            "Subs: Español, Francés e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUiINjQXQAAA-0_?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/feLA5Mz" },
        ]
    },


                "bastard!!-ankoku-no-hakaishin": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bastard!! Ankoku no Hakaishin [Dual Audio] [6/6]",
        portada: "https://pbs.twimg.com/media/HUiMK2oWUAAV-9z?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bastard!! Ankoku no Hakaishin",
        portadaBusqueda: "https://pbs.twimg.com/media/HUiMHc-WUAAG5_C?format=jpg&name=large",

        sinopsis: `
Los personajes de BASTARD! han olvidado la tecnología para sustituirla por la magia y las artes místicas. 
La historia gira en torno a cinco magos que tratan de reconstruir el mundo después de la desolación causada por el Dios de la Destrucción.

Conducidos por su líder "Dark Schneider", "Gara", "Arshes Nei", "Abigail" y "Kall Su" comienzan a conquistar reinos con la esperanza de convertirlos en el lugar utópico de los magos,
 aunque cada uno tiene su idea personal de cómo lograrlo. En cualquier caso, Dark Schneider es agresivo y muy temperamental,
  lo cual le lleva a meterse en líos allí por donde va. Cuando es atrapado por un grupo de clérigos y encerrado en el cuerpo de un bebé, deja al grupo sin un líder que les guíe.

Quince años después, los otros cuatro magos continúan su búsqueda, pero sus motivos han cambiado a despóticas ambiciones de dominar el mundo, 
y es Dark Schneider el encargado de mostrarles el error en el que se encontraban.


        `,

        ficha: [
            "Titulo: Bastard!! Ankoku no Hakaishin",
            "Año: 1992",
            "Formato: OVA",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Acción, aventura, gore, ecchi",
            "Duración: 28 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,75GB",
            "Audio: Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUiMDl8W8AAT6ZN?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/3dF63J" },
        ]
    },


                "bastard!!-2022-part1": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bastard!! Ankoku no Hakaishin (ONA) [Tri Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/HUiPPtvXUAAcY9V?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bastard!! Ankoku no Hakaishin (ONA)",
        portadaBusqueda: "https://pbs.twimg.com/media/HUiPNUzXYAAci-4?format=jpg&name=4096x4096",

        sinopsis: `
Yoko es la hija del Gran Sacerdote de Meta-licana y Lucer su hermano adoptivo, recogido cuando era un bebé por el Gran Sacerdote,
 ya que dentro de su cuerpo consiguió aprisionar al gran mago negro Dark Schneider, en el momento mismo en que éste había resucitado.. 
 Al estar en peligro inminente el reino de Meta-licana, 
Yoko se ve obligado a poner en marcha el conjuro secreto que le ha enseñado su padre, a fin de liberar a Dark Schneider y que éste luche contra los invasores.


        `,

        ficha: [
            "Titulo: Bastard!! Ankoku no Hakaishin (ONA)",
            "Año: 2022",
            "Formato: ONA",
            "Estudio de animación: LIDENFILMS",
            "Demografía: Seinen",
            "Género: Acción, aventura, gore, ecchi",
            "Duración: 23 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1920x1080p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 6,56GB",
            "Audio: Español Latino, Castellano y Japonés",
            "Subs: Español Latino y Castellano"
        ],

        capturas: "https://pbs.twimg.com/media/HUiPT-BXYAAdbIZ?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Netflix", url: "https://www.netflix.com/title/81281582"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/1lMqBEf" },
        ]
    },




                "boku-no-chikyuu-wo-mamotte": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Boku no Chikyuu wo Mamotte [Tri Audio] [6/6]",
        portada: "https://pbs.twimg.com/media/HUjcambXAAAiePl?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Boku no Chikyuu wo Mamotte",
        portadaBusqueda: "https://pbs.twimg.com/media/HUjcXiJXMAAi75K?format=jpg&name=large",

        sinopsis: `
Desde niña, las plantas y los animales siempre han querido a Sakaguchi Alice, una estudiante de secundaria japonesa. 
Su vecino de al lado, Rin, también la quiere. Aunque sólo tiene ocho años, está decidido a casarse con Alice algún día.

Los compañeros de Alice, Jinpachi e Issei, le cuentan que han estado compartiendo los mismos sueños desde que estaban en la secundaria. 
Las personas y los objetos en sus sueños siempre tienen los mismos nombres, y recuerdan detalles y conversaciones como si estuvieran despiertos. 
El escenario de los sueños es siempre la Luna, donde siete científicos de otro planeta observan y estudian la Tierra.

Alice tiene un sueño lunar, donde recuerda su vida en la Luna y su amor por Shion. Juntos los tres comienzan la búsqueda del resto de los siete científicos.


        `,

        ficha: [
            "Titulo: Boku no Chikyuu wo Mamotte",
            "Año: 1993",
            "Formato: OVA",
            "Estudio de animación: Producción IG",
            "Demografía: Shōjo",
            "Género: Drama, ciencia ficción, romance",
            "Duración: 30 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 700x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,12GB",
            "Audio: Japonés, Francés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUjcTxEXAAAkxhw?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/j2ZC9B" },
        ]
    },



                "Compiler": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Compiler [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUjgMHaXYAAHKyS?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Compiler",
        portadaBusqueda: "https://pbs.twimg.com/media/HUjgInWW0AA_MDZ?format=jpg&name=4096x4096",

        sinopsis: `
Cuando un mundo en dos dimensiones descubre la existencia de nuestro universo, envía un grupo de guapas Domni-Matrixes a nuestro mundo a prepararlo para la integración total.

Sin embargo, una vez liberadas de su aburrida y triste existencia, Compiler y Assembler rápidamente descubren que el cibersexo con una pareje de chicos es mucho más divertido que la conquista del mundo.

Ahora, mientras se relacionan con sus novios, Compiler y Assembler deben proteger la Tierra de ser borrada por sus creadores y un ejército de programas asesinos. Preparaos para ser borrados.


        `,

        ficha: [
            "Titulo: Compiler",
            "Año: 1994",
            "Formato: OVA",
            "Estudio de animación: animate Film",
            "Demografía: Seinen",
            "Género: Comedia, ciencia ficción, romance",
            "Duración: 30 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 724,08MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUjgSFzWAAArker?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/s3R3n1" },
        ]
    },


                    "bikini-warriors": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bikini Warriors [Sub Español y Catalán] [12/12]",
        portada: "https://pbs.twimg.com/media/HUjoX0xWEAAI-ki?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bikini Warriors",
        portadaBusqueda: "https://pbs.twimg.com/media/HUjoVpLWMAApAzP?format=jpg&name=medium",

        sinopsis: `
Un equipo de cuatro mujeres valientes - Luchadora (también hija de un guerrero legendario que salvó al país en el pasado), Paladín, Hechicera, y Elfa Oscura - 
aceptan la misión de salvar al mundo de la destrucción. Con el fin de lograr el objetivo tienen que negociar con los aldeanos 
y luchar contra numerosos monstruos con sus sexy y escasamente vestidos bikinis.<br>
<br>
Versión Hyper Sexy


        `,

        ficha: [
            "Titulo: Bikini Warriors",
            "Año: 2015",
            "Formato: Serie TV",
            "Estudio de animación: feel., PRA",
            "Demografía: Shōnen",
            "Género: Ecchi, comedia, fantasía",
            "Duración: 4 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 5,38GB",
            "Audio: Japonés",
            "Subs: Español y Catalán",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUjoOD7XYAAcAT_?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/gCDsMoK" },
        ]
    },


                    "bikini-warriors-special": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bikini Warriors Special [Sub Español y Catalán] [1/1]",
        portada: "https://pbs.twimg.com/media/HUjoX0xWEAAI-ki?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bikini Warriors Special",
        portadaBusqueda: "https://pbs.twimg.com/media/HUjq6DjWwAEmiDW?format=jpg&name=4096x4096",

        sinopsis: `
Capítulo inedito de la versión Blue-ray.<br>
<br>
Versión Hyper Sexy


        `,

        ficha: [
            "Titulo: Bikini Warriors Special",
            "Año: 2015",
            "Formato: Especial",
            "Estudio de animación: feel., PRA",
            "Demografía: Shōnen",
            "Género: Ecchi, comedia, fantasía",
            "Duración: 4 min por capítulo",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 378MB",
            "Audio: Japonés",
            "Subs: Español y Catalán",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUjrKqbXMAAjNMP?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/irGk3J" },
        ]
    },


                    "bikini-warriors-ova": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Bikini Warriors OVA [Sub Español y Catalán] [6/6]",
        portada: "https://pbs.twimg.com/media/HUjq_l3WwAE01Mq?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Bikini Warriors OVA",
        portadaBusqueda: "https://pbs.twimg.com/media/HUjt8KFWIAAoYKF?format=jpg&name=4096x4096",

        sinopsis: `
Las OVAs de Bikini Warriors amplían la comedia ecchi y las parodias de rol (RPG) de la serie principal con episodios especiales que incluyen a las cuatro heroínas originales 
(Fighter, Paladin, Mage y Dark Elf), 
además de nuevos personajes como Kunoichi, Valkyrie, Hunter, Cleric, Black Knight y Necromance<br>
<br>
Versión Hyper Sexy


        `,

        ficha: [
            "Titulo: Bikini Warriors OVA",
            "Año: 2016",
            "Formato: OVA",
            "Estudio de animación: feel., PRA",
            "Demografía: Shōnen",
            "Género: Ecchi, comedia, fantasía",
            "Duración: 4 min por capítulo",
            "Capítulos: 6/6",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,40GB",
            "Audio: Japonés",
            "Subs: Español y Catalán",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUjt3_KWYAAbSDj?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/5nSgNe" },
        ]
    },


                    "dennou-sentai-voogies-angel": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Dennou Sentai Voogie's★Angel [Dual Audio] [3/3]",
        portada: "https://pbs.twimg.com/media/HUmLNWiXIAAonDQ?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Dennou Sentai Voogie's★Angel",
        portadaBusqueda: "https://pbs.twimg.com/media/HUmLQffWQAAmNRh?format=jpg&name=4096x4096",

        sinopsis: `
Cien años después de que la Tierra es invadida por extraterrestres, los últimos rastros de la raza humana habitan en el submarino “Acuabase”.
 Un equipo de cinco mujeres cibernéticamente mejoradas se entrena con el propósito de llevar a cabo ataques de guerrilla contra las fuerzas ocupantes. 
 La última esperanza para la salvación de la Tierra es… Los Ángeles de Voogie.



        `,

        ficha: [
            "Titulo: Dennou Sentai Voogie's★Angel",
            "Año: 1997",
            "Formato: OVA",
            "Estudio de animación: J.C.Staff, Front Line",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, mecha",
            "Duración: 27 min por capítulo",
            "Capítulos: 3/3",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 935,36MB",
            "Audio: Japonés e Inglés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUmLUgaWUAAbTPU?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/opLvuk" },
        ]
    },


                    "dragon-half": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Dragon Half [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUmOkP2WEAE3fJi?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Dragon Half",
        portadaBusqueda: "https://pbs.twimg.com/media/HUmOhrAWwAAQZ7V?format=jpg&name=large",

        sinopsis: `
Mink es una bonita joven semi-dragón (mitad humana/mitad dragón) que tiene la mala suerte de enamorarse de un cantante guapo y famoso.
Mala, porque él es también un famoso cazador de dragones al que nada le gustaría más que colgar la cabeza de Mink de una pared. 
Su meta es encontrar una poción que la transforme en humana y hará cualquier cosa para conseguirlo.

Con mucha comedia y acción, esta serie narra las aventuras de Mink mientras busca la susodicha poción y es perseguida a la vez por el cazador de dragones.



        `,

        ficha: [
            "Titulo: Dragon Half",
            "Año: 1993",
            "Formato: OVA",
            "Estudio de animación: Production I.G",
            "Demografía: Shōnen",
            "Género: Aventura, ecchi, comedia",
            "Duración: 27 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 768x576p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 644,84MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUmPc6zXAAAm7hb?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/UCmLIJO" },
        ]
    },


                    "mahou-no-tenshi-creamy-mami": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mahou no Tenshi Creamy Mami [Dual Audio] [52/52]",
        portada: "https://pbs.twimg.com/media/HUmU3wDXwAAp6dJ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mahou no Tenshi Creamy Mami",
        portadaBusqueda: "https://pbs.twimg.com/media/HUmU6vKX0AAa5UY?format=jpg&name=large",

        sinopsis: `
Morisawa Yuu (Susana) es una muchacha de 9 años que vive en Creamy Ga Oka. Sus padres trabajan en una tienda de crepes.
 Un día en una carrera de coches apareció una nave mágica del cielo, con un pequeño personaje, Pinopino que le dio una varita mágica.
  Él dijo a Yuu que podría usarla por un año. La dejó a dos criaturas felinas, Nega y Poji, para ocuparse de Yuu. 
  La varita mágica hace que Yuu se transforme en la chica de 15 años Creamy Mami. 
Creamy aparece en un estudio de televisión en el cual comenzará a cantar una canción y acabará convirtiéndose en un ídolo para sus fans.


        `,

        ficha: [
            "Titulo: Mahou no Tenshi Creamy Mami",
            "Año: 1983",
            "Formato: Serie TV",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōjo",
            "Género: Comedia, romance, chica magica, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 52/52",
            "Resolución: 1440x1080p (WEB-RIP)",
            "Tamaño: 61,34GB",
            "Audio: Español Latino y Japonés"
        ],

        capturas: "https://pbs.twimg.com/media/HUmUsH_XIAA2pTi?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/4Eefei" },
        ]
    },


                    "danna-ga-nani-wo-itteiru-ka-wakaranai-ken-2-sure-me": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Danna ga Nani wo Itteiru ka Wakaranai Ken 2 Sure-me [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUn4FKoWMAA0Fxj?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Danna ga Nani wo Itteiru ka Wakaranai Ken 2 Sure-me",
        portadaBusqueda: "https://pbs.twimg.com/media/HUn4C_OXoAAvKgM?format=jpg&name=4096x4096",

        sinopsis: `
La pareja Tsunashi sigue siendo tan animada y peculiar como siempre. Hajime, un *otaku* recluido y acérrimo, y Kaoru, una empleada de oficina adicta al trabajo, 
continúan viéndose envueltos en situaciones hilarantes, fruto tanto de sus propias naturalezas excéntricas como del estrafalario grupo de amigos que los rodea.

Tras enterarse del embarazo de Kaoru, Hajime se esfuerza más que nunca por convertirse en un buen esposo y en un padre ejemplar. 
Por su parte, Kaoru reflexiona sobre su relación y recuerda todas las pruebas y dificultades que los han unido aún más.
 Ambos siguen dando lo mejor de sí mismos en su vida y en su matrimonio, todo ello en nombre de un amor duradero y desinteresado.


        `,

        ficha: [
            "Titulo: Danna ga Nani wo Itteiru ka Wakaranai Ken 2 Sure-me",
            "Año: 2015",
            "Formato: Serie TV",
            "Estudio de animación: Seven",
            "Demografía: Seinen",
            "Género: Comedia, romance",
            "Duración: 3 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,64GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUn4KDhW8AARUcy?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G65VK1N76/i-cant-understand-what-my-husband-is-saying"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/NIgYcKB" },
        ]
    },


  "mahou-no-angel-sweet-mint": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mahou no Angel Sweet Mint [Dual Audio] [47/47]",
        portada: "https://pbs.twimg.com/media/HUn7uMTXkAA_CB9?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mahou no Angel Sweet Mint",
        portadaBusqueda: "https://pbs.twimg.com/media/HUn7r3aXkAAg1Q9?format=jpg&name=4096x4096",

        sinopsis: `
Mint es una chica que resulta ser la princesa del mundo de los sueños y la magia. El medio ambiente natural de su mundo es un reflejo de los sueños de la gente en la Tierra. 
Ahora está en peligro, ya que la gente pierde la fe en sus sueños y deja que las tinieblas entren en sus corazones. 
El medio ambiente del mundo de Mint está comenzando a marchitarse y morir.
A los 12 años, después de una celebración de gala con su padre el Rey y su madre, ella acepta ir al mundo de los humanos para tratar de preservar las esperanzas y sueños de la gente, 
y demostrar que tiene las cualidades necesarias para ser una sabia gobernante. 
Su padre hace arreglos para que ella se quede con su hermana Herb, la tía de Mint, que tiene una tienda de regalos en la Tierra llamada "Happiness Shop".


        `,

        ficha: [
            "Titulo: Mahou no Angel Sweet Mint",
            "Año: 1990",
            "Formato: Serie TV",
            "Estudio de animación: Ashi Productions",
            "Demografía: Shōjo",
            "Género: Aventura, chica magica",
            "Duración: 23 min por capítulo",
            "Capítulos: 47/47",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 11,21GB",
            "Audio: Castellano y Japonés",
        ],

        capturas: "https://pbs.twimg.com/media/HUn7nLCXYAAi37s?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/vz5xd1" },
        ]
    },


                    "fumiko no-kokuhaku": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Fumiko no Kokuhaku [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUoY2UlXYAAdjqi?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Fumiko no Kokuhaku",
        portadaBusqueda: "https://pbs.twimg.com/media/HUoYz3mWMAAHccG?format=jpg&name=4096x4096",

        sinopsis: `
Fumiko es una chica tímida que está muy enamorada de Takashi, un chico que aspira a convertirse en beisbolista. 
Observa cómo declara su amor y las aventuras que le esperan.


        `,

        ficha: [
            "Titulo: Fumiko no Kokuhaku",
            "Año: 2009",
            "Formato: ONA",
            "Estudio de animación: Studio Colorido",
            "Demografía: Shōnen",
            "Género: Comedia, vida escolar",
            "Duración: 2 min",
            "Capítulos: 1/1",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 99,58MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUoY6IxWwAAa1Qo?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Youtube", url: "https://www.youtube.com/watch?v=O1CCoajol8I"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/zcAB2V" },
        ]
    },


                    "jigen-sengokushi-kuro-no-shishi-jinnai-hen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Jigen Sengokushi: Kuro no Shishi - Jinnai-hen [Dual Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUocFKYWsAAjg2u?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Jigen Sengokushi: Kuro no Shishi - Jinnai-hen",
        portadaBusqueda: "https://pbs.twimg.com/media/HUocCJWWkAA6n9z?format=jpg&name=4096x4096",

        sinopsis: `
El año es 1580, y Nobunaga Oda está trabajando para consolidar su poder sobre todas las provincias de Japón.

En su ejército se encuentran armas de un gran poder destructivo: ametralladoras, lásers, misiles, bombas y la más espantosa de todas, el asesino ninja "inmortal".

Después de destruir un fuerte, al único superviviente le asignan una misión imposible: vengar a sus compañeros y matar al ninja asesino, conocido como Ginnai Doma.



        `,

        ficha: [
            "Titulo: Jigen Sengokushi: Kuro no Shishi - Jinnai-hen",
            "Año: 1992",
            "Formato: OVA",
            "Estudio de animación: Tokyo Kids, Minami Machi Bugyousho",
            "Demografía: Shōnen",
            "Género: Acción, aventura, histórico",
            "Duración: 42 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 757,97MB",
            "Audio: Castellano y Japonés",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUob-cLWIAIU5Vu?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/XKJUxLC" },
        ]
    },



                   "elf-ban-kakyuusei-anata-dake-wo-mitsumete": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Elf-ban Kakyuusei: Anata dake wo Mitsumete... [Sub Español] [4/4]",
        portada: "https://pbs.twimg.com/media/HUohI1IWQAAYmIW?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Elf-ban Kakyuusei: Anata dake wo Mitsumete...",
        portadaBusqueda: "https://pbs.twimg.com/media/HUohEPpWoAEX6Xk?format=jpg&name=medium",

        sinopsis: `
Para Yuuki Mizuho, el verano es una etapa perfecta para encontrar un gran amor. 
Pero al llegar a casa se encuentra con que uno de sus compañeros, Tooru, se alojará con ella.
 ¿Qué pensarán sus compañeros de clase del hecho de que ellos vivan bajo el mismo techo?
Para su pequeño hermano esto es genial, pero para ella sólo significa problemas.

Mientras Tooru muestra que realmente es un chico agradable, los sentimientos de Mizuho despiertan al estar a su lado. 
¿Qué pasará si él llega a ser aquel que su corazón espera con ansias?


        `,

        ficha: [
            "Titulo: Elf-ban Kakyuusei: Anata dake wo Mitsumete...",
            "Año: 1997",
            "Formato: OVA",
            "Estudio de animación: PP Project",
            "Demografía: Seinen",
            "Género: Drama, ecchi, romance, harem",
            "Duración: 27 min por capítulo",
            "Capítulos: 4/4",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 1,05GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUohLq4WkAAU-jR?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/BDSa1U3" },
        ]
    },


                   "gokujo-gokurakuin-joshikou-ryou-monogatari": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Gokujo.: Gokurakuin Joshikou Ryou Monogatari [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUonlkwXwAAXKc6?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gokujo.: Gokurakuin Joshikou Ryou Monogatari",
        portadaBusqueda: "https://pbs.twimg.com/media/HUonjP-XAAAhvTb?format=jpg&name=4096x4096",

        sinopsis: `
Serie protagonizada por Akabane Aya, estudiante de un instituto privado muy segura de sí misma, que está muy buena y lo sabe.


        `,

        ficha: [
            "Titulo: Gokujo.: Gokurakuin Joshikou Ryou Monogatari",
            "Año: 2012",
            "Formato: Serie TV",
            "Estudio de animación: LMD",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar, shojo-ai",
            "Duración: 6 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1280x720p (HDTV-RIP) (SOFT-SUBS)",
            "Tamaño: 1,10GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUonfxUWoAAYVVU?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/NXNbC5M" },
        ]
    },



                       "girls-bravo-first-season": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Girls Bravo: First Season [Dual Audio] [11/11]",
        portada: "https://pbs.twimg.com/media/HUrr26hXUAEg8P8?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Girls Bravo: First Season",
        portadaBusqueda: "https://pbs.twimg.com/media/HUrryOJXkAAVibV?format=jpg&name=medium",

        sinopsis: `
Yukinari es un estudiante de instituto que siempre había sido rechazado por las chicas por ser de baja estatura, y al final acabó por ser "alérgico" a las mujeres, 
cuando las tocaba, era como si tocase una ortiga. 
Un día tras volver del instituto, se coló por el desagüe de la bañera y llegó a "Siren", un sitio en el que sólo había mujeres. 
Preocupado por su "alergia", intentó volver a la Tierra...

Miharu, una chica misteriosa que conoció Yukinari en "Siren", Kirie, amigo y compañero de Yukinari, Koyomi, una chica que sufre una "alergia" como la de Yukinari pero con los chicos, 
Tomoka, que parece una niña pequeña, y los ruidosos hermanos Fukuyama Kazuharu y Risa serán los compañeros de aventura de Yukinari en la estraña tierra de "Siren".


        `,

        ficha: [
            "Titulo: Girls Bravo: First Season",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: AIC Spirits",
            "Demografía: Shōnen",
            "Género: Romance, ecchi, harem, vida escolar",
            "Duración: 23 min por capítulo",
            "Capítulos: 11/11",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,27GB",
            "Audio: Castellano y Japonés",
            "Subs: Español",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUrr7ZqXkAEx387?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/G6VN7WW0R/girls-bravo"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/SpFdfFa" },
        ]
    },


                       "joshikousei-girls-high": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Joshikousei: Girl's High [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUrvnH5WoAA4bp8?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Joshikousei: Girl's High",
        portadaBusqueda: "https://pbs.twimg.com/media/HUrvkxCXwAAbvgB?format=jpg&name=4096x4096",

        sinopsis: `
Eriko, Yuma y Ayano son 3 chicas que acaban de terminar secundaria y por fin van a entrar en la escuela superior, en el instituto. 
Eriko piensa que las chicas de ese nivel son sofisticadas, educadas, limpias... Es decir que tiene una idea demasiado idealizada de como va a ser su nueva vida...
 y no tarda en descubrirlo gracias a un malentendido al que ella da pie el día antes de la ceremonia de bienvenida a los nuevos alumnos..

Una serie divertida, localizada en un instituto femenino, con muchas braguitas, mucho humor y muchas escenas picantes.



        `,

        ficha: [
            "Titulo: Joshikousei: Girl's High",
            "Año: 2006",
            "Formato: Serie TV",
            "Estudio de animación: Arms",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 720x406p (DVD-RIP)",
            "Tamaño: 3,46GB",
            "Audio: Castellano y Japonés",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUrz4TgXUAENiln?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/LXVaIip" },
        ]
    },




                       "joshikousei-girl's-high-specials": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Joshikousei: Girl's High Specials [Dual Audio] [3/3]",
        portada: "https://pbs.twimg.com/media/HUrzyDFWAAACuRT?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Joshikousei: Girl's High Specials",
        portadaBusqueda: "https://pbs.twimg.com/media/HUrz0c5WgAASiEa?format=jpg&name=large",

        sinopsis: `
Los DVD incluyen episodios adicionales protagonizados por las chicas en una excursión a Chichibu.



        `,

        ficha: [
            "Titulo: Joshikousei: Girl's High Specials",
            "Año: 2006",
            "Formato: Especial",
            "Estudio de animación: Arms",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 9 min por capítulo",
            "Capítulos: 3/3",
            "Resolución: 720x406p (DVD-RIP)",
            "Tamaño: 303MB",
            "Audio: Castellano y Japonés",
            "Contraseña: Nyaa-desu-wa"
        ],

        capturas: "https://pbs.twimg.com/media/HUr2KjFXoAEk9H5?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/ceVWsl" },
        ]
    },


                       "kagaku-na-yatsura": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kagaku na Yatsura [Sub Español] [1/1]",
        portada: "https://pbs.twimg.com/media/HUr8qU5XMAAyrV9?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kagaku na Yatsura",
        portadaBusqueda: "https://pbs.twimg.com/media/HUr8T5wWcAAMRKo?format=jpg&name=medium",

        sinopsis: `
Haruki Komaba es un estudiante de instituto que tiene un dilema muy gordo entre manos: no sabe a qué club unirse.

Por suerte o por desgracia para Haruki, dos clubes están interesadísimos en reclutarle: el club de tecnología, dirigido por Airi Kuze, 
quien resulta ser una cyborg, y el club de química, dirigido por Ayana Hizuki, una semiperra. Pero, como ya os podéis imaginar, las cosas no irán como la seda.

Habrá trifulcas entre ellas para decidir quién se lleva a Haruki a su club en las que estarán implicados, culos, tetas, tentáculos y todo lo que os podáis imaginar.


        `,

        ficha: [
            "Titulo: Kagaku na Yatsura",
            "Año: 2013",
            "Formato: OVA",
            "Estudio de animación: Hoods Entertainment",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, harem, erótico",
            "Duración: 25 min",
            "Capítulos: 1/1",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 603,12MB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HUr8P3NW8AAvl4j?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/zRHasF" },
        ]
    },


                           "galaxy-angel": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Galaxy Angel [Sub Español] [24/24]",
        portada: "https://pbs.twimg.com/media/HUs3zZ5W4AEXTDQ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Galaxy Angel",
        portadaBusqueda: "https://pbs.twimg.com/media/HUs3w50WsAEbe2o?format=jpg&name=large",

        sinopsis: `
La División de los Ángeles es una de las múltiples secciones del ejército. 
Sus miembros son los encargados de llevar a cabo las misiones que les son encomendadas. 
Podría parecer un trabajo normal, pero las misiones que se les ordenan no son nada habituales. 
Desde capturar gatos, hasta recoger basura interplanetaria, a nuestras protagonistas se les encarga cualquier tipo de tarea. 
Si a esto le añades la peculiar forma de ser de cada una de nuestras protagonistas: Milfeulle (la chica inocente que goza de una suerte increíble),
 Ranpha (obsesionada con encontrar un novio), Forte (una fanática de las armas), Mint (la más calculadora, pero también con su pequeña obsesión),
  Vanilla (tímida y reservada) y Nomat (un chip de un misil, 
que en más de una ocasión sacará de sus casillas al resto de compañeros de la División); la risa está asegurada.


        `,

        ficha: [
            "Titulo: Galaxy Angel",
            "Año: 2001",
            "Formato: Serie TV",
            "Estudio de animación: Madhouse",
            "Demografía: Shōnen",
            "Género: Comedia, ciencia ficción",
            "Duración: 13 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 4,03GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUs3_rkXIAAArDc?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Dn7gEI" },
        ]
    },


                               "galaxy-angel-specials": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Galaxy Angel Specials [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUs3ua5XAAAIxni?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Galaxy Angel Specials",
        portadaBusqueda: "https://pbs.twimg.com/media/HUs31xWX0AAGQNF?format=jpg&name=4096x4096",

        sinopsis: `
Originalmente exclusivo del lanzamiento en DVD de la serie original Galaxy Angel, 
este material adicional incluye dos historias: "Caída del Ángel en el Espacio Oscuro Chazuke" 
y "Cinco Cajas de Sukiyaki". Estas historias corresponden a los episodios 25 y 26 de la serie original.


        `,

        ficha: [
            "Titulo: Galaxy Angel Specials",
            "Año: 2002",
            "Formato: Especial",
            "Estudio de animación: Madhouse",
            "Demografía: Shōnen",
            "Género: Comedia, ciencia ficción",
            "Duración: 13 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 332MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUs41BQWQAAuCkF?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/C3KsC1" },
        ]
    },



                                   "oniisama-e": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Oniisama e... [Castellano] [39/39]",
        portada: "https://pbs.twimg.com/media/HUtWhDbX0AA5O4K?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Oniisama e...",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtWeRfWkAAY2e-?format=jpg&name=4096x4096",

        sinopsis: `
La historia se centra en Nanako Misono, una chica de 16 años que comienza a estudiar junto con su amiga de la infancia, 
Tomoko, en una prestigiosa escuela para señoritas, el Instituto Seiran. En éste instituto existe un grupo selecto de chicas al que muy pocas tienen acceso, 
"La hermandad", pero sorprendentemente Nanako es elegida para formar parte del mismo; algo con lo que muchas chicas no están de acuerdo porque ella no pertenece a una familia rica, 
ni importante. Esto lleva a Nanako a vivir situaciones desagradables provocadas por otras alumnas, 
en las que incluso se descubrirán antiguos secretos de su familia que ni siquiera ella conocía.
Nanako se enfrenta a su vida estudiantil escribiendo cartas a su "hermano mayor", en las que relata su día a día como si se tratase de un diario.


        `,

        ficha: [
            "Titulo: Oniisama e...",
            "Año: 1991",
            "Formato: Serie TV",
            "Estudio de animación: Tezuka Productions",
            "Demografía: Shōjo",
            "Género: Drama, vida escolar, shojo-ai",
            "Duración: 25 min por capítulo",
            "Capítulos: 39/39",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 5,13GB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HUtWZLzW0AAZi3t?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/yWQYlV" },
        ]
    },


                               "mahou-no-stage-fancy-lala": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mahou no Stage Fancy Lala [Dual Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/HUtbniyWQAAWjGl?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mahou no Stage Fancy Lala",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtbkxuXIAA5VqF?format=jpg&name=large",

        sinopsis: `
Shinohara Miho es la hija de 9 años de un paleontólogo a la que solo le gustaría ser famosa. Un díallega a su posesión lo que ella cree muñecas,
 que son de hecho los dinosaurios mágicos Pigu y Mogu. Estos le conceden el poder de crear la ropa que ella dibuja sobre una libreta de dibujo especial,
  así como el de convertirse en una versión adolescente de sí misma. Así comienza a vivir la vida del ídolo como Lala... 
¿Pero merece la pena hacerlo con los problemas que ello conlleva?


        `,

        ficha: [
            "Titulo: Mahou no Stage Fancy Lala",
            "Año: 1998",
            "Formato: Serie TV",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōjo",
            "Género: Comedia, drama, romance, chica magica",
            "Duración: 24 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 5,95GB",
            "Audio: Castellano y Japonés",
        ],

        capturas: "https://pbs.twimg.com/media/HUtbrKTXEAAlidN?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/qq9XJq" },
        ]
    },


                               "matantei-loki-ragnarok": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Matantei Loki Ragnarok [Tri Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/HUted7PXEAAeMBe?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Matantei Loki Ragnarok",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtegJNWUAAsoFz?format=jpg&name=large",

        sinopsis: `
El joven detective Loki es en realidad la encarnación de un poderosos dios nórdico que ha sido exiliado a Midgard por Odín, 
el padre de todos, por cometer un pecado en el reino de Asgard.

Con la forma física de un niño de casi nueve años, Loki deberá coleccionar espíritus diabólicos para poder recuperar sus poderes y así regresar al mundo de los dioses.

Una joven chica llamada Mayura le ayudará en sus casos, y mientras tanto numerosos dioses aparecerán en la vida de Loki.


        `,

        ficha: [
            "Titulo: Matantei Loki Ragnarok",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: Studio Deen",
            "Demografía: Shōnen",
            "Género: Comedia, misterio, fantasía",
            "Duración: 24 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,65GB",
            "Audio: Español Latino, Japonés e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUteZonWIAA-g92?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/rsPo05o" },
        ]
    },



                                   "idol-densetsu-eriko": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Idol Densetsu Eriko [Dual Audio] [51/51]",
        portada: "https://pbs.twimg.com/media/HUtlIUMWgAAX1Q5?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Idol Densetsu Eriko",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtlGScWsAEO8qN?format=jpg&name=large",

        sinopsis: `
Eriko Tamura es la única hija de Yusuke Tamura, el presidente de Tamura Productions (compañía de música de renombre) y Minako Tamura (una antigua cantante famosa).

Tiene talento para cantar desde que nació, pero un día, la tragedia le acecha cuando sus progenitores tienen un terrible accidente en el que muere su padre y deja a su madre en coma.

Eriko se queda a vivir con el mejor amigo de su padre, el señor Uchida.

Ahora, Eriko tomará el camino de cantante; un camino que sus padres no querían que siguiera.

Su tío pretende arruinar su carrera, pero en medio de la angustia y la penuria, se convierte en un ídolo de masas y su corazón triunfa en todo Japón.


        `,

        ficha: [
            "Titulo: Idol Densetsu Eriko",
            "Año: 1989",
            "Formato: Serie TV",
            "Estudio de animación: Studio Deen",
            "Demografía: Shōjo",
            "Género: Musical, drama",
            "Duración: 22 min por capítulo",
            "Capítulos: 51/51",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 6,65GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUtlMoMWgAAFg7A?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/MfQJE15" },
        ]
    },



                                       "ikkitousen": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ikkitousen [Dual Audio] [13/13]",
        portada: "https://pbs.twimg.com/media/HUtrF_nWwAAQAw2?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ikkitousen",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtrIMQXgAAZvPJ?format=jpg&name=4096x4096",

        sinopsis: `
Los espíritus de los héroes legendarios que lucharon por la unificación de China en la era de los tres reinos se encuentran sellados dentro de antiquísimas gemas
 y esparcidos por todo Japón. Estas gemas conocidas como "magatamas", tienen la capacidad de despertar el enorme poder dormido que hay en las 
 reencarnaciones de los antiguos héroes chinos, hombres y mujeres con apetito insaciable de combate y que se llaman a sí mismos "guerreros". 
 La hermosa Hakufu Sonsaku es una de estos guerreros, y ha vivido toda su vida aislada en las afueras de la ciudad, entrenando con su madre 
 y reprimiendo su deseo de pelear. Pero ha llegado el día en que Hakufu debe abandonar su hogar, 
mudarse a Tokyo para comenzar a estudiar en un instituto repleto de guerreros, y así cumplir su destino inmortal...


        `,

        ficha: [
            "Titulo: Ikkitousen",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: J.C.Staff",
            "Demografía: Seinen",
            "Género: Acción, ecchi",
            "Duración: 24 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1440x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 5,43GB",
            "Audio: Español Latino y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUtrC3SXYAEElLj?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/WpSRJor" },
        ]
    },


                                       "hana-yori-dango": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hana yori Dango [Multíples Subs] [51/51]",
        portada: "https://pbs.twimg.com/media/HUtt2krXkAETL-Q?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hana yori Dango",
        portadaBusqueda: "https://pbs.twimg.com/media/HUtt_poWcAATsRK?format=jpg&name=4096x4096",

        sinopsis: `
Makino Tsukushi es una estudiante pobre en el Eitoku Gakuen, un colegio de estudiantes ridículamente millonarios y privilegiados que están liderados por las "4 Flores", 
el F4. Un grupo de 4 chicos que provienen de las familias más poderosas de Japón: Domyoji Tsukasa, el líder
 y heredero de "Domyoji World Finance Group"; Hanazawa Rui, el introvertido heredero de una gran compañía; Nishikado Sojiro, 
 un mujeriego heredero de un imperio de té ceremonial y Mimasaka Akira, el hijo de un famoso clan Yakuza venido a más. Si un estudiante, 
 por cualquier motivo, se pone en el punto de mira del F4, recibe una tarjeta roja, que indica la aprobación para que todo el colegio le acose.

Makino ansía pasar sus años escolares en el más absoluto anonimato, sin llamar la atención, pero sin quererlo se ve un día frente a Domyoji defendiendo a una amiga. 
Al día siguiente del incidente recibe en su taquilla la temida "tarjeta roja". A pesar de ser acosada y maltratada por todos, 
Makino decide seguir acudiendo al colegio porque ella, pese a todo, es una "mala hierba", (traducción literal de su nombre). 
Le declara la guerra al F4. Su resolución y propia fuerza se gana la atención de Hanazawa Rui, 
y contra todo pronóstico parece despertar sentimientos más que románticos por su peor enemigo, Domyoji Tsukasa.

Este drama está basado en un manga para chicas "Hana Yori Dango" (No me lo digas con flores) de la autora Kamio Yoko.


        `,

        ficha: [
            "Titulo: Hana yori Dango",
            "Año: 1996",
            "Formato: Serie TV",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Drama, romance, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 51/51",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 18,04GB",
            "Audio: Japonés",
            "Subs: Español, Portugués e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUtuDBpW4AAbksi?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GYW4W70M6/hana-yori-dango-boys-over-flowers"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/KceNe3" },
        ]
    },



                                       "highschool-of-the-dead": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "High School of the Dead: Apocalipsis en el Instituto [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUtzD2OW0AA2sA7?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Highschool of the Dead",
        portadaBusqueda: "https://pbs.twimg.com/media/HUt0GhUXEAA6IjM?format=jpg&name=large",

        sinopsis: `
El Instituto Fujimi es alcanzado por una devastadora epidemia que se propaga rápidamente convirtiendo a la población en muertes vivientes sedientos de sangre.

Mientras profesores y compañeros se devoran unos a otros, 
un grupo reducido de estudiantes logran salir con vida del centro sólo para descubrirque el apocalipsis se extiende por las calles.

Takashi Komuro, un estudiante normal y corriente, 
se convierte en el líder de un improvisado grupo cuyos miembros pondrán sus diferentes habilidades al servicio de la supervivencia mientras 
tratan de averiguar por qué el mundo tal y como lo conocían ha llegado a su fin.


        `,

        ficha: [
            "Titulo: Highschool of the Dead",
            "Año: 2010",
            "Formato: Serie TV",
            "Estudio de animación: Madhouse",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, gore",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 18,55GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUtyym0XkAAbpvf?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "MercadoPlay", url: "https://play.mercadolibre.com.ar/ver/apocalipsis-en-el-instituto-primavera-de-los-muertos-1-1/9acde939fa4a41839171ba3dc1562512"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/p6sqG2h" },
        ]
    },



                                       "honoo-no-tenkousei": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Honoo no Tenkousei [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUx9avZWUAAxxgS?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Honoo no Tenkousei",
        portadaBusqueda: "https://pbs.twimg.com/media/HUx9dJlXsAEgQSa?format=jpg&name=large",

        sinopsis: `
Takizawa Noboru, un estudiante de intercambio, se transfiere en una peculiar escuela donde todos los problemas se resuelven peleando. 
Este nuevo alumno llama la antencion a Ibuki Saburo, un gamberro de su clase que decide pelear con el nada mas verle. 
Ese mismo dia, Ibuki tiene un combate de boxeo con él vigilante de pasillo Jonichi Koichi, para decidir quien se quedara con el amor de Yukari, 
chica la cual tiene cautivado a Takizawa; por lo que él decide interrumpir la pelea ya que Ibuki habia hecho trampas en el reglamento.
 Asi, Takizawa pelea con Ibuki para salvar a Yukari de las garras de su contrincante.
Ciertamente, un anime muy inspirado al dibujo estilo Nekketsu de antes, donde se basa todo en la parodia de los argumentos y escenas populares de los mangas de la época,
 como Ashita no Joe, Tiger Mask, entre otros.


        `,

        ficha: [
            "Titulo: Honoo no Tenkousei",
            "Año: 1991",
            "Formato: OVA",
            "Estudio de animación: Gainax",
            "Demografía: Shōnen",
            "Género: Acción, deportes, vida escolar",
            "Duración: 23 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 964x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,20GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUx9gleXUAATVeb?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Tzrwde" },
        ]
    },




                                       "gun-x-sword": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Gun x Sword [Dual Audio] [26/26]",
        portada: "https://pbs.twimg.com/media/HUyA5XKX0AEJ7PJ?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Gun x Sword",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyA276XQAAY7xo?format=jpg&name=4096x4096",

        sinopsis: `
El protagonista, Vann, viaja por todo el mundo en busca del Asesino de la Garra metálica, quien asesinó a su novia. En su viaje se une a varios viajeros quienes persiguen al mismo.

El mundo en el que se desarrolla Gun × Sword, el Planeta de las ilusiones sin fin, posee una luna y una tecnología similar a la Tierra, con una pequeñas excepciones, 
como algunos trajes de combates llamados 'Armaduras'. 
Se parece a un pueblo del viejo oeste, en donde existe una falta de ley en las áreas más rurales y en las grandes planicies.

        `,

        ficha: [
            "Titulo: Gun x Sword",
            "Año: 2005",
            "Formato: Serie TV",
            "Estudio de animación: AIC ASTA",
            "Demografía: Shōnen",
            "Género: Acción, ciencia ficción, mecha",
            "Duración: 24 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 720x406p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 8,32GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUyAz_CXsAAnIjP?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GY8VK5G8Y/gun-x-sword"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/HxO5cO" },
        ]
    },



                                       "himiko-den": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Himiko-den [Sub Español e Inglés] [12/12]",
        portada: "https://pbs.twimg.com/media/HUyDd3sXUAAPast?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Himiko-den",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyDkmqX0AAmajg?format=jpg&name=4096x4096",

        sinopsis: `
Himejima Himiko no sabe quiénes son sus padres. De hecho, no puede recordar nada sobre su pasado. 
Es la niña sagrada de un reino paralelo de fantasía. 
Cuando ella nació, durante un ritual sagrado de la llama, un malvado general con sádicas intenciones invadió el palacio, dispersando a los seis Guardianes de la Llama,
 y casi consiguió matar a Himiko.
Años más tarde, Himiko y su hermano adoptivo vuelven a su país natal y lo encuentran dividido por una guerra. 
Dependerá de Himiko reunir de nuevo a los seis Guardianes de la Llama para devolver la paz y el orden al reino.

        `,

        ficha: [
            "Titulo: Himiko-den",
            "Año: 1999",
            "Formato: Serie TV",
            "Estudio de animación: Group TAC",
            "Demografía: Shōnen",
            "Género: Aventura, acción, fantasía",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,41GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HUyDoGcXEAAzUkM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/z0GXlLb" },
        ]
    },

                                          "haibane-renmei": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Haibane Renmei [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUyGCn2XIAADaOU?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Haibane Renmei",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyGAQbXcAAy3Df?format=jpg&name=4096x4096",

        sinopsis: `
Tras nacer de un capullo en la aldea de Old Home, una joven Haibane —un ser dotado de un halo y pequeñas alas grises— despierta en un mundo que no comprende, 
sin recuerdo alguno de su pasado. Bautizada como Rakka a raíz del sueño que tuvo mientras permanecía en el capullo —un sueño en el que caía—, 
pronto se acostumbra a la vida en aquel extraño lugar. Sin embargo, existen normas estrictas para las Haibane: por ejemplo,
 tienen prohibido abandonar la aldea o acercarse a los muros que la rodean. Esto, sumado a las misteriosas desapariciones de otros seres como ella durante su «Día del Vuelo», 
comienza a inquietar a Rakka y a sus compañeras, pues apenas saben nada sobre su propia naturaleza.

        `,

        ficha: [
            "Titulo: Haibane Renmei",
            "Año: 2002",
            "Formato: Serie TV",
            "Estudio de animación: Radix",
            "Demografía: Seinen",
            "Género: Drama, fantasía, misterio",
            "Duración: 24 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 10,32GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUyF80QWEAAn82O?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/2wgU8Y" },
        ]
    },



                                          "choujuushin-gravion": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Choujuushin Gravion [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HUyHfy6XEAAhvmc?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Choujuushin Gravion",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyHit4WcAAKUSW?format=jpg&name=900x900",

        sinopsis: `
En el año 2041 un enemigo procedente del espacio exterior aparece en el sistema Solar, su nombre es Zeravire. 
Destruyendo las bases de todos los planetas que encuentra a su paso, este cruel enemigo se acerca peligrosamente a la Tierra. 
Pero alguien ya había previsto esta invasión... Un millonario llamado Klein Sandman está al mando de un ejército preparado para contraatacar. 
Su as en la manga se llama Gravion, un robot gigante que utiliza la gravedad como fuente de energía.

Ese mismo día, mientras Zeravire prepara su ataque a la Tierra, un joven llamado Eiji busca a su hermana desaparecida y, buscando pistas, se introduce en la base de Sandman... 
donde se encontrará con el piloto del Gravion, Touga. Ellos dos, junto a otros cuatro chicos, pilotarán el Gravion para enfrentarse a la amenaza Zeravire.


        `,

        ficha: [
            "Titulo: Choujuushin Gravion",
            "Año: 2002",
            "Formato: Serie TV",
            "Estudio de animación: Gonzo",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, mecha",
            "Duración: 23 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,17GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUyIaoMWUAAA7Rh?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GYW4HPEK1/gravion"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/NvvptC8" },
        ]
    },


                                              "grenadier-hohoemi-no-senshi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Grenadier: Hohoemi no Senshi [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HUyLeQOXoAAokM1?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Grenadier: Hohoemi no Senshi",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyLcQIWEAAB_JW?format=jpg&name=medium",

        sinopsis: `
En la era de la Guerra Civil, en la que se sucedían incontrolables batallas, los soldados que mejor dominaban las armas eran llamados "Senshi". 
Y había una chica que sobresalía sobre los demás. Su nombre era Tendo Rushuna. Era rubia, tenía una figura ideal y le gustaba tomar baños. 
Era una Senshi, de las mejores disparando. Continuaba su viaje con su compañero samurái, Kojima Yajiro. Rushuna solía usar sólo un viejo revólver, 
y con él batía a delincuentes y senshis que usaban metralletas y rifles. A través del silbido de las balas, de las nubes de pólvora, de los cartuchos, 
las balas de Rushuna se perdían en la oscuridad de los días turbulentos.
Las batallas sin tregua de katanas y pistolas han comenzado.


        `,

        ficha: [
            "Titulo: Grenadier: Hohoemi no Senshi",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: Group TAC, Studio Live",
            "Demografía: Shōnen",
            "Género: Acción, aventura, comedia, ecchi",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 704x396p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,55GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUyNMf4WEAApk8Y?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/aK5AltZ" },
        ]
    },


                                                  "grey-digital-target": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Grey: Digital Target [Dual Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HUyQFd7XIAAZWLw?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Grey: Digital Target",
        portadaBusqueda: "https://pbs.twimg.com/media/HUyP4mPW4AAyy5W?format=jpg&name=4096x4096",

        sinopsis: `
Grey es un lacónico soldado de un duro y futurista sistema militar que recompensa el éxito en la lucha con altos sueldos y promociones pero sólo el 3% de los soldados 
viven lo suficiente para alcanzar la meta final: la ciudadanía y la oportunidad de llevar una vida por encima de la miseria de todo el resto de la población. 
Grey ha conseguido volver sano y salvo, ganándose el apelativo de "Muerte Gris", pero, ¿de verdad se merece esta sociedad haber luchado por ella?

        `,

        ficha: [
            "Titulo: Grey: Digital Target",
            "Año: 1986",
            "Formato: Película",
            "Estudio de animación: Magic Bus",
            "Demografía: Shōnen",
            "Género: Acción, drama, ciencia ficción",
            "Duración: 73 min",
            "Capítulos: 1/1",
            "Resolución: 742x372p (LD-RIP) (SOFT-SUBS)",
            "Tamaño: 4,56GB",
            "Audio: Castellano y Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUyP0suXUAEHch9?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/IwSSGsJ" },
        ]
    },



                                                     "kanokon-manatsu-no-dai-shanikusai": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kanokon: Manatsu no Dai Shanikusai [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HUzJQvxWMAE3QkE?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kanokon: Manatsu no Dai Shanikusai",
        portadaBusqueda: "https://pbs.twimg.com/media/HUzJTjkWoAAKiGQ?format=jpg&name=4096x4096",

        sinopsis: `
Con la llegada del verano y las vacaciones escolares, Chizuru, Kota y el resto de sus amigos disfrutan, sin prisas, del clima cálido. 
Chizuru coquetea con Kota, él se avergüenza y Nozomu se interpone. Tayura suspira por Akane, ella lo rechaza y, a partir de ahí, se suceden momentos llenos de sensualidad. 
Aunque la situación ha cambiado desde que la «zorra» atrapó a su presa, la clásica historia de chico conoce a chica sigue su curso.

        `,

        ficha: [
            "Titulo: Kanokon: Manatsu no Dai Shanikusai",
            "Año: 2009",
            "Formato: OVA",
            "Estudio de animación: Xebec",
            "Demografía: Seinen",
            "Género: Comedia, romance, ecchi",
            "Duración: 25 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 1920x1088p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,21GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUzJXhMXEAATaTT?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/g7jw4c" },
        ]
    },


                                                         "kanokon": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kanokon [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUzMN2MXQAEmLta?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kanokon",
        portadaBusqueda: "https://pbs.twimg.com/media/HUzMR60WwAAruQ2?format=jpg&name=medium",

        sinopsis: `
La historia de Kanokon gira alrededor de Kouta Oyamada, un joven de primer año de secundaria que se muda a la ciudad y se transfiere a la secundaria Kunpo.

En su primer día en su nueva escuela, una hermosa chica de 2° año llamada Chizuru Minamoto le pide que la vea en el salón de música. Y al llegar allí, 
ella le confiesa que en realidad es una zorra de naturaleza divina y desde ese día los dos empiezan a andar juntos.

Nozomu es una chica de primer año en la escuela de Kouta, es una loba de naturaleza divina enamorada de Kouta y es la rival de Chizuru por el afecto de Kouta.

        `,

        ficha: [
            "Titulo: Kanokon",
            "Año: 2008",
            "Formato: Serie TV",
            "Estudio de animación: Xebec",
            "Demografía: Seinen",
            "Género: Comedia, romance, ecchi",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1024x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,00GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUzMJC6WwAAuTaa?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/LNOtYq" },
        ]
    },



                                                             "kanokon-specials": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kanokon Specials [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HUzMN2MXQAEmLta?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kanokon Specials",
        portadaBusqueda: "https://pbs.twimg.com/media/HUzMzMGXIAApLID?format=jpg&name=large",

        sinopsis: `
Especiales en DVD de Kanokon sin censura, de 2 minutos de duración.

        `,

        ficha: [
            "Titulo: Kanokon Specials",
            "Año: 2008",
            "Formato: Especial",
            "Estudio de animación: Xebec",
            "Demografía: Seinen",
            "Género: Ecchi",
            "Duración: 2 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1024x576p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 188MB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HUzM2s8WgAAGJIm?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/g4IKe5" },
        ]
    },


                                                                 "kirameki-project": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kirameki☆Project [Sub Español e Inglés] [5/5]",
        portada: "https://pbs.twimg.com/media/HU185h4XYAAi6Ai?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kirameki☆Project",
        portadaBusqueda: "https://pbs.twimg.com/media/HU19QOgXYAAtnvm?format=jpg&name=medium",

        sinopsis: `
Genes Kingdom es un país en el Mar Mediterráneo. Aunque sea un pequeño país, es famoso como país de alta tecnología. 
Hay tres princesas, y cada princesa tiene su don. Kana, la segunda princesa es conocida como la genio de la tecnología de robots. 
Sin embargo, ella es tan tímida que ella no se relaciona con otros excepto sus hermanas y Rincle, un robot humanoide que ella hizo.
 Mientras tanto, un desconocido robot gigante aparece en otros países, y destroza los robots de estos países. 
 El próximo objetivo del robot es Genes Kingdom, asi aparece sobre la costa, y se abre camino fácilmente por la línea de defensa. 
¿Cuál es el objetivo del piloto? ¿Quien es él? ¿Van las tres princesas a salvar su país del robot?

        `,

        ficha: [
            "Titulo: Kirameki☆Project",
            "Año: 2005",
            "Formato: OVA",
            "Estudio de animación: Studio Fantasia",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, mecha",
            "Duración: 29 min por capítulo",
            "Capítulos: 5/5",
            "Resolución: 708x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,40GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HU2EBuGXoAEKzBy?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/1u6XDRM" },
        ]
    },


                                                                 "kiss-x-sis-tv": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kiss x Sis (TV) [Sub Español e Inglés] [12/12]",
        portada: "https://pbs.twimg.com/media/HU1_-WFXYAAxKNP?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kiss x Sis (TV)",
        portadaBusqueda: "https://pbs.twimg.com/media/HU1_8VIXgAAWvLO?format=jpg&name=large",

        sinopsis: `
La historia comienza con Keita Suminoe, un joven estudiante de tercer año de secundaria preparándose para los exámenes de admisión para entrar a la preparatoria. 
Él vive con sus dos hermanastras gemelas mayores, Ako y Riko, lo acosan de distintas maneras posibles, hasta llegar al punto de mostrar su amor por él en público, 
a pesar de no compartir lazos sanguíneos con él, el las ve como hermanas, le ayudan a prepararse para los exámenes de admisión. 
Al principio a él le molesta el acoso proporcionado por parte de ellas, pero poco a poco se va acostumbrando y se va sintiendo atraído por ellas, 
sus padres lo animan para que escoja a alguna de las dos para que sea su pareja llegando a casarse con alguna de ellas.


        `,

        ficha: [
            "Titulo: Kiss x Sis (TV)",
            "Año: 2010",
            "Formato: Serie TV",
            "Estudio de animación: feel.",
            "Demografía: Seinen",
            "Género: Romance, ecchi, harem, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 16,23GB",
            "Audio: Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HU2ED8MXsAA6koc?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/OkbC1D" },
        ]
    },


                                                                     "ishuzoku-reviewers": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Ishuzoku Reviewers [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HU2DrNoXgAAV8Y3?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Ishuzoku Reviewers",
        portadaBusqueda: "https://pbs.twimg.com/media/HU2D9bKWIAA_Ixe?format=jpg&name=large",

        sinopsis: `
Innumerables razas diversas, desde hadas alegres hasta limos rezumantes, habitan el mundo.
 Naturalmente, tal crisol de criaturas tiene una amplia y atractiva variedad de burdeles. Con tantas opciones para elegir, 
 es difícil decidir con qué succu-girl tener una experiencia interpersonal significativa.

Afortunadamente, un grupo apretado de valientes guerreros se ha unido para iluminar al público.
 Estos aventureros pervertidos se encargan de evaluar el atractivo de todo tipo de succu-girls a través de la investigación práctica.
  Ya sea que se trate de las salamandras abrasadoramente calientes o de las vaqueras enormes y ubres, los revisores de Yoruno Gloss no dejan atrás a ninguna especie.

Dirigida por la mente maestra detrás de Miru Tights , Ishuzoku Reviewersbusca responder una de las preguntas más apremiantes que existen: ¿qué especie es la más sexy?


        `,

        ficha: [
            "Titulo: Ishuzoku Reviewers",
            "Año: 2020",
            "Formato: Serie TV",
            "Estudio de animación: Passione",
            "Demografía: Shōnen",
            "Género: Comedia, fantasía, ecchi, erótico",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 12,23GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HU2EGGoXYAAUfUF?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/m3N2Kl" },
        ]
    },



                                                                    "kakyuusei-2-hitomi-no-naka-no-shoujo-tachi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kakyuusei 2: Hitomi no Naka no Shoujo-tachi [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HU2IJqZWoAADSbs?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kakyuusei 2: Hitomi no Naka no Shoujo-tachi",
        portadaBusqueda: "https://pbs.twimg.com/media/HU2IHMAWAAAUuxy?format=jpg&name=4096x4096",

        sinopsis: `
Saimon Tamaki estaba buscando a su amigo de la infancia, Oriya Ryoma, como siempre, cuando vio un avión de papel. Al intentar recogerlo del suelo, sus ojos se encontraron con los de Shun. 
Eso le trajo fragmentos de memorias de la infancia. Por otra parte, Yokomizo Fumi, una bibliotecaria, también se acordó de algo familiar.


        `,

        ficha: [
            "Titulo: Kakyuusei 2: Hitomi no Naka no Shoujo-tachi",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: Arms",
            "Demografía: Seinen",
            "Género: Romance, vida escolar, drama, comedia",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,16GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HU2IA9KW8AA_Iyj?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/A4LUW3" },
        ]
    },


                                                                    "isekai-maou-to-shoukan-shoujo-no-dorei-majutsu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Isekai Maou to Shoukan Shoujo no Dorei Majutsu [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HU2LJ5iWUAAdEtL?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Isekai Maou to Shoukan Shoujo no Dorei Majutsu",
        portadaBusqueda: "https://pbs.twimg.com/media/HU2LHfjWMAALkEu?format=jpg&name=large",

        sinopsis: `
En el MMORPG Cross Reverie, Takuma Sakamoto es tan poderoso que otros jugadores se refieren a él como Rey Demonio.

Un día, Takuma es transportado a otro mundo, manteniendo la apariencia del avatar que tiene en el MMORPG Cross Reverie, donde se topa con dos chicas,
 que dicen ser las que lo han invocado, que le hacen el ritual Enslavement para convertirlo en su familiar… 
 pero entonces es cuando la habilidad pasiva de Takuma, Reflejo Mágico, se activa y son las chicas las que se convierten en sus esclavas.

A pesar de que en el MMORPG Cross Reverie era el más fuerte, Takuma no tiene ni idea de cómo interactuar con otras personas, 
así que decide actuar exactamente como lo hacía en el juego.

Así comienza una historia de aventuras con un poderoso Rey Demonio, o al menos alguien que actúa como tal, que pretende conquistar el mundo en el que ha sido transportado.


        `,

        ficha: [
            "Titulo: Isekai Maou to Shoukan Shoujo no Dorei Majutsu",
            "Año: 2018",
            "Formato: Serie TV",
            "Estudio de animación: Ajia-do",
            "Demografía: Shōnen",
            "Género: Acción, ecchi, comedia, fantasía",
            "Duración: 23 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 11,48GB",
            "Audio: Japonés",
            "Subs: Español y Español Latino"
        ],

        capturas: "https://pbs.twimg.com/media/HU2LNG3XIAEimwX?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [{plataforma: "Crunchyroll", url: "https://www.crunchyroll.com/es/series/GYZJXWWGR/how-not-to-summon-a-demon-lord"}],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/U0WY0i" },
        ]
    },


                                                                        "mitsubachi-maya-no-bouken": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "La Abeja Maya [Castellano] [52/52]",
        portada: "https://pbs.twimg.com/media/HU2fZ2NXYAEiOlN?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "La Abeja Maya",
        portadaBusqueda: "https://pbs.twimg.com/media/HU2fXfPWcAAL-7q?format=jpg&name=4096x4096",

        sinopsis: `
La historia se centra en las aventuras de Maya, una joven abeja inquieta, aventurera y preguntona, 
así como de la forma que tiene de desenvolverse en un entorno plagado de todo tipo de insectos y demás bichos. 
Maya es enviada por la abeja reina a buscar polen para su colmena. En esa tarea Maya, junto a su inseparable amigo Willi el zángano,
 descubre un mundo nuevo a su alrededor y entabla amistad con numerosas criaturas del bosque como el saltamontes Flip, 
la araña Tecla, la mosca Puck, el escarabajo Kurt o el ratón Alejandro.


        `,

        ficha: [
            "Titulo: Mitsubachi Maya no Bouken",
            "Año: 1975",
            "Formato: Serie TV",
            "Estudio de animación: Nippon Animation",
            "Demografía: Kodomo",
            "Género: Fantasía, aventura",
            "Duración: 25 min por capítulo",
            "Capítulos: 52/52",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 8,64GB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HU2fT24WIAAQ9Qb?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/MMKUXxR" },
        ]
    },


                                                                        "maple-town-monogatari": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "La Aldea del Arce [Castellano] [52/52]",
        portada: "https://pbs.twimg.com/media/HU2hRtwWYAEYGAn?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "La Aldea del Arce",
        portadaBusqueda: "https://pbs.twimg.com/media/HU2hPUqXEAAnKE7?format=jpg&name=4096x4096",

        sinopsis: `
La historia trata sobre los habitantes de una aldea en medio del bosque. La intrépida Patty, una simpática conejilla, 
y su amigo Bobby junto a múltiples personajes más, viven las aventuras típicas de una aldea,
 con todos los problemas, las alegrías y los peligros de la vida diaria en comunidad.


        `,

        ficha: [
            "Titulo: Maple Town Monogatari",
            "Año: 1986",
            "Formato: Serie TV",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Fantasía, aventura",
            "Duración: 24 min por capítulo",
            "Capítulos: 52/52",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 12,48GB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HU2h-5VXcAEbKvB?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/hfcY9y" },
        ]
    },


                                                                        "kaitei-sanman-mile": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kaitei Sanman Mile [Dual Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HU3KmwCWsAAitcn?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kaitei Sanman Mile",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3KkriWMAA2L00?format=jpg&name=large",

        sinopsis: `
El joven Isamu y la princesa Ángel del reino submarino, se alían para luchar contra el malvado Rey Magma, que pretende conquistar tanto el mar como la tierra.


        `,

        ficha: [
            "Titulo: Kaitei Sanman Mile",
            "Año: 1970",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Fantasía, aventura",
            "Duración: 57 min",
            "Capítulos: 1/1",
            "Resolución: 640x360p (DVD-RIP)",
            "Tamaño: 692,85MB",
            "Audio: Castellano y Japonés",
        ],

        capturas: "https://pbs.twimg.com/media/HU3KeDdXcAAcIyt?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/eu5qCz" },
        ]
    },


                                                                            "helen-keller-monogatari-ai-to-hikari-no-tenshi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Helen Keller Monogatari: Ai to Hikari no Tenshi [Castellano] [1/1]",
        portada: "https://pbs.twimg.com/media/HU3OZ47XUAAiU6O?format=jpg&name=900x900",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Helen Keller Monogatari: Ai to Hikari no Tenshi",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3Ob1KXQAAYH2s?format=jpg&name=small",

        sinopsis: `
Autobiografía de Helen Keller sobre su vida y sacrificio cuando era niña, superando su ceguera y sordomudez con la ayuda de la maestra Anna Sullivan.


        `,

        ficha: [
            "Titulo: Helen Keller Monogatari: Ai to Hikari no Tenshi",
            "Año: 1981",
            "Formato: Especial",
            "Estudio de animación: N/A",
            "Demografía: Kodomo",
            "Género: histórico, drama",
            "Duración: 64 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 734,92MB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HU3OicIWoAAemh1?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/zQ1MF0O" },
        ]
    },


                                                                                "yoroiden-samurai-troopers": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Yoroiden Samurai Troopers [Dual Audio] [39/39]",
        portada: "https://pbs.twimg.com/media/HU3Rt55XIAE3ULo?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Yoroiden Samurai Troopers",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3R4pLXcAAduWi?format=jpg&name=medium",

        sinopsis: `
Un grupo de cinco jóvenes han sido dotados con armaduras místicas y con superpoderes para luchar contra la invasión del "Mundo de los Fantasmas", 
una dimensión oscura encabezada por el malvado Arago. Arago (cuya primera encarnación es un yelmo espectral brillante, pero que luego adquiere gigantescas dimensiones) 
fue originalmente vencido siglos atrás en su primer intento de invasión por un hombre santo que aparece en la serie para aconsejar a los héroes.
 Los secuaces de Arago también llevan armaduras místicas, cada una con diferentes armas y especialidades. Más tarde, se descubre que las armaduras místicas de los héroes 
 y los malvados son partes de una única ultra-poderosa armadura que se separó cuando Arago fue vencido por primera vez, creando una dicotomía entre el bien
  y el mal en las armaduras y armas de los guerreros.



        `,

        ficha: [
            "Titulo: Yoroiden Samurai Troopers",
            "Año: 1988",
            "Formato: Serie TV",
            "Estudio de animación: Sunrise",
            "Demografía: Shōnen",
            "Género: Acción, fantasía",
            "Duración: 23 min por capítulo",
            "Capítulos: 39/39",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 8,71GB",
            "Audio: Castellano y Japonés",
        ],

        capturas: "https://pbs.twimg.com/media/HU3RooLWIAAJop6?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Y9olL2" },
        ]
    },




                                                                                "mahou-no-star-magical-emi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Mahou no Star Magical Emi [Dual Audio] [38/38]",
        portada: "https://pbs.twimg.com/media/HU3U-4IWUAAI_Ky?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Mahou no Star Magical Emi",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3UyRbWsAA2eBV?format=jpg&name=medium",

        sinopsis: `
Mai Kazuki forma parte de una familia de artistas del circo y sueña con ser una excelente maga. 
Un día encuentra a un duende llamado Topo, que le da un brazalete con el que podrá hacer magia durante un año entero. Mai se transformara gracias a él en Emi, 
una cantante y maga que se hace famosa inmediatamente, y triunfará como ilusionista en el Magicarrot Theater. 
Pero aparte del éxito, Mai tendrá que ver como un chico mayor, del que está enamorada, se empezará a sentir fuertemente atraído por Emi.



        `,

        ficha: [
            "Titulo: Mahou no Star Magical Emi",
            "Año: 1985",
            "Formato: Serie TV",
            "Estudio de animación: Studio Pierrot",
            "Demografía: Shōjo",
            "Género: Fantasía, comedia, chica magica",
            "Duración: 23 min por capítulo",
            "Capítulos: 38/38",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 9,39GB",
            "Audio: Castellano y Japonés",
        ],

        capturas: "https://pbs.twimg.com/media/HU3VHerWwAALWlo?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/J0ahq1t" },
        ]
    },



                                                                                "taiyou-no-ouji-horus-no-daibouken": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Las Aventuras de Hols: El Príncipe del Sol [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HU3Y2R7XMAEXty1?format=jpg&name=medium",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Las Aventuras de Hols: El Príncipe del Sol",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3Yz-OWwAAJFzQ?format=jpg&name=large",

        sinopsis: `
Horus es un chico valiente, hijo de un pescador. Armado apenas con su hacha, se enfrenta a una manada de lobos hambrientos de la que le salva un gigante de piedra. 
Horus se gana su confianza al quitarle "la espada del Sol" que se encontraba alojada en el hombro del gigante. 
Este profetiza que la espada ayudará a un pequeño guerrero cuando se tenga que enfrentar con un ser terrible.



        `,

        ficha: [
            "Titulo: Taiyou no Ouji: Horus no Daibouken",
            "Año: 1968",
            "Formato: Película",
            "Estudio de animación: Toei Animation",
            "Demografía: Kodomo",
            "Género: Aventura, drama, fantasía",
            "Duración: 82 min",
            "Capítulos: 1/1",
            "Resolución: 1920x816p (WEB-RIP) (SOFT-SUBS)",
            "Tamaño: 6,86GB",
            "Audio: Español Latino, Castellano, Japonés, Catalán e Inglés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HU3YwXJWAAA-2Ex?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/CuvloF" },
        ]
    },


                                                                                    "lingerie-senshi-papillon-rose": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Lingerie Senshi Papillon Rose [Multíples Subs] [1/1]",
        portada: "https://pbs.twimg.com/media/HU3cMqFXwAAp_of?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Lingerie Senshi Papillon Rose",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3cO8AXMAEMsLc?format=jpg&name=large",

        sinopsis: `
Tsubomi trabaja como modelo de lencería. Es una manera como cualquier otra de sobrevivir en el instituto. 
Poco se imagina que se convertirá involuntariamente en un arma en una batalla de proporciones orgásmicas, ya que una vez que se acuesta con el Tuxedo,
 sella su destino como una Soldado Papillon. Usando su patentado movimiento "Levantamiento Orgásmico de la Poderosa Erección Edeágica", 
Tsubomi deberá luchar contra Regina Apis, una despiadada mujer que solo busca hacerse con toda la energía sexual del planeta.



        `,

        ficha: [
            "Titulo: Lingerie Senshi Papillon Rose",
            "Año: 2003",
            "Formato: OVA",
            "Estudio de animación: Studio Kelmadick",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, ciencia ficción",
            "Duración: 24 min",
            "Capítulos: 1/1",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 190,67MB",
            "Audio: Japonés",
            "Subs: Español, Inglés, Portugués, Francés, e Italiano"
        ],

        capturas: "https://pbs.twimg.com/media/HU3cRWjWcAA-gxA?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/OIPXAt" },
        ]
    },


                                                                                    "kaifuku-jutsushi-no-yarinaoshi": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kaifuku Jutsushi no Yarinaoshi [Dual Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HU3gbXAX0AAN5tj?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kaifuku Jutsushi no Yarinaoshi",
        portadaBusqueda: "https://pbs.twimg.com/media/HU3ftscWsAEHIlI?format=jpg&name=4096x4096",

        sinopsis: `
Keyaruga es un sanador que es explotado por sus compañeros de aventuras con la suposición de que los sanadores no pueden luchar por su cuenta. 
Sin embargo, cuando logra su máxima magia sanadora y "sana" el mundo mismo, retrocede cuatro años en el pasado para rehacer su vida.



        `,

        ficha: [
            "Titulo: Kaifuku Jutsushi no Yarinaoshi",
            "Año: 2021",
            "Formato: Serie TV",
            "Estudio de animación: TNK",
            "Demografía: Seinen",
            "Género: Fantasía, aventura, ecchi, erótico",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 9,44GB",
            "Audio: Castellano y Japonés",
            "Subs: Español e Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HU3fol4WgAAuKGl?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/M22dWu" },
        ]
    },



                                                                                    "jikuu-tenshou-nazca": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Jikuu Tenshou Nazca [Tri Audio] [12/12]",
        portada: "https://pbs.twimg.com/media/HU8QnTxWIAAis8A?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Jikuu Tenshou Nazca",
        portadaBusqueda: "https://pbs.twimg.com/media/HU8QpvnWMAAZaFv?format=jpg&name=4096x4096",

        sinopsis: `
Kyoji solía ser un tipo feliz, puesto que era uno de los pocos miembros de un pequeño club de Kendo y tenía unos cuantos amigos. 
Sin embargo, repentinas visiones de su vida en la era de los Incas diluye la línea entre pasado y presente regresando sus antiguas ambiciones.

Sus amigos se convierten en enemigos y su maestro, Tate, ha asumido su antigua identidad como Yawaru, un guerrero Inca.

Desafortunadamente, Kyoji traicionó a Yawaru en esa vida pasada y ahora este quiere vengarse.



        `,

        ficha: [
            "Titulo: Jikuu Tenshou Nazca",
            "Año: 1998",
            "Formato: Serie TV",
            "Estudio de animación: Genco, Radix",
            "Demografía: Seinen",
            "Género: Fantasía, aventura, acción, drama",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 704x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,60GB",
            "Audio: Castellano, Japonés, e Inglés",
            "Subs: Inglés"
        ],

        capturas: "https://pbs.twimg.com/media/HU8QsjIXEAAOMnW?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Wd3LAK" },
        ]
    },


                                                                                        "popotan": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Popotan [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HU8Te4jWYAIcqqn?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Popotan",
        portadaBusqueda: "https://pbs.twimg.com/media/HU8ThgGXcAEw_fq?format=jpg&name=medium",

        sinopsis: `
Ai, Mai y Mii de mayor a menor son 3 peculiares hermanas que junto con su cyber-criada de aspecto humano y su inseparable mascota hurón van sin una razón conocida viajando por el tiempo 
y el mundo en busca de "popotan". Estos no son sino dientes de león, que al parecer les darán la respuesta del porqué de sus viajes. 
En cada viaje harán amigos y entrarán en numerosas historias, algunas divertidas y otras dramáticas, que nos harán pasar muy buenos momentos.



        `,

        ficha: [
            "Titulo: Popotan",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: Shaft",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, fantasía",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 720x406p (TV-RIP) (HARD-SUBS)",
            "Tamaño: 1,99GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HU8TbjjWoAAkUfM?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/2hvhWC" },
        ]
    },



                                                                                        "boukyaku-no-senritsu": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "La Melodía del Olvido [Castellano] [24/24]",
        portada: "https://pbs.twimg.com/media/HU8V_yWXIAAhoCM?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "La Melodía del Olvido",
        portadaBusqueda: "https://pbs.twimg.com/media/HU8V9K8XkAAOYUu?format=jpg&name=4096x4096",

        sinopsis: `
En el siglo XX una encarnizada lucha entre humanos y monstruos supuso la victoria de los segundos sobre los primeros. 
Sin embargo, a ojos de los humanos es como si no hubiera sucedido nada, ignorantes de su destino. 
Sólo algunos guerreros elegidos como el joven Bokka son capaces de luchar contra ellos y de escuchar a "Melodía del Olvido", 
una princesa secuestrada por las hordas enemigas, única salvación para la humanidad. La misión para rescatarla se convertirá en una increíble aventura.



        `,

        ficha: [
            "Titulo: Boukyaku no Senritsu",
            "Año: 2004",
            "Formato: Serie TV",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Ciencia ficción, acción, mecha",
            "Duración: 23 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 1,63GB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HU8WLceWYAAFx1H?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/gYgt5yC" },
        ]
    },



                                                                                            "gokudou-kun-manyuuki": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Jester el Aventurero [Castellano] [26/26]",
        portada: "https://pbs.twimg.com/media/HU8YxcAXQAANuo1?format=jpg&name=4096x4096",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Jester el Aventurero",
        portadaBusqueda: "https://pbs.twimg.com/media/HU8YuHpXgAAUIAo?format=jpg&name=medium",

        sinopsis: `
Jester es un héroe poco corriente con un asombroso destino. Nació en el seno de la Familia Real de Esharott, 
pero fue abandonado por las artimañas que el Satán de Darkside Empire empleó sobre su padre. Mora, reina de Darkside, 
se apiadó de él y le salvó empleando su magia. Como resultado, se convirtió en dos personas: Jester y un tipo llamado Justicia. 
Los dos jóvenes lucharon contra Satán, Jester con su Espada de Fuego y Justicia con su Espada de Hielo. 
Tras trepidantes batallas, consiguen vencer, expulsando a Satán de su propio mundo. Jester recupera el trono, 
pero abdica a favor de Justicia y parte en busca de aventuras, acompañado de una joven igual de aventurera, Roubett. Por el camino se les une Nearly, hijo de Mora, 
repudiado por sus constantes meteduras de pata y que quiere aprender a desenvolverse en el mundo, juntos comienzan el viaje.



        `,

        ficha: [
            "Titulo: Gokudou-kun Manyuuki",
            "Año: 1999",
            "Formato: Serie TV",
            "Estudio de animación: Trans Arts",
            "Demografía: Shōnen",
            "Género: Acción, aventura, comedia",
            "Duración: 23 min por capítulo",
            "Capítulos: 26/26",
            "Resolución: 640x480p (DVD-RIP)",
            "Tamaño: 4,75GB",
            "Audio: Castellano",
        ],

        capturas: "https://pbs.twimg.com/media/HU8YqL4XQAAuuLo?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/DirHKSd" },
        ]
    },


                                                                                                "kyougoku-natsuhiko-kousetsu-hyaku-monogatari": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kyougoku Natsuhiko: Kousetsu Hyaku Monogatari [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HX7cnTLXQAALUsX?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kyougoku Natsuhiko: Kousetsu Hyaku Monogatari",
        portadaBusqueda: "https://pbs.twimg.com/media/HX7cp3PXUAAmoVQ?format=jpg&name=medium",

        sinopsis: `
En un intento por darle un giro a su carrera en declive recopilando cien historias de fantasmas, <br>
el atribulado escritor Momosuke Yamaoka recorre el Japón del periodo Edo en busca de material. <br>
Durante sus viajes, el joven se adentra en las montañas, donde se encuentra con un monje llamado Mataichi. <br>
Sin hacer caso al consejo del monje de dar media vuelta, Momosuke sigue adelante y pronto es testigo de un asesinato cometido por Mataichi y sus dos compinches.<br>
 Resulta que la banda de Mataichi también investiga incidentes paranormales, con el objetivo de hacer que los culpables paguen el precio definitivo.<br>

Momosuke, que sigue buscando temas para sus historias, se cruza repetidamente con el trío de forajidos, involucrándose cada vez más en sus planes. <br>
A medida que el autor se adentra en el mundo de la oscuridad, se debate entre la moralidad de las acciones del grupo y la línea que separa a los humanos de lo sobrenatural.<br>



        `,

        ficha: [
            "Titulo: Kyougoku Natsuhiko: Kousetsu Hyaku Monogatari",
            "Año: 2003",
            "Formato: Serie TV",
            "Estudio de animación: TMS Entertainment",
            "Demografía: Seinen",
            "Género: Horror, misterio, sobrenatural",
            "Duración: 24 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 640x480p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 2,21GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HX7cuRKWQAEReud?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/woNCYK" },
        ]
    },


                                                                                                   "kampfer": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kämpfer [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HX7iaq7WIAAw3ut?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kämpfer",
        portadaBusqueda: "https://pbs.twimg.com/media/HX7iS39XEAAhZ5H?format=jpg&name=medium",

        sinopsis: `
Senou Natsuru es el típico estudiante de secundaria hasta que es elegido para ser un Kämpfer ("luchador" en alemán).<br> 
Su objetivo es derrotar a los Kämpfer del bando enemigo con ya sean pistolas, espadas o magia, según su tipo. <br>
Sin embargo, hay un par de condiciones para ser un Kämpfer: no puedes elegir serlo o no y debes de tener el cuerpo de una chica para poder acceder a tus poderes.



        `,

        ficha: [
            "Titulo: Kämpfer",
            "Año: 2009",
            "Formato: Serie TV",
            "Estudio de animación: Nomad",
            "Demografía: Seinen",
            "Género: Ecchi, harem, vida escolar, shojo-ai, acción",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12 (+9 EXTRAS)",
            "Resolución: 1920x1080p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 7,06GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HX7id9AXgAAapW2?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/Qx6Z25" },
        ]
    },


                                                                                                       "kampfer-fur-die-liebe": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kämpfer für die Liebe [Sub Español] [2/2]",
        portada: "https://pbs.twimg.com/media/HX7pdBSWQAA6r6S?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kämpfer für die Liebe",
        portadaBusqueda: "https://pbs.twimg.com/media/HX7pY5cWIAAelli?format=jpg&name=medium",

        sinopsis: `
Secuela de la serie que involucró al pobre Natsuru Sennou en un juego donde guerreras llamadas Kampfer deben luchar para sobrevivir.<br>
Y si... Natsuru se sigue convirtiendo en chica para luchar.



        `,

        ficha: [
            "Titulo: Kämpfer für die Liebe",
            "Año: 2011",
            "Formato: Especial",
            "Estudio de animación: Nomad",
            "Demografía: Seinen",
            "Género: Ecchi, harem, vida escolar, shojo-ai, acción",
            "Duración: 23 min por capítulo",
            "Capítulos: 2/2",
            "Resolución: 1280x720p (BD-RIP) (SOFT-SUBS)",
            "Tamaño: 0,98GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HX7nEaKWgAAdZaN?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/yhZ51L" },
        ]
    },



                                                                                                           "karin": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Karin [Sub Español] [24/24]",
        portada: "https://pbs.twimg.com/media/HX7toatXgAAsWn0?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Karin",
        portadaBusqueda: "https://pbs.twimg.com/media/HX7tbUeXAAEVYJQ?format=jpg&name=medium",

        sinopsis: `
Karin Maaka es una adolescente que vive en el Japón actual con su familia. <br>
Aunque parece una chica normal, guarda el secreto de ser descendiente de una larga estirpe de vampiros que emigró al país. <br>
La muchacha no sólo forma parte de un grupo rechazado socialmente sino que ella también lo es entre sus pares por no ser una "vampiresa normal", <br>
debido a que no necesita beber sangre, soporta el sol, no le gusta la oscuridad, <br>
y especialmente porque debe morder de vez en cuando a los humanos para inyectarles la sangre demás que produce.



        `,

        ficha: [
            "Titulo: Karin",
            "Año: 2005",
            "Formato: Serie TV",
            "Estudio de animación: J.C.Staff",
            "Demografía: Shōnen",
            "Género: Comedia, vampiros, romance, vida escolar",
            "Duración: 23 min por capítulo",
            "Capítulos: 24/24",
            "Resolución: 1024x576p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 3,98GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HX7tsPXWAAAkhMt?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/szDw09V" },
        ]
    },



                                                                                                               "kenkou-zenrakei-suiei-bu-umishou": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kenkou Zenrakei Suiei-bu Umishou [Sub Español] [13/13]",
        portada: "https://pbs.twimg.com/media/HYATJOTX0AAn7wT?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kenkou Zenrakei Suiei-bu Umishou",
        portadaBusqueda: "https://pbs.twimg.com/media/HYATgwFWkAA2bZC?format=jpg&name=medium",

        sinopsis: `
¡¡Bienvenidos al saludable club de natación nudista de Umisho!!<br>
Sólo son necesarios dos requisitos: depilación completa y poco apego por el uso del traje de baño.<br>

Kaname Okimura, un estudiante del Instituto Umineko Shougyou, abreviado como "Umisho", es el manager del equipo de natación del instituto,<br> 
compuesto por estudiantes a cada cual más excéntrico y raro.<br>

Entonces, una sonriente y extrovertida chica llamada Amuro Ninagawa, recién trasladada desde Okinawa, se une al club.<br> 
Su extraordinaria velocidad bajo el agua y su estilo nada ortodoxo (junto con su costumbre personal de nadar desnuda, para deleite de sus compañeros)<br>
sorprende a todos los miembros del club,<br> 
especialmente a Okimura, a quien esta le recuerda a algo parecido a una sirena que vio una sola vez cuando era pequeño y le dejó traumatizado.<br>



        `,

        ficha: [
            "Titulo: Kenkou Zenrakei Suiei-bu Umishou",
            "Año: 2007",
            "Formato: Serie TV",
            "Estudio de animación: Artland",
            "Demografía: Shōnen",
            "Género: Comedia, ecchi, deporte, vida escolar",
            "Duración: 25 min por capítulo",
            "Capítulos: 13/13",
            "Resolución: 1024x576p (TV-RIP) (HARD-SUBS)",
            "Tamaño: 2,18GB",
            "Audio: Japonés",
            "Subs: Español"
        ],

        capturas: "https://pbs.twimg.com/media/HYAUNNGWUAAseLz?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/nkeDrg9" },
        ]
    },



                                                                                                                   "kodomo-no-jikan-tv": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Kodomo no Jikan (TV) [Sub Español] [12/12]",
        portada: "https://pbs.twimg.com/media/HYAoabYXUAAQYVi?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Kodomo no Jikan (TV)",
        portadaBusqueda: "https://pbs.twimg.com/media/HYAochLWMAEhO9J?format=jpg&name=medium",

        sinopsis: `
Cuando Aoki Daisuke llega como nuevo profesor de primaria, no puede ni imaginarse lo que está a punto de pasar.<br> 
Una chiquilla de tercer grado de primaria rebelde, traviesa y descarada llamada Kokonoe Rin se enamora de él y se atreve a proclamar a los 4 vientos que es su novia;<br> 
haciéndole la vida imposible a Aoki y poniendo en más de una situación comprometida.




        `,

        ficha: [
            "Titulo: Kodomo no Jikan (TV)",
            "Año: 2007",
            "Formato: Serie TV",
            "Estudio de animación: Studio Barcelona",
            "Demografía: Seinen",
            "Género: Comedia, ecchi, vida escolar",
            "Duración: 24 min por capítulo",
            "Capítulos: 12/12",
            "Resolución: 848x480p (DVD-RIP) (HARD-SUBS)",
            "Tamaño: 2,13GB",
            "Audio: Japonés",
            "Subs: Español",
            "Contraseña: "
        ],

        capturas: "https://pbs.twimg.com/media/HYAoUdpXgAAYTh2?format=jpg&name=large",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/XZ5z8O" },
        ]
    },



                                                                                                                       "hana-no-ko-lunlun": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Hana no Ko Lunlun [Español Latino] [50/50]",
        portada: "https://pbs.twimg.com/media/HYBVx2DWgAIT9IU?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Hana no Ko Lunlun",
        portadaBusqueda: "https://pbs.twimg.com/media/HYBWR8AXAAArqZn?format=jpg&name=medium",

        sinopsis: `
El Rey del planeta de las flores se muere pero su heredero no puede tomar el trono hasta que encuentre la legendaria flor de los Siete Colores.<br> 
Una joven del mundo de los humanos tiene qeu emprender un largo viaje para encontrar la flor, <br>
en su viaje se enamorará de un hombre que guarda un gran secreto y que parece conocer a la muchacha.



        `,

        ficha: [
            "Titulo: Hana no Ko Lunlun",
            "Año: 1979",
            "Formato: Serie TV",
            "Estudio de animación: Toei Animation",
            "Demografía: Shōjo",
            "Género: Aventura, drama, chica magica",
            "Duración: 24 min por capítulo",
            "Capítulos: 50/50",
            "Resolución: 640x480p (VHS-RIP)",
            "Tamaño: 12,37GB",
            "Audio: Español Latino"
        ],

        capturas: "https://pbs.twimg.com/media/HYBWVyCWYAEXme5?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "terabox", url: "https://ouo.io/wRMIfp" },
        ]
    },




                                                                                                                       "legend-of-lemnear-kyokuguro-no-tsubasa-valkisas": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "Legend of Lemnear: Kyokuguro no Tsubasa Valkisas [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HYF4yLaXIAAXSRF?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "Legend of Lemnear: Kyokuguro no Tsubasa Valkisas",
        portadaBusqueda: "https://pbs.twimg.com/media/HYF406EX0AA6jbu?format=jpg&name=medium",

        sinopsis: `
Mientras las legiones del Señor Oscuro se extienden por todo el territorio, la única guerrera superviviente a la devastación de su aldea busca venganza.<br>

Dicha guerrera es Lemnear, la legendaria Campeona de Plata.<br>
Es tan bella como mortal, y va a la caza del mago Gardein y de su malvado maestro para obtener su venganza.<br>

Más tarde, Lemnear descubre que un mayor destino le aguarda.<br>

En su interior reside un poder casi invencible.<br>
Un poder que podría cambiar el curso de la historia y liberar a toda la humanidad.<br>
Un poder por el que el Señor Oscuro haría cualquier cosa por conseguir.



        `,

        ficha: [
            "Titulo: Legend of Lemnear: Kyokuguro no Tsubasa Valkisas",
            "Año: 1989",
            "Formato: OVA",
            "Estudio de animación: AIC",
            "Demografía: Seinen",
            "Género: Acción, aventura, fantasía",
            "Duración: 42 min",
            "Capítulos: 1/1",
            "Resolución: 702x478p (DVD-RIP) (SOFT-SUBS)",
            "Tamaño: 1,25GB",
            "Audio: Castellano, Japonés, Inglés e Italiano",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HYF46MdWIAAowD_?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/wRMIfp" },
        ]
    },


                                                                                                                       "sf-shinseiki-lensman": {
        // --- PÁGINA INDIVIDUAL (ver.html) ---
        titulo: "SF Shinseiki Lensman [Multi Audio] [1/1]",
        portada: "https://pbs.twimg.com/media/HYdtY3SXkAAJbdD?format=jpg&name=large",

        // --- BUSCADOR Y REPERTORIO ---
        tituloBusqueda: "SF Shinseiki Lensman",
        portadaBusqueda: "https://pbs.twimg.com/media/HYdtWbJWYAA_fM8?format=jpg&name=medium",

        sinopsis: `
En pleno siglo XXV... la paz de la Alianza Galáctica se ve amenazada por el imperio Boskoniano, una raza diabólica gobernada por el tirano Helmuth.<br>

A nuestro héroe, Kimball Kinisson, hijo de un expatrullero galáctico, <br>
le confían misteriosamente una lente con datos secretos del enemigo que también confiere increíbles poderes,<br> 
empujándole a enfrentarse a las peligrosas fuerzas Boskonianas.<br>

En su lucha por salvar la galaxia, Kim y su fiel aliado Buskirk recibirán el apoyo de Worsel, un Lensman, <br>
y del DJ Bill, un espía loco y salvaje, además de la preciosa enfermera Chris, que forma parte de la Patrulla Galáctica.



        `,

        ficha: [
            "Titulo: SF Shinseiki Lensman",
            "Año: 1984",
            "Formato: Película",
            "Estudio de animación: Madhouse, MK Pictures",
            "Demografía: Seinen",
            "Género: Acción, aventura, ciencia ficción",
            "Duración: 108 min",
            "Capítulos: 1/1",
            "Resolución: 640x480p (LD-RIP) (SOFT-SUBS)",
            "Tamaño: 996,65MB",
            "Audio: Castellano, Japonés, Catalán e Inglés",
            "Subs: Español e Inglés",
            "Contraseña: Anime^^"
        ],

        capturas: "https://pbs.twimg.com/media/HYds7_nWIAAgmuC?format=jpg&name=medium",

        // Enlaces oficiales (opcional): { plataforma: "Netflix", url: "..." }
        enlacesOficiales: [],

        // Descargas directas (sin secciones)
        tipoDescarga: "",
        descargas: [
            { servidor: "mediafire", url: "https://ouo.io/T15ywjL" },
        ]
    },


};