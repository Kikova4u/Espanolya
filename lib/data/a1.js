// ============================================================
// EspañolYa! — A1 Level: Complete Content (21 Days)
// Source: Instituto Cervantes Plan Curricular (PCIC) + CEFR A1
// ============================================================

export const A1_DATA = {
  id: 'a1',
  name: 'A1 — Acceso',
  title: 'Beginner',
  subtitle: 'Build your foundation in Spanish',
  description: 'Learn essential greetings, personal information, daily vocabulary, and basic grammar. By the end, you will survive daily situations in Valencia.',
  totalDays: 21,
  color: 'a1',
  weeks: [
    // ========================================================
    // WEEK 1: Primeros Pasos (First Steps)
    // ========================================================
    {
      id: 'w1',
      number: 1,
      title: 'Primeros Pasos',
      titleEn: 'First Steps',
      days: [
        // ---- DAY 1 ----
        {
          id: 'w1d1',
          day: 1,
          title: '¡Hola! Saludos y el Alfabeto',
          titleEn: 'Hello! Greetings & the Alphabet',
          tags: ['vocab', 'listening', 'spelling'],
          objective: 'Learn to greet people, say goodbye, and master the Spanish alphabet with correct pronunciation.',
          vocabulary: [
            { es: '¡Hola!', en: 'Hello!', example: '¡Hola! ¿Cómo estás?', phonetic: 'OH-lah' },
            { es: 'Buenos días', en: 'Good morning', example: 'Buenos días, señora.', phonetic: 'BWEH-nos DEE-as' },
            { es: 'Buenas tardes', en: 'Good afternoon', example: 'Buenas tardes, ¿cómo está usted?', phonetic: 'BWEH-nas TAR-des' },
            { es: 'Buenas noches', en: 'Good evening/night', example: 'Buenas noches, hasta mañana.', phonetic: 'BWEH-nas NO-ches' },
            { es: 'Adiós', en: 'Goodbye', example: 'Adiós, hasta luego.', phonetic: 'ah-DYOS' },
            { es: 'Hasta luego', en: 'See you later', example: 'Me voy. ¡Hasta luego!', phonetic: 'AHS-tah LWEH-go' },
            { es: 'Hasta mañana', en: 'See you tomorrow', example: 'Hasta mañana, buenas noches.', phonetic: 'AHS-tah mah-NYAH-nah' },
            { es: 'Por favor', en: 'Please', example: 'Un café, por favor.', phonetic: 'por fah-VOR' },
            { es: 'Gracias', en: 'Thank you', example: 'Muchas gracias por tu ayuda.', phonetic: 'GRAH-thyahs' },
            { es: 'De nada', en: "You're welcome", example: '—Gracias. —De nada.', phonetic: 'deh NAH-dah' },
            { es: '¿Qué tal?', en: 'How are you? (informal)', example: '¡Hola! ¿Qué tal?', phonetic: 'keh TAHL' },
            { es: 'Bien', en: 'Good/Well', example: 'Estoy muy bien, gracias.', phonetic: 'byehn' },
            { es: 'Perdón', en: 'Excuse me/Sorry', example: 'Perdón, ¿puede repetir?', phonetic: 'per-DON' },
            { es: 'Señor / Señora', en: 'Mr. / Mrs.', example: 'Buenos días, señor García.', phonetic: 'seh-NYOR / seh-NYOH-rah' },
          ],
          grammar: {
            title: 'El Alfabeto Español (The Spanish Alphabet)',
            explanation: 'The Spanish alphabet has 27 letters — the same as English plus the letter Ñ. Spanish pronunciation is very consistent: each letter almost always makes the same sound.',
            rules: [
              'Spanish vowels have ONE sound each: A (ah), E (eh), I (ee), O (oh), U (oo)',
              'The letter H is always SILENT in Spanish: "hola" = "oh-lah"',
              'Ñ makes a "ny" sound like in "canyon": España = es-PAH-nyah',
              'LL makes a "y" sound: "llamar" = "yah-MAR"',
              'J makes an "h" sound: "Juan" = "Hwan"',
              'The letter V sounds almost like B in Spanish',
            ],
            table: {
              headers: ['Letter', 'Name', 'Sound', 'Example'],
              rows: [
                ['A', 'a', 'ah', 'amigo'],
                ['B', 'be', 'b', 'bueno'],
                ['C', 'ce', 'k/th', 'casa, cena'],
                ['D', 'de', 'd', 'día'],
                ['E', 'e', 'eh', 'español'],
                ['F', 'efe', 'f', 'familia'],
                ['G', 'ge', 'g/h', 'gato, gente'],
                ['H', 'hache', 'silent', 'hola'],
                ['I', 'i', 'ee', 'isla'],
                ['J', 'jota', 'h', 'Juan'],
                ['K', 'ka', 'k', 'kilo'],
                ['L', 'ele', 'l', 'libro'],
                ['LL', 'elle', 'y', 'llamar'],
                ['M', 'eme', 'm', 'mamá'],
                ['N', 'ene', 'n', 'nombre'],
                ['Ñ', 'eñe', 'ny', 'España'],
                ['O', 'o', 'oh', 'otro'],
                ['P', 'pe', 'p', 'padre'],
                ['R', 'ere', 'r/rr', 'pero, perro'],
                ['S', 'ese', 's', 'sí'],
                ['T', 'te', 't', 'teléfono'],
                ['U', 'u', 'oo', 'usted'],
                ['V', 'uve', 'b', 'Valencia'],
                ['Z', 'zeta', 'th', 'zapato'],
              ]
            },
            examples: [
              { es: '¡Hola! Buenos días.', en: 'Hello! Good morning.' },
              { es: 'Adiós, hasta mañana.', en: 'Goodbye, see you tomorrow.' },
              { es: '¿Qué tal? —Bien, gracias.', en: "How are you? —Good, thank you." },
            ]
          },
          reading: {
            title: 'Primer Encuentro (First Encounter)',
            text: '¡Hola! Buenos días. Me llamo María. ¿Qué tal? —Hola, María. Bien, gracias. Me llamo Juan. Mucho gusto. —Mucho gusto, Juan. ¿Eres de Valencia? —Sí, soy de Valencia. —¡Qué bien! Adiós, hasta luego. —Hasta luego, María.',
            translation: "Hello! Good morning. My name is María. How are you? —Hello, María. Good, thanks. My name is Juan. Nice to meet you. —Nice to meet you, Juan. Are you from Valencia? —Yes, I'm from Valencia. —How nice! Goodbye, see you later. —See you later, María.",
            questions: [
              { q: 'How does María greet Juan?', options: ['Buenas noches', 'Buenos días', 'Buenas tardes'], correct: 1 },
              { q: 'What does "Mucho gusto" mean?', options: ['See you later', 'Thank you', 'Nice to meet you'], correct: 2 },
              { q: 'Where is Juan from?', options: ['Madrid', 'Valencia', 'Barcelona'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write a short greeting introducing yourself. Include: your name, a greeting, and a goodbye. Use the vocabulary from today\'s lesson.',
            hints: ['¡Hola!', 'Me llamo...', 'Mucho gusto', 'Adiós / Hasta luego'],
            sampleAnswer: '¡Hola! Buenos días. Me llamo Mamoune. ¿Qué tal? Mucho gusto. Adiós, hasta luego.'
          },
          spelling: [
            { word: 'hola', hint: 'greeting' },
            { word: 'gracias', hint: 'thank you' },
            { word: 'adiós', hint: 'goodbye' },
            { word: 'buenas', hint: 'good (feminine plural)' },
            { word: 'noches', hint: 'nights' },
          ],
          dialogue: [
            { speaker: 'A', name: 'María', es: '¡Hola! Buenos días. ¿Qué tal?', en: 'Hello! Good morning. How are you?' },
            { speaker: 'B', name: 'You', es: '¡Hola! Bien, gracias. ¿Y tú?', en: 'Hello! Good, thank you. And you?' },
            { speaker: 'A', name: 'María', es: 'Muy bien. Me llamo María. ¿Cómo te llamas?', en: "Very good. My name is María. What's your name?" },
            { speaker: 'B', name: 'You', es: 'Me llamo Mamoune. Mucho gusto.', en: 'My name is Mamoune. Nice to meet you.' },
            { speaker: 'A', name: 'María', es: 'Mucho gusto, Mamoune. Hasta luego.', en: 'Nice to meet you, Mamoune. See you later.' },
            { speaker: 'B', name: 'You', es: '¡Hasta luego, María!', en: 'See you later, María!' },
          ],
          exercises: [
            { type: 'multiple_choice', question: 'How do you say "Good afternoon" in Spanish?', options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Buenas mañanas'], correct: 1 },
            { type: 'multiple_choice', question: 'What does "Hasta mañana" mean?', options: ['See you later', 'Goodbye', 'See you tomorrow', 'Good morning'], correct: 2 },
            { type: 'fill_blank', question: '¡___! ¿Qué tal?', answer: 'Hola', hint: 'A common greeting' },
            { type: 'fill_blank', question: 'Un café, ___ ___.', answer: 'por favor', hint: 'How to say please' },
            { type: 'multiple_choice', question: 'Which letter is SILENT in Spanish?', options: ['Ñ', 'H', 'J', 'R'], correct: 1 },
          ],
          valenciaTip: {
            title: '¡Bienvenido a Valencia!',
            text: 'In Valencia, you might also hear "Bon dia" (Good morning) in Valencian (Valencià), the local co-official language. Most people speak Castellano (Spanish), but knowing a few Valencian words like "Bon dia" and "Adéu" (Goodbye) will impress locals! Valencian is similar to Catalan.'
          }
        },

        // ---- DAY 2 ----
        {
          id: 'w1d2',
          day: 2,
          title: '¿Quién soy? Información Personal',
          titleEn: 'Who am I? Personal Information',
          tags: ['vocab', 'grammar', 'writing'],
          objective: 'Learn to introduce yourself, ask for and give personal information using the verb SER.',
          vocabulary: [
            { es: 'nombre', en: 'name', example: 'Mi nombre es Mamoune.', phonetic: 'NOM-breh' },
            { es: 'apellido', en: 'surname', example: 'Mi primer apellido es García.', phonetic: 'ah-peh-YEE-doh' },
            { es: 'nacionalidad', en: 'nationality', example: '¿Cuál es tu nacionalidad?', phonetic: 'nah-thyoh-nah-lee-DAHD' },
            { es: 'dirección', en: 'address', example: 'Mi dirección es calle Valencia, 5.', phonetic: 'dee-rek-THYON' },
            { es: 'llamarse', en: 'to be called', example: 'Me llamo Mamoune.', phonetic: 'yah-MAR-seh' },
            { es: 'ser', en: 'to be', example: 'Soy de Valencia.', phonetic: 'sehr' },
            { es: 'yo', en: 'I', example: 'Yo soy estudiante.', phonetic: 'yoh' },
            { es: 'tú', en: 'you (informal)', example: '¿Tú eres español?', phonetic: 'too' },
            { es: 'él / ella', en: 'he / she', example: 'Él es mi amigo.', phonetic: 'ehl / EH-yah' },
            { es: 'usted', en: 'you (formal)', example: '¿De dónde es usted?', phonetic: 'oos-TEHD' },
            { es: 'país', en: 'country', example: '¿De qué país eres?', phonetic: 'pah-EES' },
            { es: 'ciudad', en: 'city', example: 'Valencia es una ciudad bonita.', phonetic: 'thyoo-DAHD' },
            { es: 'calle', en: 'street', example: 'Vivo en la calle Mayor.', phonetic: 'KAH-yeh' },
          ],
          grammar: {
            title: 'El Verbo SER (The Verb "To Be")',
            explanation: 'SER is one of the two "to be" verbs in Spanish. Use SER for permanent characteristics: identity, nationality, profession, origin, personality.',
            rules: [
              'SER is for PERMANENT/essential things: who you ARE',
              'Use SER for: nationality (Soy español), profession (Soy doctor), origin (Soy de Valencia)',
              'Use SER with adjectives that describe inherent qualities: Ella es inteligente',
              'In Spanish, subject pronouns (yo, tú, él) are often DROPPED because the verb conjugation tells you who is speaking',
            ],
            table: {
              headers: ['Pronoun', 'SER', 'Example'],
              rows: [
                ['Yo', 'soy', 'Yo soy Mamoune'],
                ['Tú', 'eres', '¿Tú eres de aquí?'],
                ['Él/Ella/Usted', 'es', 'Ella es española'],
                ['Nosotros/as', 'somos', 'Somos amigos'],
                ['Vosotros/as', 'sois', '¿Sois estudiantes?'],
                ['Ellos/Ellas/Ustedes', 'son', 'Son de Madrid'],
              ]
            },
            examples: [
              { es: 'Soy Mamoune. Soy de Valencia.', en: "I'm Mamoune. I'm from Valencia." },
              { es: '¿Eres español? —No, no soy español.', en: "Are you Spanish? —No, I'm not Spanish." },
              { es: 'Ella es profesora.', en: 'She is a teacher.' },
            ]
          },
          reading: {
            title: 'Un Nuevo Vecino (A New Neighbor)',
            text: 'Me llamo Carlos y soy español. Soy de Valencia. Soy ingeniero y trabajo en una oficina en el centro de la ciudad. Mi dirección es calle Colón, número 15. Tengo un vecino nuevo. Se llama Ahmed. Él es de Marruecos y ahora vive en Valencia. Ahmed es estudiante en la universidad.',
            translation: "My name is Carlos and I'm Spanish. I'm from Valencia. I'm an engineer and I work in an office in the city center. My address is Colón street, number 15. I have a new neighbor. His name is Ahmed. He's from Morocco and now he lives in Valencia. Ahmed is a student at the university.",
            questions: [
              { q: '¿De dónde es Carlos?', options: ['Madrid', 'Barcelona', 'Valencia'], correct: 2 },
              { q: '¿Qué profesión tiene Carlos?', options: ['Profesor', 'Ingeniero', 'Médico'], correct: 1 },
              { q: '¿De dónde es Ahmed?', options: ['España', 'Marruecos', 'Francia'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write a short paragraph about yourself. Include: your name, where you are from, your nationality, and where you live now. Use the verb SER.',
            hints: ['Me llamo...', 'Soy de...', 'Soy + nationality', 'Vivo en Valencia'],
            sampleAnswer: 'Me llamo Mamoune. Soy de Marruecos. No soy español, pero ahora vivo en Valencia. Valencia es una ciudad muy bonita.'
          },
          spelling: [
            { word: 'nombre', hint: 'name' },
            { word: 'apellido', hint: 'surname' },
            { word: 'ciudad', hint: 'city' },
            { word: 'español', hint: 'Spanish' },
            { word: 'dirección', hint: 'address' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Recepcionista', es: 'Buenos días. ¿Cómo se llama usted?', en: "Good morning. What's your name?" },
            { speaker: 'B', name: 'You', es: 'Me llamo Mamoune.', en: 'My name is Mamoune.' },
            { speaker: 'A', name: 'Recepcionista', es: '¿De dónde es usted?', en: 'Where are you from?' },
            { speaker: 'B', name: 'You', es: 'Soy de Marruecos, pero vivo en Valencia.', en: "I'm from Morocco, but I live in Valencia." },
            { speaker: 'A', name: 'Recepcionista', es: '¿Cuál es su dirección en Valencia?', en: "What's your address in Valencia?" },
            { speaker: 'B', name: 'You', es: 'Calle Colón, número 10.', en: 'Colón street, number 10.' },
            { speaker: 'A', name: 'Recepcionista', es: 'Gracias. Bienvenido a Valencia.', en: 'Thank you. Welcome to Valencia.' },
          ],
          exercises: [
            { type: 'multiple_choice', question: 'How do you say "I am" in Spanish (with SER)?', options: ['Eres', 'Soy', 'Es', 'Somos'], correct: 1 },
            { type: 'fill_blank', question: 'Ella ___ profesora. (she is a teacher)', answer: 'es', hint: 'Conjugation of SER for ella' },
            { type: 'fill_blank', question: '¿De dónde ___ tú? (where are you from?)', answer: 'eres', hint: 'Conjugation of SER for tú' },
            { type: 'multiple_choice', question: 'How do you ask "What is your name?" formally?', options: ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Qué tal?', '¿De dónde eres?'], correct: 1 },
            { type: 'fill_blank', question: 'Nosotros ___ estudiantes. (we are students)', answer: 'somos', hint: 'SER for nosotros' },
          ],
          valenciaTip: {
            title: 'El Empadronamiento',
            text: 'When you move to Valencia, one of the first things you\'ll need to do is "empadronarse" — register at the local Ayuntamiento (City Hall). You\'ll need your passport, rental contract, and say: "Quiero empadronarme, por favor" (I want to register, please). This certificate is essential for accessing public services.'
          }
        },

        // ---- DAY 3 ----
        {
          id: 'w1d3',
          day: 3,
          title: 'Los Números y la Edad',
          titleEn: 'Numbers & Age',
          tags: ['vocab', 'grammar', 'spelling', 'listening'],
          objective: 'Master numbers 0-100, learn to tell your age, and use the verb TENER.',
          vocabulary: [
            { es: 'cero', en: '0', example: 'Cero goles.', phonetic: 'THEH-roh' },
            { es: 'uno, dos, tres', en: '1, 2, 3', example: 'Uno, dos, tres... ¡vamos!', phonetic: 'OO-noh, dohs, trehs' },
            { es: 'cuatro, cinco, seis', en: '4, 5, 6', example: 'Tengo cinco euros.', phonetic: 'KWAH-troh, THEEN-koh, says' },
            { es: 'siete, ocho, nueve, diez', en: '7, 8, 9, 10', example: 'Son las diez de la mañana.', phonetic: 'SYEH-teh, OH-choh, NWEH-beh, dyeth' },
            { es: 'once, doce, trece', en: '11, 12, 13', example: 'Son las doce del mediodía.', phonetic: 'ON-theh, DOH-theh, TREH-theh' },
            { es: 'catorce, quince', en: '14, 15', example: 'Tiene quince años.', phonetic: 'ka-TOR-theh, KEEN-theh' },
            { es: 'veinte', en: '20', example: 'Tengo veinte euros.', phonetic: 'BAYN-teh' },
            { es: 'treinta, cuarenta, cincuenta', en: '30, 40, 50', example: 'Tiene cuarenta años.', phonetic: 'TRAYN-tah, kwah-REN-tah, theen-KWEN-tah' },
            { es: 'sesenta, setenta, ochenta', en: '60, 70, 80', example: 'Mi abuelo tiene ochenta años.', phonetic: 'seh-SEN-tah, seh-TEN-tah, oh-CHEN-tah' },
            { es: 'noventa, cien', en: '90, 100', example: 'Cien por cien.', phonetic: 'noh-BEN-tah, thyehn' },
            { es: 'edad', en: 'age', example: '¿Cuál es tu edad?', phonetic: 'eh-DAHD' },
            { es: 'años', en: 'years', example: 'Tengo 25 años.', phonetic: 'AH-nyos' },
            { es: 'teléfono', en: 'telephone', example: '¿Cuál es tu número de teléfono?', phonetic: 'teh-LEH-foh-noh' },
          ],
          grammar: {
            title: 'El Verbo TENER (The Verb "To Have")',
            explanation: 'TENER means "to have" but in Spanish it\'s also used for AGE. Instead of "I am 25 years old," Spanish says "I HAVE 25 years" — Tengo 25 años.',
            rules: [
              'TENER = to have, but also used for age: Tengo 25 años (I am 25 years old)',
              'TENER is irregular — memorize its conjugation!',
              'TENER is also used for: tener hambre (to be hungry), tener sed (to be thirsty), tener frío (to be cold), tener calor (to be hot)',
              'For compound numbers: 21-29 are one word (veintiuno, veintidós...), 31-99 use "y" (treinta y uno, cuarenta y dos)',
            ],
            table: {
              headers: ['Pronoun', 'TENER', 'Example'],
              rows: [
                ['Yo', 'tengo', 'Tengo 25 años'],
                ['Tú', 'tienes', '¿Cuántos años tienes?'],
                ['Él/Ella/Usted', 'tiene', 'Ella tiene 30 años'],
                ['Nosotros/as', 'tenemos', 'Tenemos dos hijos'],
                ['Vosotros/as', 'tenéis', '¿Tenéis hambre?'],
                ['Ellos/Ellas/Ustedes', 'tienen', 'Ellos tienen un perro'],
              ]
            },
            examples: [
              { es: '¿Cuántos años tienes? —Tengo veinticinco años.', en: "How old are you? —I'm 25 years old." },
              { es: 'Mi madre tiene cincuenta y dos años.', en: 'My mother is 52 years old.' },
              { es: '¿Tienes teléfono? —Sí, mi número es el 655 432 100.', en: 'Do you have a phone? —Yes, my number is 655 432 100.' },
            ]
          },
          reading: {
            title: 'La Familia de Ana (Ana\'s Family)',
            text: 'Ana tiene treinta años y vive en Valencia. Su padre tiene sesenta y cinco años y su madre tiene sesenta y dos. Ana tiene un hermano. Se llama Pablo y tiene veintisiete años. El número de teléfono de Ana es el 655 123 456. La dirección de Ana es calle Ruzafa, número cuarenta y tres.',
            translation: "Ana is 30 years old and lives in Valencia. Her father is 65 and her mother is 62. Ana has a brother. His name is Pablo and he is 27 years old. Ana's phone number is 655 123 456. Ana's address is Ruzafa street, number 43.",
            questions: [
              { q: '¿Cuántos años tiene Ana?', options: ['Veintisiete', 'Treinta', 'Treinta y tres'], correct: 1 },
              { q: '¿Cuántos años tiene el padre de Ana?', options: ['Sesenta y dos', 'Sesenta y cinco', 'Setenta'], correct: 1 },
              { q: '¿Cómo se llama el hermano de Ana?', options: ['Pedro', 'Pablo', 'Carlos'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write about yourself and your family\'s ages. How old are you? How old are your parents? Do you have brothers or sisters? Use TENER and numbers.',
            hints: ['Tengo ... años', 'Mi padre tiene ...', 'Mi madre tiene ...', 'Tengo un/una hermano/a'],
            sampleAnswer: 'Tengo veinticinco años. Mi padre tiene cincuenta y cinco años y mi madre tiene cincuenta y dos. Tengo dos hermanos. Mi hermano tiene veinte años y mi hermana tiene dieciocho años.'
          },
          spelling: [
            { word: 'quince', hint: '15' },
            { word: 'veinte', hint: '20' },
            { word: 'cuarenta', hint: '40' },
            { word: 'teléfono', hint: 'phone' },
            { word: 'ochenta', hint: '80' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Doctor', es: 'Bienvenido. ¿Cómo se llama?', en: "Welcome. What's your name?" },
            { speaker: 'B', name: 'You', es: 'Me llamo Mamoune.', en: 'My name is Mamoune.' },
            { speaker: 'A', name: 'Doctor', es: '¿Cuántos años tiene?', en: 'How old are you?' },
            { speaker: 'B', name: 'You', es: 'Tengo veinticinco años.', en: "I'm 25 years old." },
            { speaker: 'A', name: 'Doctor', es: '¿Tiene usted un número de teléfono?', en: 'Do you have a phone number?' },
            { speaker: 'B', name: 'You', es: 'Sí, mi número es el 655 789 012.', en: 'Yes, my number is 655 789 012.' },
          ],
          exercises: [
            { type: 'fill_blank', question: '¿Cuántos años ___? —___ treinta años.', answer: 'tienes, Tengo', hint: 'TENER conjugation for tú and yo' },
            { type: 'multiple_choice', question: 'How do you say 47 in Spanish?', options: ['Cuarenta y siete', 'Cuatro siete', 'Cincuenta y siete', 'Cuarenta siete'], correct: 0 },
            { type: 'multiple_choice', question: '"I am hungry" in Spanish uses which verb?', options: ['SER', 'ESTAR', 'TENER', 'HABER'], correct: 2 },
            { type: 'fill_blank', question: 'Mi madre ___ sesenta años. (has/is)', answer: 'tiene', hint: 'TENER for ella' },
            { type: 'multiple_choice', question: 'How do you say 21 in Spanish?', options: ['Veinte y uno', 'Veintiuna', 'Veintiuno', 'Veinti uno'], correct: 2 },
          ],
          valenciaTip: {
            title: 'Spanish Phone Numbers',
            text: 'Spanish phone numbers have 9 digits. Mobile numbers start with 6 or 7. Valencia landlines start with 96. When giving your number, group digits in pairs: "seiscientos cincuenta y cinco, doce, treinta y cuatro, cincuenta y seis" for 655 12 34 56. Learn to understand numbers by ear — you\'ll need this at banks, doctors, and offices!'
          }
        },

        // ---- DAY 4 ----
        {
          id: 'w1d4',
          day: 4,
          title: 'Mi Familia',
          titleEn: 'My Family',
          tags: ['vocab', 'grammar', 'reading', 'writing'],
          objective: 'Learn family vocabulary, possessive adjectives (mi, tu, su), and gender agreement.',
          vocabulary: [
            { es: 'familia', en: 'family', example: 'Mi familia es grande.', phonetic: 'fah-MEE-lyah' },
            { es: 'padre / madre', en: 'father / mother', example: 'Mi padre se llama Carlos.', phonetic: 'PAH-dreh / MAH-dreh' },
            { es: 'papá / mamá', en: 'dad / mom', example: 'Mamá, ¿dónde está papá?', phonetic: 'pah-PAH / mah-MAH' },
            { es: 'hijo / hija', en: 'son / daughter', example: 'Tiene dos hijos y una hija.', phonetic: 'EE-hoh / EE-hah' },
            { es: 'hermano / hermana', en: 'brother / sister', example: 'Mi hermana tiene veinte años.', phonetic: 'er-MAH-noh / er-MAH-nah' },
            { es: 'abuelo / abuela', en: 'grandfather / grandmother', example: 'Mi abuela vive en el pueblo.', phonetic: 'ah-BWEH-loh / ah-BWEH-lah' },
            { es: 'tío / tía', en: 'uncle / aunt', example: 'Mi tío vive en Madrid.', phonetic: 'TEE-oh / TEE-ah' },
            { es: 'primo / prima', en: 'cousin (m/f)', example: 'Tengo tres primos.', phonetic: 'PREE-moh / PREE-mah' },
            { es: 'marido / mujer', en: 'husband / wife', example: 'Mi marido se llama Pedro.', phonetic: 'mah-REE-doh / moo-HEHR' },
            { es: 'novio / novia', en: 'boyfriend / girlfriend', example: 'Mi novio es de Valencia.', phonetic: 'NOH-byoh / NOH-byah' },
            { es: 'nieto / nieta', en: 'grandson / granddaughter', example: 'Tiene cuatro nietos.', phonetic: 'NYEH-toh / NYEH-tah' },
            { es: 'sobrino / sobrina', en: 'nephew / niece', example: 'Mi sobrina tiene cinco años.', phonetic: 'soh-BREE-noh / soh-BREE-nah' },
          ],
          grammar: {
            title: 'Adjetivos Posesivos y Género (Possessives & Gender)',
            explanation: 'Possessive adjectives show ownership. In Spanish, they must agree with the NOUN they describe (not the owner). Also, all nouns in Spanish are masculine or feminine.',
            rules: [
              'MI/MIS = my: mi padre, mis padres',
              'TU/TUS = your (informal): tu hermano, tus hermanos',
              'SU/SUS = his/her/your(formal)/their: su familia, sus hijos',
              'NUESTRO/A/OS/AS = our: nuestro padre, nuestra madre',
              'Gender: Most nouns ending in -O are masculine, most ending in -A are feminine',
              'Plural: add -S to vowels (padre → padres), -ES to consonants (ciudad → ciudades)',
            ],
            table: {
              headers: ['English', 'Singular', 'Plural'],
              rows: [
                ['my', 'mi', 'mis'],
                ['your (informal)', 'tu', 'tus'],
                ['his/her/your (formal)', 'su', 'sus'],
                ['our', 'nuestro/a', 'nuestros/as'],
                ['your (plural)', 'vuestro/a', 'vuestros/as'],
                ['their', 'su', 'sus'],
              ]
            },
            examples: [
              { es: 'Mi madre se llama Ana.', en: 'My mother is called Ana.' },
              { es: '¿Cuántos hermanos tienes? —Tengo dos hermanos.', en: 'How many siblings do you have? —I have two siblings.' },
              { es: 'Sus padres viven en Madrid.', en: 'His/Her parents live in Madrid.' },
            ]
          },
          reading: {
            title: 'La Familia García (The García Family)',
            text: 'La familia García vive en Valencia. El padre se llama Antonio y tiene sesenta años. La madre se llama Carmen y tiene cincuenta y ocho años. Tienen tres hijos: María, Pablo y Luis. María tiene treinta y dos años y está casada. Su marido se llama Jorge. Pablo tiene veintiocho años y es soltero. Luis tiene veinticuatro años y tiene una novia, Elena. Los abuelos viven en un pueblo cerca de Valencia.',
            translation: "The García family lives in Valencia. The father is called Antonio and is 60 years old. The mother is called Carmen and is 58. They have three children: María, Pablo, and Luis. María is 32 and is married. Her husband is called Jorge. Pablo is 28 and is single. Luis is 24 and has a girlfriend, Elena. The grandparents live in a village near Valencia.",
            questions: [
              { q: '¿Cuántos hijos tienen Antonio y Carmen?', options: ['Dos', 'Tres', 'Cuatro'], correct: 1 },
              { q: '¿Quién está casada?', options: ['Elena', 'Carmen', 'María'], correct: 2 },
              { q: '¿Dónde viven los abuelos?', options: ['En Valencia', 'En Madrid', 'En un pueblo cerca de Valencia'], correct: 2 },
            ]
          },
          writing: {
            prompt: 'Describe your family in Spanish. Include at least 4 family members, their names, ages, and where they live. Use possessive adjectives (mi, mis, su).',
            hints: ['Mi padre se llama...', 'Tiene ... años', 'Vive en...', 'Tengo ... hermanos/as'],
            sampleAnswer: 'Mi familia no es muy grande. Mi padre se llama Hassan y tiene cincuenta y cinco años. Mi madre se llama Fatima y tiene cincuenta años. Tengo un hermano, Ali, que tiene veintidós años. Mis padres viven en Marruecos, pero yo vivo en Valencia.'
          },
          spelling: [
            { word: 'familia', hint: 'family' },
            { word: 'hermano', hint: 'brother' },
            { word: 'abuelo', hint: 'grandfather' },
            { word: 'sobrino', hint: 'nephew' },
            { word: 'nuestro', hint: 'our (m.)' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Amigo', es: '¿Tienes hermanos?', en: 'Do you have siblings?' },
            { speaker: 'B', name: 'You', es: 'Sí, tengo un hermano y una hermana.', en: 'Yes, I have a brother and a sister.' },
            { speaker: 'A', name: 'Amigo', es: '¿Cómo se llaman?', en: "What are their names?" },
            { speaker: 'B', name: 'You', es: 'Mi hermano se llama Ali y mi hermana se llama Sara.', en: "My brother's name is Ali and my sister's name is Sara." },
            { speaker: 'A', name: 'Amigo', es: '¿Cuántos años tienen?', en: 'How old are they?' },
            { speaker: 'B', name: 'You', es: 'Ali tiene veintidós años y Sara tiene dieciocho.', en: 'Ali is 22 and Sara is 18.' },
            { speaker: 'A', name: 'Amigo', es: '¡Qué bien! ¿Y tus padres viven en Valencia?', en: 'How nice! And do your parents live in Valencia?' },
            { speaker: 'B', name: 'You', es: 'No, mis padres viven en Marruecos.', en: 'No, my parents live in Morocco.' },
          ],
          exercises: [
            { type: 'multiple_choice', question: 'How do you say "my brothers" in Spanish?', options: ['Mi hermanos', 'Mis hermanos', 'Mí hermanos', 'Mis hermanas'], correct: 1 },
            { type: 'fill_blank', question: '___ padre se llama Antonio. (his/her)', answer: 'Su', hint: 'Third person possessive' },
            { type: 'multiple_choice', question: '"Abuela" means:', options: ['Aunt', 'Grandmother', 'Mother-in-law', 'Sister'], correct: 1 },
            { type: 'fill_blank', question: 'Tengo dos ___. (brothers)', answer: 'hermanos', hint: 'Plural of hermano' },
            { type: 'multiple_choice', question: 'What is the feminine form of "primo"?', options: ['Primoa', 'Prima', 'Primas', 'Primera'], correct: 1 },
          ],
          valenciaTip: {
            title: 'Spanish Family Culture',
            text: 'In Spain, family (familia) is very important. Sunday lunch with the extended family is a tradition. In Valencia, families often share a big paella on Sundays. People use two surnames: father\'s first surname + mother\'s first surname. So "María García López" has father García, mother López. You\'ll notice this on your NIE paperwork!'
          }
        },

        // ---- DAY 5 ----
        {
          id: 'w1d5',
          day: 5,
          title: 'Profesiones y Trabajo',
          titleEn: 'Jobs & Professions',
          tags: ['vocab', 'grammar', 'reading', 'spelling'],
          objective: 'Learn job vocabulary, the difference between SER and ESTAR, and definite/indefinite articles.',
          vocabulary: [
            { es: 'profesión', en: 'profession', example: '¿Cuál es tu profesión?', phonetic: 'proh-feh-SYON' },
            { es: 'médico/a', en: 'doctor', example: 'Soy médico en el hospital.', phonetic: 'MEH-dee-koh' },
            { es: 'profesor/a', en: 'teacher', example: 'Mi madre es profesora.', phonetic: 'proh-feh-SOR' },
            { es: 'abogado/a', en: 'lawyer', example: 'Mi padre es abogado.', phonetic: 'ah-boh-GAH-doh' },
            { es: 'ingeniero/a', en: 'engineer', example: 'Ella es ingeniera.', phonetic: 'een-heh-NYEH-roh' },
            { es: 'camarero/a', en: 'waiter/waitress', example: 'El camarero es muy amable.', phonetic: 'kah-mah-REH-roh' },
            { es: 'estudiante', en: 'student', example: 'Soy estudiante de español.', phonetic: 'ehs-too-DYAN-teh' },
            { es: 'trabajar', en: 'to work', example: 'Trabajo en una oficina.', phonetic: 'trah-bah-HAR' },
            { es: 'oficina', en: 'office', example: 'La oficina está en el centro.', phonetic: 'oh-fee-THEE-nah' },
            { es: 'empresa', en: 'company', example: 'Trabajo en una empresa grande.', phonetic: 'ehm-PREH-sah' },
            { es: 'jefe/a', en: 'boss', example: 'Mi jefe es muy simpático.', phonetic: 'HEH-feh' },
            { es: 'compañero/a', en: 'colleague', example: 'Mi compañera se llama Ana.', phonetic: 'kohm-pah-NYEH-roh' },
            { es: 'dependiente/a', en: 'shop assistant', example: 'La dependienta me ayuda.', phonetic: 'deh-pen-DYEHN-teh' },
          ],
          grammar: {
            title: 'SER vs ESTAR — Introduction + Artículos',
            explanation: 'Both SER and ESTAR mean "to be" but they are used differently. Also, Spanish has articles that change based on gender and number.',
            rules: [
              'SER = permanent: identity, nationality, profession, personality → Soy profesor',
              'ESTAR = temporary/location: emotions, location, conditions → Estoy en Valencia',
              'Definite articles: el (the, m.), la (the, f.), los (the, m.pl.), las (the, f.pl.)',
              'Indefinite articles: un (a, m.), una (a, f.), unos (some, m.), unas (some, f.)',
              'For professions with SER, Spanish does NOT use articles: "Soy médico" (not "Soy un médico")',
            ],
            table: {
              headers: ['Pronoun', 'ESTAR', 'Example'],
              rows: [
                ['Yo', 'estoy', 'Estoy en Valencia'],
                ['Tú', 'estás', '¿Dónde estás?'],
                ['Él/Ella/Usted', 'está', 'Ella está contenta'],
                ['Nosotros/as', 'estamos', 'Estamos en casa'],
                ['Vosotros/as', 'estáis', '¿Cómo estáis?'],
                ['Ellos/Ellas/Ustedes', 'están', 'Están en la oficina'],
              ]
            },
            examples: [
              { es: 'Soy médico. Estoy en el hospital.', en: "I'm a doctor. I'm at the hospital." },
              { es: 'La oficina está en el centro de Valencia.', en: 'The office is in the center of Valencia.' },
              { es: 'Él es abogado pero hoy está en casa.', en: "He's a lawyer but today he's at home." },
            ]
          },
          reading: {
            title: 'Un Día de Trabajo (A Work Day)',
            text: 'Pedro es camarero en un restaurante en el centro de Valencia. Trabaja de martes a sábado. Su horario es de diez de la mañana a seis de la tarde. Le gusta su trabajo porque habla con muchas personas. Su compañera de trabajo se llama Lucía. Ella es estudiante de la universidad y trabaja los fines de semana. El jefe del restaurante se llama Antonio y es muy simpático.',
            translation: "Pedro is a waiter in a restaurant in the center of Valencia. He works from Tuesday to Saturday. His schedule is from 10am to 6pm. He likes his job because he talks to many people. His work colleague is called Lucía. She is a university student and works on weekends. The restaurant's boss is called Antonio and he's very nice.",
            questions: [
              { q: '¿Qué profesión tiene Pedro?', options: ['Profesor', 'Camarero', 'Médico'], correct: 1 },
              { q: '¿Dónde trabaja Lucía?', options: ['En una oficina', 'En el restaurante', 'En un hospital'], correct: 1 },
              { q: '¿Cómo es el jefe?', options: ['Enfadado', 'Simpático', 'Serio'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write about your profession or what you study. Where do you work or study? What do your family members do for work? Use SER for professions and ESTAR for locations.',
            hints: ['Soy...', 'Trabajo en...', 'Mi padre es...', 'La oficina está en...'],
            sampleAnswer: 'Soy ingeniero. Trabajo en una empresa de tecnología. Mi oficina está en el centro de Valencia. Mi padre es profesor y mi madre es médica. Mi hermano es estudiante en la universidad.'
          },
          spelling: [
            { word: 'profesor', hint: 'teacher' },
            { word: 'oficina', hint: 'office' },
            { word: 'empresa', hint: 'company' },
            { word: 'trabajo', hint: 'work/job' },
            { word: 'camarero', hint: 'waiter' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Nuevo Amigo', es: '¿A qué te dedicas?', en: 'What do you do for a living?' },
            { speaker: 'B', name: 'You', es: 'Soy ingeniero. Trabajo en una empresa de tecnología.', en: "I'm an engineer. I work at a tech company." },
            { speaker: 'A', name: 'Nuevo Amigo', es: '¡Qué interesante! ¿Dónde está tu oficina?', en: "How interesting! Where's your office?" },
            { speaker: 'B', name: 'You', es: 'Está en el centro de Valencia, cerca de la plaza del Ayuntamiento.', en: "It's in the center of Valencia, near City Hall square." },
            { speaker: 'A', name: 'Nuevo Amigo', es: '¿Te gusta tu trabajo?', en: 'Do you like your job?' },
            { speaker: 'B', name: 'You', es: 'Sí, me gusta mucho. Mis compañeros son muy simpáticos.', en: 'Yes, I like it a lot. My colleagues are very nice.' },
          ],
          exercises: [
            { type: 'multiple_choice', question: '"Soy profesor" or "Estoy profesor"?', options: ['Soy profesor', 'Estoy profesor'], correct: 0 },
            { type: 'fill_blank', question: 'La oficina ___ en el centro. (is located)', answer: 'está', hint: 'Location uses ESTAR' },
            { type: 'multiple_choice', question: 'Which is the correct feminine form of "camarero"?', options: ['Camarera', 'Camareroa', 'Camarerita', 'Camarerona'], correct: 0 },
            { type: 'fill_blank', question: '¿A qué te ___? (what do you do for a living?)', answer: 'dedicas', hint: 'The verb "dedicarse"' },
            { type: 'multiple_choice', question: '"The company" in Spanish is:', options: ['El empresa', 'La empresa', 'Un empresa', 'Las empresa'], correct: 1 },
          ],
          valenciaTip: {
            title: 'Work Culture in Valencia',
            text: 'Valencia has a growing tech scene, especially in the Ruzafa and Ciudad de las Ciencias areas. The typical Spanish work schedule includes a long lunch break (2–4 PM). Many offices work "jornada intensiva" (8 AM–3 PM) in summer (June–September). Networking often happens over caña y tapas (beer and tapas) after work!'
          }
        },

        // ---- DAY 6: REVIEW ----
        {
          id: 'w1d6',
          day: 6,
          title: '📝 Repaso Semanal',
          titleEn: 'Weekly Review',
          tags: ['review', 'writing', 'spelling'],
          objective: 'Review all vocabulary, grammar, reading, and writing from Week 1. Test yourself on greetings, personal info, numbers, family, and jobs.',
          vocabulary: [],
          grammar: {
            title: 'Week 1 Grammar Summary',
            explanation: 'This week you learned the Spanish alphabet, subject pronouns, and three essential verbs: SER, TENER, and ESTAR. Let\'s review them all together.',
            rules: [
              'SER = permanent identity (nationality, profession, personality)',
              'ESTAR = temporary states and locations',
              'TENER = to have + used for age (Tengo 25 años)',
              'Possessives: mi/tu/su + singular noun, mis/tus/sus + plural noun',
              'Gender: -o = masculine, -a = feminine (usually)',
              'Articles: el/la/los/las (definite), un/una/unos/unas (indefinite)',
            ],
            table: {
              headers: ['Pronoun', 'SER', 'ESTAR', 'TENER'],
              rows: [
                ['Yo', 'soy', 'estoy', 'tengo'],
                ['Tú', 'eres', 'estás', 'tienes'],
                ['Él/Ella', 'es', 'está', 'tiene'],
                ['Nosotros', 'somos', 'estamos', 'tenemos'],
                ['Vosotros', 'sois', 'estáis', 'tenéis'],
                ['Ellos', 'son', 'están', 'tienen'],
              ]
            },
            examples: [
              { es: 'Me llamo Mamoune. Soy de Marruecos. Tengo 25 años. Estoy en Valencia.', en: "My name is Mamoune. I'm from Morocco. I'm 25 years old. I'm in Valencia." },
            ]
          },
          reading: {
            title: 'Revisión Completa',
            text: '¡Hola! Me llamo Mamoune. Soy de Marruecos, pero ahora estoy en Valencia. Tengo veinticinco años. Mi familia es grande: tengo dos hermanos y una hermana. Mi padre se llama Hassan y tiene cincuenta y cinco años. Es profesor. Mi madre se llama Fatima y tiene cincuenta años. Mis hermanos son estudiantes. Estoy muy contento en Valencia. Es una ciudad muy bonita y la gente es muy simpática.',
            translation: "Hello! My name is Mamoune. I'm from Morocco, but now I'm in Valencia. I'm 25 years old. My family is big: I have two brothers and a sister. My father is called Hassan and he's 55 years old. He's a teacher. My mother is called Fatima and she's 50. My siblings are students. I'm very happy in Valencia. It's a very beautiful city and the people are very nice.",
            questions: [
              { q: 'Complete: "Mamoune ___ de Marruecos" (SER o ESTAR?)', options: ['está', 'es', 'tiene'], correct: 1 },
              { q: 'Complete: "Ahora ___ en Valencia" (SER o ESTAR?)', options: ['está', 'es', 'soy'], correct: 0 },
              { q: '¿Cuántos hermanos tiene Mamoune?', options: ['Uno', 'Dos', 'Tres'], correct: 2 },
            ]
          },
          writing: {
            prompt: 'Write a complete self-introduction in Spanish. Include ALL of these: your name, nationality, age, family members (with names and ages), your profession, and where you live. This is your Week 1 final writing task!',
            hints: ['Me llamo...', 'Soy de... / Soy + nationality', 'Tengo ... años', 'Mi familia...', 'Soy + profession', 'Vivo en / Estoy en Valencia'],
            sampleAnswer: '¡Hola! Me llamo Mamoune. Soy de Marruecos. Tengo veinticinco años. Mi padre se llama Hassan y tiene cincuenta y cinco años. Es profesor. Mi madre se llama Fatima y tiene cincuenta años. Tengo dos hermanos: Ali tiene veintidós años y Sara tiene dieciocho. Soy ingeniero y ahora vivo en Valencia. Estoy muy contento aquí. Valencia es una ciudad muy bonita.'
          },
          spelling: [
            { word: 'español', hint: 'Spanish' },
            { word: 'profesión', hint: 'profession' },
            { word: 'familia', hint: 'family' },
            { word: 'Valencia', hint: 'the city' },
            { word: 'gracias', hint: 'thank you' },
            { word: 'dirección', hint: 'address' },
            { word: 'cuarenta', hint: '40' },
          ],
          dialogue: [],
          exercises: [
            { type: 'multiple_choice', question: 'SER is for ___ and ESTAR is for ___', options: ['Temporary / Permanent', 'Permanent / Temporary+Location', 'Location / Identity', 'Age / Profession'], correct: 1 },
            { type: 'fill_blank', question: 'Mi hermana ___ veinte años.', answer: 'tiene', hint: 'Age uses TENER' },
            { type: 'fill_blank', question: '¿___ te llamas?', answer: 'Cómo', hint: 'How' },
            { type: 'multiple_choice', question: '"Mis padres" means:', options: ['My father', 'My parents', 'My friends', 'My mother'], correct: 1 },
            { type: 'fill_blank', question: 'Ella ___ profesora y ___ en el hospital.', answer: 'es, está', hint: 'SER for profession, ESTAR for location' },
          ],
          valenciaTip: {
            title: '¡Felicidades! Week 1 Complete! 🎉',
            text: 'You\'ve completed your first week! You can now introduce yourself, talk about your family, tell your age, and describe your job in Spanish. This week, try practicing at a local café in Valencia: order a "café con leche, por favor" and if the waiter asks your name for the order, say "Me llamo Mamoune." Small victories!'
          }
        },

        // ---- DAY 7: CULTURE ----
        {
          id: 'w1d7',
          day: 7,
          title: '🎭 Día de Cultura: Valencia',
          titleEn: 'Culture Day: Discovering Valencia',
          tags: ['culture', 'reading', 'vocab'],
          objective: 'Learn about Valencia\'s culture, neighborhoods, and essential survival phrases for your new city.',
          vocabulary: [
            { es: 'la ciudad', en: 'the city', example: 'Valencia es una ciudad bonita.', phonetic: 'thyoo-DAHD' },
            { es: 'el barrio', en: 'the neighborhood', example: 'Ruzafa es un barrio muy popular.', phonetic: 'BAH-rryoh' },
            { es: 'la playa', en: 'the beach', example: 'La playa de la Malvarrosa es grande.', phonetic: 'PLAH-yah' },
            { es: 'el mercado', en: 'the market', example: 'El Mercado Central es muy bonito.', phonetic: 'mer-KAH-doh' },
            { es: 'bonito/a', en: 'beautiful', example: 'Valencia es muy bonita.', phonetic: 'boh-NEE-toh' },
            { es: 'grande', en: 'big', example: 'La ciudad es grande.', phonetic: 'GRAHN-deh' },
            { es: 'pequeño/a', en: 'small', example: 'El café es pequeño pero bonito.', phonetic: 'peh-KEH-nyoh' },
            { es: 'aquí', en: 'here', example: 'Vivo aquí, en Valencia.', phonetic: 'ah-KEE' },
            { es: 'cerca', en: 'near', example: 'El mercado está cerca de mi casa.', phonetic: 'THER-kah' },
            { es: 'lejos', en: 'far', example: 'La playa no está lejos.', phonetic: 'LEH-hos' },
            { es: 'vale', en: 'OK/alright', example: '¿Quedamos a las tres? —Vale.', phonetic: 'BAH-leh' },
            { es: '¡Venga!', en: 'Come on!/Let\'s go!', example: '¡Venga, vamos a la playa!', phonetic: 'BEN-gah' },
          ],
          grammar: {
            title: 'Survival Phrases for Valencia',
            explanation: 'These are essential phrases you\'ll use every day in Valencia. They combine vocabulary and grammar you\'ve learned this week.',
            rules: [
              '"Vale" is the most common word in Spain — it means "OK" and you\'ll hear it constantly',
              '"¡Venga!" is used for encouragement, agreeing, or saying goodbye casually',
              'To say WHERE something is: ¿Dónde está + el/la + place?',
              'To say something EXISTS: Hay + un/una/unos/unas + noun',
            ],
            table: {
              headers: ['Situation', 'Spanish', 'English'],
              rows: [
                ['Ask for help', '¿Puede ayudarme?', 'Can you help me?'],
                ['Ask location', '¿Dónde está el metro?', 'Where is the metro?'],
                ['Ask price', '¿Cuánto cuesta?', 'How much does it cost?'],
                ['Order coffee', 'Un café con leche, por favor', 'A coffee with milk, please'],
                ['Ask for the bill', 'La cuenta, por favor', 'The bill, please'],
                ['Say you don\'t understand', 'No entiendo', 'I don\'t understand'],
                ['Ask them to repeat', '¿Puede repetir, por favor?', 'Can you repeat, please?'],
                ['Say you\'re learning', 'Estoy aprendiendo español', 'I\'m learning Spanish'],
              ]
            },
            examples: [
              { es: 'Perdón, ¿dónde está la estación de metro?', en: "Excuse me, where's the metro station?" },
              { es: '¿Cuánto cuesta un café? —Un euro cincuenta.', en: 'How much is a coffee? —One euro fifty.' },
              { es: 'No entiendo. ¿Puede hablar más despacio, por favor?', en: "I don't understand. Can you speak more slowly, please?" },
            ]
          },
          reading: {
            title: 'Guía de Valencia (Valencia Guide)',
            text: 'Valencia es la tercera ciudad más grande de España. Está en la costa del mar Mediterráneo. El clima es muy bueno: hace sol casi todo el año. Hay muchos barrios interesantes. Ruzafa es un barrio muy popular con restaurantes y cafeterías. El Carmen es el barrio antiguo con calles pequeñas y bonitas. La Ciudad de las Artes y las Ciencias es un lugar muy moderno y famoso. El Mercado Central es uno de los mercados más grandes de Europa. La playa de la Malvarrosa está cerca del centro. Valencia es famosa por la paella, las fallas, y la horchata. ¡Es una ciudad perfecta para vivir!',
            translation: "Valencia is the third largest city in Spain. It's on the coast of the Mediterranean Sea. The climate is very good: it's sunny almost all year. There are many interesting neighborhoods. Ruzafa is a very popular neighborhood with restaurants and cafés. El Carmen is the old quarter with small, beautiful streets. The City of Arts and Sciences is a very modern and famous place. The Central Market is one of the largest markets in Europe. Malvarrosa beach is near the center. Valencia is famous for paella, fallas, and horchata. It's a perfect city to live in!",
            questions: [
              { q: '¿Qué número de ciudad más grande es Valencia?', options: ['Primera', 'Segunda', 'Tercera'], correct: 2 },
              { q: '¿Qué barrio es antiguo?', options: ['Ruzafa', 'El Carmen', 'La Malvarrosa'], correct: 1 },
              { q: '¿Qué comida es famosa en Valencia?', options: ['Tortilla', 'Paella', 'Gazpacho'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write about why you chose Valencia. What do you know about the city? What are you excited about? Use simple sentences and the vocabulary from this week.',
            hints: ['Valencia es...', 'Estoy en Valencia porque...', 'Me gusta...', 'Quiero aprender...'],
            sampleAnswer: 'Estoy en Valencia porque es una ciudad muy bonita. Me gusta el sol y la playa. El Mercado Central está cerca de mi casa. Quiero aprender español para hablar con mis vecinos. Valencia es perfecta para vivir. ¡Me gusta mucho!'
          },
          spelling: [
            { word: 'mercado', hint: 'market' },
            { word: 'bonita', hint: 'beautiful (f.)' },
            { word: 'playa', hint: 'beach' },
            { word: 'barrio', hint: 'neighborhood' },
            { word: 'paella', hint: 'famous rice dish' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Vecino', es: '¡Hola! ¿Eres nuevo en el barrio?', en: 'Hello! Are you new in the neighborhood?' },
            { speaker: 'B', name: 'You', es: 'Sí, me llamo Mamoune. Acabo de llegar a Valencia.', en: "Yes, my name is Mamoune. I just arrived in Valencia." },
            { speaker: 'A', name: 'Vecino', es: '¡Bienvenido! ¿De dónde eres?', en: "Welcome! Where are you from?" },
            { speaker: 'B', name: 'You', es: 'Soy de Marruecos. Estoy aprendiendo español.', en: "I'm from Morocco. I'm learning Spanish." },
            { speaker: 'A', name: 'Vecino', es: '¡Qué bien! Si necesitas ayuda, estoy aquí. Me llamo Pablo.', en: "Great! If you need help, I'm here. My name is Pablo." },
            { speaker: 'B', name: 'You', es: 'Muchas gracias, Pablo. ¿Dónde está el supermercado más cerca?', en: 'Thank you very much, Pablo. Where is the nearest supermarket?' },
            { speaker: 'A', name: 'Vecino', es: 'Está al final de esta calle, a la derecha. Se llama Mercadona.', en: "It's at the end of this street, on the right. It's called Mercadona." },
            { speaker: 'B', name: 'You', es: '¡Gracias! Hasta luego, Pablo.', en: 'Thanks! See you later, Pablo.' },
          ],
          exercises: [
            { type: 'multiple_choice', question: 'What does "Vale" mean?', options: ['Hello', 'Goodbye', 'OK/Alright', 'Thank you'], correct: 2 },
            { type: 'fill_blank', question: '¿Dónde ___ el metro?', answer: 'está', hint: 'Location of something' },
            { type: 'multiple_choice', question: 'How do you say "the beach" in Spanish?', options: ['El playa', 'La playa', 'Las playas', 'Una playa'], correct: 1 },
            { type: 'fill_blank', question: 'No ___. ¿Puede repetir? (I don\'t understand)', answer: 'entiendo', hint: 'The verb "entender"' },
            { type: 'multiple_choice', question: 'Valencia is famous for:', options: ['Tortilla española', 'Paella', 'Churros', 'Gazpacho'], correct: 1 },
          ],
          valenciaTip: {
            title: 'Pro Tips for New Residents',
            text: '1. Get a Valenbici card for bike-sharing — Valencia is very bike-friendly! 2. Download the EMT Valencia app for bus routes. 3. The metro runs until midnight (1:30 AM on weekends). 4. Mercadona and Consum are the main supermarkets. 5. Say "¡Bon dia!" to your Valencian neighbors — they\'ll love it! 6. Sunday mornings are perfect for walking in the Turia gardens (Jardines del Turia).'
          }
        },
      ]
    },

    // ========================================================
    // WEEK 2: Mi Vida Diaria (My Daily Life)
    // ========================================================
    {
      id: 'w2',
      number: 2,
      title: 'Mi Vida Diaria',
      titleEn: 'My Daily Life',
      days: [
        // ---- DAY 8 ----
        {
          id: 'w2d1',
          day: 8,
          title: 'Rutinas Diarias',
          titleEn: 'Daily Routines',
          tags: ['vocab', 'grammar', 'listening', 'writing'],
          objective: 'Learn reflexive verbs for daily routines and present tense -AR verb conjugation.',
          vocabulary: [
            { es: 'levantarse', en: 'to get up', example: 'Me levanto a las siete.', phonetic: 'leh-bahn-TAR-seh' },
            { es: 'ducharse', en: 'to shower', example: 'Me ducho por la mañana.', phonetic: 'doo-CHAR-seh' },
            { es: 'desayunar', en: 'to have breakfast', example: 'Desayuno café con tostadas.', phonetic: 'deh-sah-yoo-NAR' },
            { es: 'comer', en: 'to eat/to have lunch', example: 'Como a las dos de la tarde.', phonetic: 'koh-MEHR' },
            { es: 'cenar', en: 'to have dinner', example: 'Cenamos a las nueve de la noche.', phonetic: 'theh-NAR' },
            { es: 'acostarse', en: 'to go to bed', example: 'Me acuesto a las once.', phonetic: 'ah-kohs-TAR-seh' },
            { es: 'lavarse', en: 'to wash oneself', example: 'Me lavo las manos.', phonetic: 'lah-BAR-seh' },
            { es: 'vestirse', en: 'to get dressed', example: 'Me visto rápido por la mañana.', phonetic: 'behs-TEER-seh' },
            { es: 'peinarse', en: 'to comb one\'s hair', example: 'Me peino antes de salir.', phonetic: 'pay-NAR-seh' },
            { es: 'trabajar', en: 'to work', example: 'Trabajo de lunes a viernes.', phonetic: 'trah-bah-HAR' },
            { es: 'estudiar', en: 'to study', example: 'Estudio español por la tarde.', phonetic: 'ehs-too-DYAR' },
            { es: 'descansar', en: 'to rest', example: 'Descanso después de comer.', phonetic: 'dehs-kahn-SAR' },
          ],
          grammar: {
            title: 'Verbos Reflexivos y Presente -AR',
            explanation: 'Reflexive verbs indicate that the subject performs the action on itself. They use reflexive pronouns (me, te, se, nos, os, se). Regular -AR verbs follow a predictable pattern in the present tense.',
            rules: [
              'Reflexive pronouns: me (myself), te (yourself), se (him/her/itself), nos (ourselves), os (yourselves), se (themselves)',
              'The pronoun goes BEFORE the conjugated verb: Me levanto, Te duchas',
              'Regular -AR verbs: remove -AR, add: -o, -as, -a, -amos, -áis, -an',
              'Example: hablar → hablo, hablas, habla, hablamos, habláis, hablan',
            ],
            table: {
              headers: ['Pronoun', 'Reflexive', '-AR (hablar)', '-AR (levantar+se)'],
              rows: [
                ['Yo', 'me', 'hablo', 'me levanto'],
                ['Tú', 'te', 'hablas', 'te levantas'],
                ['Él/Ella', 'se', 'habla', 'se levanta'],
                ['Nosotros', 'nos', 'hablamos', 'nos levantamos'],
                ['Vosotros', 'os', 'habláis', 'os levantáis'],
                ['Ellos', 'se', 'hablan', 'se levantan'],
              ]
            },
            examples: [
              { es: 'Me levanto a las siete y me ducho.', en: 'I get up at seven and I shower.' },
              { es: '¿A qué hora te acuestas?', en: 'What time do you go to bed?' },
              { es: 'Ella se viste rápido por la mañana.', en: 'She gets dressed quickly in the morning.' },
            ]
          },
          reading: {
            title: 'Un Día Normal (A Normal Day)',
            text: 'Me levanto a las siete de la mañana. Primero, me ducho y me visto. Después, desayuno un café con leche y tostadas. Salgo de casa a las ocho y voy al trabajo en metro. Trabajo de nueve a dos. A las dos, como en un restaurante cerca de la oficina. Por la tarde, estudio español de cuatro a seis. Después, voy al gimnasio. Ceno a las nueve y media. Me acuesto a las once. Los fines de semana, me levanto tarde y voy a la playa.',
            translation: "I get up at seven in the morning. First, I shower and get dressed. Then, I have breakfast — coffee with milk and toast. I leave home at eight and go to work by metro. I work from nine to two. At two, I eat at a restaurant near the office. In the afternoon, I study Spanish from four to six. Then I go to the gym. I have dinner at nine thirty. I go to bed at eleven. On weekends, I get up late and go to the beach.",
            questions: [
              { q: '¿A qué hora se levanta?', options: ['A las seis', 'A las siete', 'A las ocho'], correct: 1 },
              { q: '¿Qué desayuna?', options: ['Fruta', 'Cereales', 'Café con leche y tostadas'], correct: 2 },
              { q: '¿Qué hace los fines de semana?', options: ['Trabaja', 'Va a la playa', 'Estudia'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Describe YOUR normal day in detail. What time do you get up? What do you eat? When do you work/study? What do you do in the evening? Use reflexive verbs and -AR verbs.',
            hints: ['Me levanto a las...', 'Desayuno...', 'Trabajo/Estudio...', 'Me acuesto a las...'],
            sampleAnswer: 'Me levanto a las siete y media. Me ducho y me visto. Desayuno un café y cereales. Voy al trabajo a las nueve. Como a las dos en un restaurante. Por la tarde, estudio español. Ceno a las nueve. Me acuesto a las once.'
          },
          spelling: [
            { word: 'levantarse', hint: 'to get up' },
            { word: 'desayunar', hint: 'to have breakfast' },
            { word: 'ducharse', hint: 'to shower' },
            { word: 'acostarse', hint: 'to go to bed' },
            { word: 'estudiar', hint: 'to study' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Amigo', es: '¿A qué hora te levantas normalmente?', en: 'What time do you normally get up?' },
            { speaker: 'B', name: 'You', es: 'Me levanto a las siete. ¿Y tú?', en: 'I get up at seven. And you?' },
            { speaker: 'A', name: 'Amigo', es: 'Yo me levanto a las ocho. ¿Desayunas en casa?', en: 'I get up at eight. Do you have breakfast at home?' },
            { speaker: 'B', name: 'You', es: 'Sí, desayuno un café con leche y tostadas.', en: 'Yes, I have coffee with milk and toast.' },
            { speaker: 'A', name: 'Amigo', es: '¿A qué hora te acuestas?', en: 'What time do you go to bed?' },
            { speaker: 'B', name: 'You', es: 'Me acuesto a las once, más o menos.', en: 'I go to bed at eleven, more or less.' },
          ],
          exercises: [
            { type: 'fill_blank', question: '___ levanto a las siete. (I get up)', answer: 'Me', hint: 'Reflexive pronoun for yo' },
            { type: 'multiple_choice', question: 'Which is correct: "Yo ducho" or "Me ducho"?', options: ['Yo ducho', 'Me ducho'], correct: 1 },
            { type: 'fill_blank', question: 'Ella se ___ a las once. (goes to bed)', answer: 'acuesta', hint: 'Acostarse for ella' },
            { type: 'multiple_choice', question: 'Conjugate "estudiar" for yo:', options: ['Estudio', 'Estudia', 'Estudias', 'Estudian'], correct: 0 },
            { type: 'fill_blank', question: '¿A qué hora ___ ? (do you have dinner)', answer: 'cenas', hint: 'Cenar for tú' },
          ],
          valenciaTip: {
            title: 'Spanish Meal Schedule',
            text: 'In Spain, meals are LATE compared to other countries! Breakfast (desayuno) is light: coffee + toast around 8-9 AM. Lunch (comida/almuerzo) is the MAIN meal at 2-3 PM. "Merienda" is an afternoon snack around 5-6 PM. Dinner (cena) is at 9-10 PM. In Valencia, many shops close from 2-5 PM for siesta time. Plan your errands around this schedule!'
          }
        },

        // ---- DAY 9 ----
        {
          id: 'w2d2',
          day: 9,
          title: 'Mi Casa y Piso',
          titleEn: 'My House & Apartment',
          tags: ['vocab', 'grammar', 'reading', 'writing'],
          objective: 'Learn home vocabulary, the verb HAY (there is/are), and prepositions of place.',
          vocabulary: [
            { es: 'casa', en: 'house', example: 'Mi casa es grande.', phonetic: 'KAH-sah' },
            { es: 'piso', en: 'apartment/flat', example: 'Vivo en un piso en el centro.', phonetic: 'PEE-soh' },
            { es: 'habitación', en: 'room/bedroom', example: 'Mi habitación es pequeña.', phonetic: 'ah-bee-tah-THYON' },
            { es: 'cocina', en: 'kitchen', example: 'La cocina tiene una ventana grande.', phonetic: 'koh-THEE-nah' },
            { es: 'salón', en: 'living room', example: 'El salón es muy cómodo.', phonetic: 'sah-LON' },
            { es: 'baño', en: 'bathroom', example: 'El baño es pequeño.', phonetic: 'BAH-nyoh' },
            { es: 'terraza', en: 'terrace/balcony', example: 'Tengo una terraza bonita.', phonetic: 'teh-RRAH-thah' },
            { es: 'ventana', en: 'window', example: 'La ventana da a la calle.', phonetic: 'behn-TAH-nah' },
            { es: 'puerta', en: 'door', example: 'La puerta es de madera.', phonetic: 'PWEHR-tah' },
            { es: 'muebles', en: 'furniture', example: 'El piso tiene muebles nuevos.', phonetic: 'MWEH-blehs' },
            { es: 'cama', en: 'bed', example: 'La cama es muy cómoda.', phonetic: 'KAH-mah' },
            { es: 'mesa', en: 'table', example: 'La mesa está en la cocina.', phonetic: 'MEH-sah' },
            { es: 'silla', en: 'chair', example: 'Hay cuatro sillas en el salón.', phonetic: 'SEE-yah' },
            { es: 'alquilar', en: 'to rent', example: 'Quiero alquilar un piso.', phonetic: 'al-kee-LAR' },
          ],
          grammar: {
            title: 'HAY (There is/There are) + Prepositions',
            explanation: 'HAY is an impersonal form of HABER. It means "there is" or "there are" — it\'s the SAME for singular and plural! Prepositions tell you WHERE things are.',
            rules: [
              'HAY = there is / there are (never changes form)',
              'HAY + un/una/unos/unas: Hay un sofá en el salón',
              'HAY + numbers: Hay tres habitaciones',
              'HAY + NO = No hay: No hay ascensor',
              'Prepositions: en (in/on), encima de (on top of), debajo de (under), al lado de (next to), entre (between), delante de (in front of), detrás de (behind)',
            ],
            table: {
              headers: ['Preposition', 'Spanish', 'Example'],
              rows: [
                ['in/on', 'en', 'El libro está en la mesa'],
                ['on top of', 'encima de', 'El gato está encima de la mesa'],
                ['under', 'debajo de', 'Las llaves están debajo del libro'],
                ['next to', 'al lado de', 'La cocina está al lado del baño'],
                ['between', 'entre', 'El salón está entre las habitaciones'],
                ['in front of', 'delante de', 'La televisión está delante del sofá'],
                ['behind', 'detrás de', 'El jardín está detrás de la casa'],
              ]
            },
            examples: [
              { es: 'En mi piso hay dos habitaciones, un baño y una cocina.', en: 'In my apartment there are two bedrooms, a bathroom, and a kitchen.' },
              { es: 'La mesa está al lado de la ventana.', en: 'The table is next to the window.' },
              { es: '¿Hay ascensor? —No, no hay ascensor.', en: 'Is there an elevator? —No, there isn\'t an elevator.' },
            ]
          },
          reading: {
            title: 'Mi Nuevo Piso en Valencia (My New Apartment in Valencia)',
            text: 'Vivo en un piso en el barrio de Ruzafa. Es un piso de dos habitaciones. Mi habitación es grande y tiene una ventana que da a la calle. Hay una cama, un armario y una mesa para estudiar. La cocina es pequeña pero tiene todo: una nevera, una cocina de gas y un microondas. El salón es mi lugar favorito. Hay un sofá grande, una televisión y una estantería con libros. También hay una terraza donde desayuno cuando hace sol. No hay ascensor, pero vivo en el segundo piso. El alquiler es setecientos euros al mes.',
            translation: "I live in an apartment in the Ruzafa neighborhood. It's a two-bedroom apartment. My bedroom is big and has a window facing the street. There's a bed, a wardrobe, and a desk for studying. The kitchen is small but has everything: a fridge, a gas stove, and a microwave. The living room is my favorite place. There's a big sofa, a TV, and a bookshelf with books. There's also a terrace where I have breakfast when it's sunny. There's no elevator, but I live on the second floor. The rent is seven hundred euros per month.",
            questions: [
              { q: '¿Cuántas habitaciones tiene el piso?', options: ['Una', 'Dos', 'Tres'], correct: 1 },
              { q: '¿Dónde desayuna cuando hace sol?', options: ['En la cocina', 'En el salón', 'En la terraza'], correct: 2 },
              { q: '¿Hay ascensor?', options: ['Sí', 'No', 'No se sabe'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Describe your house or apartment. How many rooms? What furniture is in each room? Use HAY, ESTAR with prepositions, and home vocabulary.',
            hints: ['Mi piso tiene...', 'Hay un/una...', 'En mi habitación hay...', 'La mesa está al lado de...'],
            sampleAnswer: 'Vivo en un piso en Valencia. Hay dos habitaciones, un baño, una cocina y un salón. En mi habitación hay una cama grande y un armario. La mesa está al lado de la ventana. En el salón hay un sofá y una televisión. La cocina es pequeña. Hay una terraza bonita con plantas.'
          },
          spelling: [
            { word: 'habitación', hint: 'room/bedroom' },
            { word: 'cocina', hint: 'kitchen' },
            { word: 'ventana', hint: 'window' },
            { word: 'alquilar', hint: 'to rent' },
            { word: 'terraza', hint: 'terrace' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Inmobiliaria', es: 'Buenas tardes. ¿Busca un piso?', en: 'Good afternoon. Are you looking for an apartment?' },
            { speaker: 'B', name: 'You', es: 'Sí, busco un piso de dos habitaciones en Ruzafa.', en: "Yes, I'm looking for a two-bedroom apartment in Ruzafa." },
            { speaker: 'A', name: 'Inmobiliaria', es: 'Tenemos un piso en la calle Sueca. Tiene dos habitaciones, un baño y una terraza.', en: 'We have an apartment on Sueca street. It has two bedrooms, a bathroom, and a terrace.' },
            { speaker: 'B', name: 'You', es: '¿Está amueblado?', en: 'Is it furnished?' },
            { speaker: 'A', name: 'Inmobiliaria', es: 'Sí, hay muebles en todas las habitaciones.', en: 'Yes, there is furniture in all the rooms.' },
            { speaker: 'B', name: 'You', es: '¿Cuánto es el alquiler?', en: 'How much is the rent?' },
            { speaker: 'A', name: 'Inmobiliaria', es: 'Setecientos cincuenta euros al mes.', en: '750 euros per month.' },
          ],
          exercises: [
            { type: 'fill_blank', question: 'En mi piso ___ tres habitaciones. (there are)', answer: 'hay', hint: 'There is/are' },
            { type: 'multiple_choice', question: '"The table is next to the window" =', options: ['La mesa está encima de la ventana', 'La mesa está al lado de la ventana', 'La mesa está debajo de la ventana'], correct: 1 },
            { type: 'fill_blank', question: 'El gato está ___ de la mesa. (under)', answer: 'debajo', hint: 'Under' },
            { type: 'multiple_choice', question: 'How do you say "Is it furnished?" in Spanish?', options: ['¿Está amueblado?', '¿Es amueblado?', '¿Tiene muebles?'], correct: 0 },
            { type: 'fill_blank', question: '¿___ ascensor? (is there an elevator?)', answer: 'Hay', hint: 'There is/are' },
          ],
          valenciaTip: {
            title: 'Renting in Valencia',
            text: 'Renting in Valencia: average rent for a 2-bedroom is €650-900/month. Popular neighborhoods: Ruzafa (trendy, international), El Carmen (old town, vibrant), Benimaclet (student-friendly, cheap), Eixample (elegant, central). You\'ll need: NIE, bank account, and usually 2 months deposit + 1 month agency fee. Say "Busco un piso de alquiler" at real estate agencies (inmobiliarias).'
          }
        },

        // ---- DAY 10 ----
        {
          id: 'w2d3',
          day: 10,
          title: 'Comida y Bebida',
          titleEn: 'Food & Drinks',
          tags: ['vocab', 'grammar', 'reading', 'spelling'],
          objective: 'Learn food vocabulary (from PCIC), the verb GUSTAR, and how to express likes/dislikes.',
          vocabulary: [
            { es: 'paella', en: 'paella (rice dish)', example: 'La paella valenciana es deliciosa.', phonetic: 'pah-EH-yah' },
            { es: 'tortilla', en: 'Spanish omelette', example: 'Quiero una tortilla española, por favor.', phonetic: 'tor-TEE-yah' },
            { es: 'pan', en: 'bread', example: 'Compro pan en la panadería.', phonetic: 'pahn' },
            { es: 'carne', en: 'meat', example: 'No como mucha carne.', phonetic: 'KAR-neh' },
            { es: 'pescado', en: 'fish', example: 'El pescado es muy fresco en Valencia.', phonetic: 'pehs-KAH-doh' },
            { es: 'fruta', en: 'fruit', example: 'Las naranjas de Valencia son famosas.', phonetic: 'FROO-tah' },
            { es: 'verdura', en: 'vegetables', example: 'Como mucha verdura.', phonetic: 'ber-DOO-rah' },
            { es: 'arroz', en: 'rice', example: 'La paella lleva arroz.', phonetic: 'ah-RROTH' },
            { es: 'café con leche', en: 'coffee with milk', example: 'Un café con leche, por favor.', phonetic: 'kah-FEH kon LEH-cheh' },
            { es: 'cerveza', en: 'beer', example: 'Una caña, por favor. (a small beer)', phonetic: 'ther-BEH-thah' },
            { es: 'agua', en: 'water', example: 'Un vaso de agua, por favor.', phonetic: 'AH-gwah' },
            { es: 'vino', en: 'wine', example: 'Un vino tinto, por favor.', phonetic: 'BEE-noh' },
            { es: 'zumo de naranja', en: 'orange juice', example: 'Quiero un zumo de naranja natural.', phonetic: 'THOO-moh deh nah-RAHN-hah' },
            { es: 'horchata', en: 'horchata (tiger nut milk)', example: 'La horchata es típica de Valencia.', phonetic: 'or-CHAH-tah' },
          ],
          grammar: {
            title: 'El Verbo GUSTAR (To Like)',
            explanation: 'GUSTAR works differently from English! In Spanish, you don\'t say "I like pizza." You say "Pizza is pleasing TO ME" — "Me gusta la pizza." The thing you like is the subject!',
            rules: [
              'ME GUSTA + singular noun: Me gusta la paella (I like paella)',
              'ME GUSTAN + plural noun: Me gustan las naranjas (I like oranges)',
              'ME GUSTA + infinitive: Me gusta cocinar (I like to cook)',
              'Pronouns: me (I), te (you), le (he/she), nos (we), os (you all), les (they)',
              'Negative: No me gusta = I don\'t like',
              'ME ENCANTA = I love it! / NO ME GUSTA NADA = I don\'t like it at all',
            ],
            table: {
              headers: ['Person', 'Singular', 'Plural'],
              rows: [
                ['I like', 'Me gusta (el café)', 'Me gustan (las frutas)'],
                ['You like', 'Te gusta', 'Te gustan'],
                ['He/She likes', 'Le gusta', 'Le gustan'],
                ['We like', 'Nos gusta', 'Nos gustan'],
                ['You all like', 'Os gusta', 'Os gustan'],
                ['They like', 'Les gusta', 'Les gustan'],
              ]
            },
            examples: [
              { es: 'Me gusta la paella. Me encantan las naranjas de Valencia.', en: 'I like paella. I love Valencia oranges.' },
              { es: '¿Te gusta el café? —Sí, me gusta mucho.', en: 'Do you like coffee? —Yes, I like it a lot.' },
              { es: 'No me gusta el pescado.', en: "I don't like fish." },
            ]
          },
          reading: {
            title: 'La Comida en Valencia (Food in Valencia)',
            text: 'Valencia es famosa por su comida. El plato más famoso es la paella. La paella valenciana original lleva arroz, pollo, conejo, judías verdes y garrofón. No lleva marisco — ¡eso es paella de marisco! Otro plato típico es la fideuà, que es como una paella pero con fideos. Para beber, la horchata es la bebida típica de Valencia. Es una bebida dulce hecha con chufas. Se toma con fartons, unos dulces largos. El Mercado Central de Valencia tiene frutas, verduras, carne y pescado muy frescos. Las naranjas de Valencia son famosas en todo el mundo.',
            translation: "Valencia is famous for its food. The most famous dish is paella. Original Valencian paella has rice, chicken, rabbit, green beans, and lima beans. It does NOT have seafood — that's seafood paella! Another typical dish is fideuà, which is like paella but with noodles. To drink, horchata is Valencia's typical drink. It's a sweet drink made from tiger nuts. It's eaten with fartons, long sweet pastries. Valencia's Central Market has very fresh fruits, vegetables, meat, and fish. Valencia oranges are famous worldwide.",
            questions: [
              { q: '¿Qué lleva la paella valenciana original?', options: ['Marisco', 'Pollo y conejo', 'Solo arroz'], correct: 1 },
              { q: '¿Qué es la horchata?', options: ['Un vino', 'Una cerveza', 'Una bebida de chufas'], correct: 2 },
              { q: '¿Qué es la fideuà?', options: ['Una sopa', 'Como una paella con fideos', 'Un postre'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Write about your food preferences. What do you like? What don\'t you like? What is your favorite dish? What do you usually eat for breakfast, lunch, and dinner?',
            hints: ['Me gusta...', 'No me gusta...', 'Me encanta...', 'Desayuno/Como/Ceno...'],
            sampleAnswer: 'Me gusta mucho la paella. Me encantan las naranjas de Valencia. No me gusta mucho la carne, pero me gusta el pescado. Para desayunar, como tostadas con café con leche. Para comer, me gusta el arroz con verduras. Para cenar, como una ensalada o un bocadillo.'
          },
          spelling: [
            { word: 'cerveza', hint: 'beer' },
            { word: 'naranja', hint: 'orange' },
            { word: 'verdura', hint: 'vegetables' },
            { word: 'pescado', hint: 'fish' },
            { word: 'horchata', hint: 'Valencia drink' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Amigo', es: '¿Te gusta la comida española?', en: 'Do you like Spanish food?' },
            { speaker: 'B', name: 'You', es: '¡Sí, me encanta! Me gusta mucho la paella.', en: 'Yes, I love it! I really like paella.' },
            { speaker: 'A', name: 'Amigo', es: '¿Has probado la horchata?', en: 'Have you tried horchata?' },
            { speaker: 'B', name: 'You', es: 'No, ¿qué es la horchata?', en: 'No, what is horchata?' },
            { speaker: 'A', name: 'Amigo', es: 'Es una bebida típica de Valencia. Es dulce y muy rica. ¡Tienes que probarla!', en: "It's a typical Valencia drink. It's sweet and very tasty. You have to try it!" },
            { speaker: 'B', name: 'You', es: '¡Vale! ¿Dónde puedo probarla?', en: 'OK! Where can I try it?' },
            { speaker: 'A', name: 'Amigo', es: 'En la horchatería Daniel, en la plaza. ¡Vamos!', en: "At Horchatería Daniel, in the square. Let's go!" },
          ],
          exercises: [
            { type: 'multiple_choice', question: '"I like coffee" in Spanish:', options: ['Yo gusto el café', 'Me gusta el café', 'Gusto café', 'Me gusto el café'], correct: 1 },
            { type: 'fill_blank', question: 'Me ___ las naranjas. (I like / plural)', answer: 'gustan', hint: 'Gustar with plural noun' },
            { type: 'fill_blank', question: 'No me ___ la carne. (I don\'t like)', answer: 'gusta', hint: 'Gustar with singular noun' },
            { type: 'multiple_choice', question: '"Me encanta" means:', options: ['I hate it', 'I love it', 'I want it', 'I need it'], correct: 1 },
            { type: 'fill_blank', question: '¿___ gusta el vino? (Do you like...)', answer: 'Te', hint: 'Indirect pronoun for tú' },
          ],
          valenciaTip: {
            title: 'Eating in Valencia',
            text: 'Must-try Valencia foods: 1) Paella — always eat it at lunch, NEVER dinner (locals will judge you!). 2) Horchata con fartons at Horchatería Daniel or Santa Catalina. 3) "All i pebre" — garlic eel stew. 4) "Esgarraet" — roasted red pepper with cod. Key phrase: "Una caña, por favor" = a small draft beer (€1.50-2.50). "Agua del grifo, por favor" = tap water (it\'s free!). "¿Qué me recomienda?" = What do you recommend?'
          }
        },

        // ---- DAY 11-14 abbreviated for space but fully structured ----
        {
          id: 'w2d4',
          day: 11,
          title: 'En el Restaurante',
          titleEn: 'At the Restaurant',
          tags: ['vocab', 'grammar', 'reading', 'listening'],
          objective: 'Learn to order food, ask for the bill, and use Querer/Poder in the present tense.',
          vocabulary: [
            { es: 'camarero/a', en: 'waiter/waitress', example: '¡Camarero! La cuenta, por favor.', phonetic: 'kah-mah-REH-roh' },
            { es: 'el menú', en: 'the menu', example: '¿Puede traer el menú, por favor?', phonetic: 'meh-NOO' },
            { es: 'la cuenta', en: 'the bill', example: 'La cuenta, por favor.', phonetic: 'KWEHN-tah' },
            { es: 'primer plato', en: 'first course', example: 'De primer plato, quiero una sopa.', phonetic: 'pree-MEHR PLAH-toh' },
            { es: 'segundo plato', en: 'second course', example: 'De segundo, carne con patatas.', phonetic: 'seh-GOON-doh' },
            { es: 'postre', en: 'dessert', example: '¿Qué postres tienen?', phonetic: 'POHS-treh' },
            { es: 'tapa', en: 'small dish/appetizer', example: 'Unas tapas de jamón, por favor.', phonetic: 'TAH-pah' },
            { es: 'menú del día', en: 'daily set menu', example: 'El menú del día cuesta 12 euros.', phonetic: 'meh-NOO dehl DEE-ah' },
            { es: 'reservar', en: 'to reserve/book', example: 'Quiero reservar una mesa para dos.', phonetic: 'reh-ser-BAR' },
            { es: 'pedir', en: 'to order/ask for', example: 'Quiero pedir el menú del día.', phonetic: 'peh-DEER' },
            { es: 'recomendar', en: 'to recommend', example: '¿Qué me recomienda?', phonetic: 'reh-koh-men-DAR' },
            { es: 'propina', en: 'tip', example: 'En España, la propina no es obligatoria.', phonetic: 'proh-PEE-nah' },
          ],
          grammar: {
            title: 'Querer y Poder (To Want & To Be Able To)',
            explanation: 'QUERER (to want) and PODER (to be able to/can) are essential verbs for making requests and ordering. Both are irregular stem-changing verbs.',
            rules: [
              'QUERER (e→ie): quiero, quieres, quiere, queremos, queréis, quieren',
              'PODER (o→ue): puedo, puedes, puede, podemos, podéis, pueden',
              'Use QUERER + infinitive: Quiero comer (I want to eat)',
              'Use PODER + infinitive: ¿Puedo pagar con tarjeta? (Can I pay by card?)',
              'Polite ordering: "Quería..." (I would like) is more polite than "Quiero..." (I want)',
            ],
            table: {
              headers: ['Pronoun', 'QUERER', 'PODER'],
              rows: [
                ['Yo', 'quiero', 'puedo'],
                ['Tú', 'quieres', 'puedes'],
                ['Él/Ella/Usted', 'quiere', 'puede'],
                ['Nosotros', 'queremos', 'podemos'],
                ['Vosotros', 'queréis', 'podéis'],
                ['Ellos/Ustedes', 'quieren', 'pueden'],
              ]
            },
            examples: [
              { es: 'Quiero una paella, por favor.', en: 'I want a paella, please.' },
              { es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?' },
              { es: '¿Puede traer la cuenta, por favor?', en: 'Can you bring the bill, please?' },
            ]
          },
          reading: {
            title: 'Comer Fuera en Valencia (Eating Out in Valencia)',
            text: 'Hoy voy a un restaurante en Ruzafa con mi amigo Pablo. Entramos y el camarero nos dice: "Buenas tardes, ¿mesa para dos?" "Sí, por favor." Nos da el menú. El menú del día cuesta once euros y tiene primer plato, segundo plato, postre y bebida. Yo pido de primer plato una ensalada y de segundo pollo con patatas. Pablo quiere sopa y pescado. Para beber, yo pido agua y Pablo pide una caña. De postre, compartimos un flan. La cuenta son veintidós euros. Pagamos con tarjeta. En España, la propina no es obligatoria, pero dejamos un euro.',
            translation: "Today I go to a restaurant in Ruzafa with my friend Pablo. We enter and the waiter says: 'Good afternoon, table for two?' 'Yes, please.' He gives us the menu. The daily menu costs 11 euros and includes first course, second course, dessert, and drink. I order a salad as first course and chicken with potatoes as second. Pablo wants soup and fish. To drink, I order water and Pablo orders a small beer. For dessert, we share a flan. The bill is 22 euros. We pay by card. In Spain, tipping is not mandatory, but we leave one euro.",
            questions: [
              { q: '¿Cuánto cuesta el menú del día?', options: ['Diez euros', 'Once euros', 'Doce euros'], correct: 1 },
              { q: '¿Qué pide Pablo de segundo?', options: ['Pollo', 'Pescado', 'Ensalada'], correct: 1 },
              { q: '¿Es obligatoria la propina en España?', options: ['Sí', 'No', 'Depende'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'You are at a restaurant. Write a dialogue where you order a complete meal: first course, second course, drink and dessert. Ask for the bill at the end.',
            hints: ['¿Puede traer el menú?', 'De primer plato quiero...', 'Para beber...', 'La cuenta, por favor'],
            sampleAnswer: '—Buenas tardes, ¿puedo ver el menú, por favor?\n—Sí, aquí tiene.\n—Gracias. De primer plato quiero una sopa. De segundo, pescado con arroz.\n—¿Para beber?\n—Un agua sin gas, por favor.\n—¿Postre?\n—Sí, un flan, por favor.\n—(después) La cuenta, por favor.\n—Son once euros. ¿Efectivo o tarjeta?\n—Tarjeta, por favor. Gracias.'
          },
          spelling: [
            { word: 'restaurante', hint: 'restaurant' },
            { word: 'camarero', hint: 'waiter' },
            { word: 'cuenta', hint: 'bill' },
            { word: 'postre', hint: 'dessert' },
            { word: 'reservar', hint: 'to reserve' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Camarero', es: 'Buenas tardes. ¿Qué van a tomar?', en: 'Good afternoon. What will you have?' },
            { speaker: 'B', name: 'You', es: 'Quiero el menú del día, por favor.', en: 'I\'d like the daily menu, please.' },
            { speaker: 'A', name: 'Camarero', es: '¿De primer plato?', en: 'For the first course?' },
            { speaker: 'B', name: 'You', es: 'Una ensalada mixta, por favor.', en: 'A mixed salad, please.' },
            { speaker: 'A', name: 'Camarero', es: '¿Y de segundo?', en: 'And for the second course?' },
            { speaker: 'B', name: 'You', es: 'Pollo con patatas. ¿Y para beber, una caña, por favor.', en: 'Chicken with potatoes. And to drink, a small beer, please.' },
            { speaker: 'A', name: 'Camarero', es: 'Muy bien. ¿Algo más?', en: 'Very well. Anything else?' },
            { speaker: 'B', name: 'You', es: 'No, gracias. Ah, y después... la cuenta, por favor.', en: 'No, thanks. Ah, and after... the bill, please.' },
          ],
          exercises: [
            { type: 'fill_blank', question: '___  una paella, por favor. (I want)', answer: 'Quiero', hint: 'Querer for yo' },
            { type: 'multiple_choice', question: 'How do you ask "Can I pay by card?"', options: ['¿Quiero pagar con tarjeta?', '¿Puedo pagar con tarjeta?', '¿Tengo pagar con tarjeta?'], correct: 1 },
            { type: 'fill_blank', question: '¿___ traer la cuenta, por favor?', answer: 'Puede', hint: 'Can you... (formal)' },
            { type: 'multiple_choice', question: '"Menú del día" is:', options: ['A la carte menu', 'Daily set menu', 'Dessert menu', 'Drink menu'], correct: 1 },
            { type: 'fill_blank', question: '¿Qué me ___? (What do you recommend?)', answer: 'recomienda', hint: 'Recomendar for usted' },
          ],
          valenciaTip: {
            title: 'Restaurant Tips in Valencia',
            text: 'The "menú del día" is the BEST deal — usually €10-14 for a full meal with drink and dessert. Tipping is NOT expected but rounding up is nice. "Agua del grifo" (tap water) is free by law. "Una caña" = small beer (~€2). Lunch is 1:30-4 PM, dinner 8:30-11 PM. Many restaurants close between 4-8 PM. On Sundays, many families eat paella at home or at restaurants by the beach (La Malvarrosa, El Palmar).'
          }
        },

        // DAY 12
        {
          id: 'w2d5',
          day: 12,
          title: 'De Compras',
          titleEn: 'Shopping & Clothing',
          tags: ['vocab', 'grammar', 'reading', 'writing'],
          objective: 'Learn shopping vocabulary, demonstrative pronouns, and how to ask prices.',
          vocabulary: [
            { es: 'tienda', en: 'shop', example: 'Hay muchas tiendas en el centro.', phonetic: 'TYEHN-dah' },
            { es: 'supermercado', en: 'supermarket', example: 'Voy al supermercado a comprar fruta.', phonetic: 'soo-per-mer-KAH-doh' },
            { es: 'comprar', en: 'to buy', example: 'Quiero comprar unos zapatos.', phonetic: 'kohm-PRAR' },
            { es: 'caro', en: 'expensive', example: 'Esta tienda es muy cara.', phonetic: 'KAH-roh' },
            { es: 'barato', en: 'cheap', example: 'Las frutas son baratas en el mercado.', phonetic: 'bah-RAH-toh' },
            { es: 'pantalones', en: 'trousers/pants', example: 'Quiero unos pantalones negros.', phonetic: 'pahn-tah-LOH-nehs' },
            { es: 'camisa', en: 'shirt', example: 'Esta camisa es bonita.', phonetic: 'kah-MEE-sah' },
            { es: 'zapatos', en: 'shoes', example: 'Necesito zapatos nuevos.', phonetic: 'thah-PAH-tohs' },
            { es: 'talla', en: 'size (clothing)', example: '¿Tiene esta camisa en talla M?', phonetic: 'TAH-yah' },
            { es: 'probarse', en: 'to try on', example: '¿Puedo probarme esta camisa?', phonetic: 'proh-BAR-seh' },
            { es: 'pagar', en: 'to pay', example: '¿Puedo pagar con tarjeta?', phonetic: 'pah-GAR' },
            { es: '¿Cuánto cuesta?', en: 'How much does it cost?', example: '¿Cuánto cuestan estos zapatos?', phonetic: 'KWAHN-toh KWEHS-tah' },
          ],
          grammar: {
            title: 'Demostrativos: Este, Esta, Estos, Estas',
            explanation: 'Demonstratives point to specific things: "this/these." They agree in gender and number with the noun.',
            rules: [
              'Este (this, m.s.) / Esta (this, f.s.) / Estos (these, m.pl.) / Estas (these, f.pl.)',
              'Este libro (this book), esta camisa (this shirt), estos zapatos (these shoes)',
              'Ese/esa/esos/esas = that/those (medium distance)',
              'Aquel/aquella = that over there (far away)',
              '¿Cuánto cuesta? (singular) / ¿Cuánto cuestan? (plural)',
            ],
            table: {
              headers: ['Distance', 'Masculine S.', 'Feminine S.', 'Masculine Pl.', 'Feminine Pl.'],
              rows: [
                ['This/These (near)', 'este', 'esta', 'estos', 'estas'],
                ['That/Those (medium)', 'ese', 'esa', 'esos', 'esas'],
                ['That/Those (far)', 'aquel', 'aquella', 'aquellos', 'aquellas'],
              ]
            },
            examples: [
              { es: '¿Cuánto cuesta esta camisa? —Cuesta veinte euros.', en: 'How much is this shirt? —It costs 20 euros.' },
              { es: 'Estos zapatos son muy bonitos.', en: 'These shoes are very nice.' },
              { es: 'Quiero probarme esa falda.', en: 'I want to try on that skirt.' },
            ]
          },
          reading: {
            title: 'De Compras en el Centro (Shopping Downtown)',
            text: 'Hoy voy de compras al centro de Valencia. Primero, voy a Mercadona a comprar comida: pan, leche, fruta y verdura. Después, voy a una tienda de ropa en la calle Colón. Quiero comprar unos pantalones nuevos. Veo unos pantalones azules que me gustan. "¿Cuánto cuestan estos pantalones?" pregunto. "Cuestan treinta y cinco euros," dice la dependienta. "¿Puedo probármelos?" "Sí, el probador está al fondo a la izquierda." Me quedan bien. "Me los llevo." Pago con tarjeta.',
            translation: "Today I go shopping in Valencia's city center. First, I go to Mercadona to buy food: bread, milk, fruit, and vegetables. Then, I go to a clothing store on Colón street. I want to buy some new trousers. I see some blue trousers that I like. 'How much do these trousers cost?' I ask. 'They cost 35 euros,' says the shop assistant. 'Can I try them on?' 'Yes, the fitting room is at the back on the left.' They fit well. 'I'll take them.' I pay by card.",
            questions: [
              { q: '¿Dónde compra comida?', options: ['El Corte Inglés', 'Mercadona', 'En el Mercado Central'], correct: 1 },
              { q: '¿Cuánto cuestan los pantalones?', options: ['25 euros', '30 euros', '35 euros'], correct: 2 },
              { q: '¿Cómo paga?', options: ['En efectivo', 'Con tarjeta', 'Con cheque'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Describe a shopping trip. What did you buy? Where did you go? How much did things cost? Use demonstratives (este/esta) and ¿Cuánto cuesta?',
            hints: ['Voy a...', '¿Cuánto cuesta/cuestan...?', 'Quiero comprar...', 'Pago con...'],
            sampleAnswer: 'Voy al Mercado Central a comprar fruta y verdura. Las naranjas cuestan dos euros el kilo. Después, voy a una tienda de ropa. Quiero comprar una camisa nueva. Esta camisa azul cuesta veinticinco euros. Me gusta mucho. Me la llevo. Pago con tarjeta.'
          },
          spelling: [
            { word: 'comprar', hint: 'to buy' },
            { word: 'zapatos', hint: 'shoes' },
            { word: 'barato', hint: 'cheap' },
            { word: 'cuánto', hint: 'how much' },
            { word: 'tienda', hint: 'shop' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Dependienta', es: '¡Hola! ¿Puedo ayudarle?', en: 'Hello! Can I help you?' },
            { speaker: 'B', name: 'You', es: 'Sí, busco unos pantalones.', en: "Yes, I'm looking for some trousers." },
            { speaker: 'A', name: 'Dependienta', es: '¿Qué talla usa?', en: 'What size do you wear?' },
            { speaker: 'B', name: 'You', es: 'La talla M, creo. ¿Cuánto cuestan estos?', en: 'Size M, I think. How much are these?' },
            { speaker: 'A', name: 'Dependienta', es: 'Estos cuestan treinta euros. Están de oferta.', en: 'These cost 30 euros. They\'re on sale.' },
            { speaker: 'B', name: 'You', es: '¡Qué bien! ¿Puedo probármelos?', en: 'Great! Can I try them on?' },
          ],
          exercises: [
            { type: 'fill_blank', question: '¿Cuánto ___ estos zapatos? (cost - plural)', answer: 'cuestan', hint: 'Costar, plural' },
            { type: 'multiple_choice', question: '"This shirt" (feminine) =', options: ['Este camisa', 'Esta camisa', 'Esto camisa', 'Esa camisa'], correct: 1 },
            { type: 'fill_blank', question: '___ pantalones son muy bonitos. (these, m.pl.)', answer: 'Estos', hint: 'Demonstrative masculine plural' },
            { type: 'multiple_choice', question: '"Me los llevo" means:', options: ['I leave them', 'I\'ll take them', 'I carry them', 'I want them'], correct: 1 },
            { type: 'fill_blank', question: '¿Puedo ___ con tarjeta? (to pay)', answer: 'pagar', hint: 'The verb for paying' },
          ],
          valenciaTip: {
            title: 'Shopping in Valencia',
            text: 'Main supermarkets: Mercadona (best prices), Consum (local favorite), Lidl, Aldi. The Mercado Central (open Mon-Sat 7:30 AM-3 PM) is beautiful and has the freshest produce. Calle Colón is the main shopping street. El Corte Inglés is the big department store. For bargains, visit the street market ("mercadillo") in your neighborhood — many run on weekday mornings.'
          }
        },

        // DAY 13: Review
        {
          id: 'w2d6',
          day: 13,
          title: '📝 Repaso Semanal 2',
          titleEn: 'Weekly Review 2',
          tags: ['review', 'writing', 'spelling'],
          objective: 'Review everything from Weeks 1 & 2: reflexive verbs, HAY, GUSTAR, QUERER/PODER, food, home, shopping.',
          vocabulary: [],
          grammar: {
            title: 'Weeks 1-2 Complete Review',
            explanation: 'You now know SER, ESTAR, TENER, GUSTAR, QUERER, PODER, reflexive verbs, HAY, and demonstratives. Let\'s consolidate everything!',
            rules: [
              'SER = identity/permanent | ESTAR = location/temporary',
              'TENER = to have + age | HAY = there is/there are',
              'GUSTAR = "is pleasing to me" pattern: me/te/le + gusta/gustan',
              'QUERER (e→ie) + infinitive = to want to do something',
              'PODER (o→ue) + infinitive = to be able to do something',
              'Reflexive verbs: me/te/se + verb (me levanto, te duchas)',
            ],
            table: {
              headers: ['Verb', 'Yo', 'Tú', 'Él/Ella'],
              rows: [
                ['SER', 'soy', 'eres', 'es'],
                ['ESTAR', 'estoy', 'estás', 'está'],
                ['TENER', 'tengo', 'tienes', 'tiene'],
                ['QUERER', 'quiero', 'quieres', 'quiere'],
                ['PODER', 'puedo', 'puedes', 'puede'],
              ]
            },
            examples: []
          },
          reading: {
            title: 'Mi Vida en Valencia',
            text: 'Me llamo Mamoune y vivo en Valencia. Tengo veinticinco años. Soy ingeniero. Mi piso está en Ruzafa y tiene dos habitaciones. Me levanto a las siete, me ducho y desayuno café con tostadas. Voy al trabajo en metro. Me gusta mucho la comida española, especialmente la paella. No me gusta mucho la carne, pero me encanta el pescado. Después del trabajo, estudio español. Los fines de semana, voy al Mercado Central a comprar fruta y verdura. Valencia es una ciudad perfecta para vivir.',
            translation: "My name is Mamoune and I live in Valencia. I'm 25 years old. I'm an engineer. My apartment is in Ruzafa and has two bedrooms. I get up at seven, shower, and have coffee with toast for breakfast. I go to work by metro. I like Spanish food a lot, especially paella. I don't like meat much, but I love fish. After work, I study Spanish. On weekends, I go to the Central Market to buy fruit and vegetables. Valencia is a perfect city to live in.",
            questions: [
              { q: 'Which verb pattern: "Me ___ la paella"', options: ['gusto', 'gusta', 'gustan'], correct: 1 },
              { q: '"Mi piso ___ en Ruzafa" — SER or ESTAR?', options: ['es', 'está', 'hay'], correct: 1 },
              { q: '"___ veinticinco años" — which verb?', options: ['Soy', 'Estoy', 'Tengo'], correct: 2 },
            ]
          },
          writing: {
            prompt: 'Write a complete description of your life in Valencia: your daily routine, your home, what you eat, where you shop. This should be your longest writing so far — aim for at least 8 sentences!',
            hints: ['Me llamo... Vivo en...', 'Mi piso tiene... Hay...', 'Me levanto a las... Me ducho...', 'Me gusta... No me gusta...', 'Voy de compras a...'],
            sampleAnswer: 'Me llamo Mamoune y vivo en un piso en Ruzafa, Valencia. Mi piso tiene dos habitaciones, una cocina y un salón. Hay una terraza donde desayuno cuando hace sol. Me levanto a las siete. Me ducho y desayuno café con leche y tostadas. Voy al trabajo en metro. Trabajo de nueve a dos. Me gusta mucho la comida española. Me encanta la paella y la horchata. No me gusta mucho la carne. Los fines de semana, voy al Mercado Central a comprar comida. También me gusta pasear por el Turia. Estoy muy contento en Valencia.'
          },
          spelling: [
            { word: 'levantarse', hint: 'to get up' },
            { word: 'desayuno', hint: 'breakfast' },
            { word: 'supermercado', hint: 'supermarket' },
            { word: 'habitación', hint: 'room' },
            { word: 'restaurante', hint: 'restaurant' },
            { word: 'cocina', hint: 'kitchen' },
          ],
          dialogue: [],
          exercises: [
            { type: 'fill_blank', question: 'Me ___ a las siete de la mañana.', answer: 'levanto', hint: 'Levantarse, yo' },
            { type: 'fill_blank', question: 'En mi piso ___ dos habitaciones.', answer: 'hay', hint: 'There are' },
            { type: 'multiple_choice', question: '"No me ___ la carne" — gusta or gustan?', options: ['gusta', 'gustan', 'gusto'], correct: 0 },
            { type: 'fill_blank', question: '___ comprar unos zapatos nuevos. (I want)', answer: 'Quiero', hint: 'Querer, yo' },
            { type: 'fill_blank', question: '¿___ pagar con tarjeta? (Can I?)', answer: 'Puedo', hint: 'Poder, yo' },
          ],
          valenciaTip: {
            title: '¡Felicidades! Week 2 Complete! 🎉',
            text: 'Amazing progress, Mamoune! You can now talk about your daily routine, describe your home, order food at restaurants, and go shopping. Two weeks down, one to go for A1! Your challenge this week: go to a real café in Valencia and order entirely in Spanish. Say: "Hola, buenos días. Un café con leche y una tostada, por favor." ¡Tú puedes!'
          }
        },

        // DAY 14: Culture
        {
          id: 'w2d7',
          day: 14,
          title: '🎭 Día de Cultura: La Cocina Valenciana',
          titleEn: 'Culture Day: Valencian Cuisine',
          tags: ['culture', 'reading', 'vocab'],
          objective: 'Deep-dive into Valencian food culture, traditional recipes, and dining customs.',
          vocabulary: [
            { es: 'paella valenciana', en: 'traditional paella', example: 'La paella valenciana lleva pollo y conejo.', phonetic: 'pah-EH-yah bah-len-THYAH-nah' },
            { es: 'fideuà', en: 'noodle paella', example: 'La fideuà es de Gandía.', phonetic: 'fee-deh-WAH' },
            { es: 'horchata', en: 'tiger nut drink', example: 'Quiero una horchata con fartons.', phonetic: 'or-CHAH-tah' },
            { es: 'fartons', en: 'sweet pastry sticks', example: 'Los fartons se mojan en la horchata.', phonetic: 'far-TONS' },
            { es: 'agua de Valencia', en: 'cocktail (OJ + cava)', example: 'Agua de Valencia es un cóctel famoso.', phonetic: 'AH-gwah deh bah-LEN-thyah' },
            { es: 'all i pebre', en: 'garlic eel stew', example: 'El all i pebre es un plato de la Albufera.', phonetic: 'ay ee PEH-breh' },
          ],
          grammar: { title: 'Review Day — Food Vocabulary Focus', explanation: 'Today focuses on cultural immersion through Valencian food.', rules: [], table: null, examples: [] },
          reading: {
            title: 'La Paella: Historia y Tradición',
            text: 'La paella nace en Valencia, cerca de la Albufera. Los campesinos preparaban un plato de arroz con los ingredientes que tenían: conejo, pollo, judías verdes, garrofón, tomate, aceite de oliva y azafrán. La paella se cocina con fuego de leña de naranjo. ¡NUNCA lleva chorizo! (esto es un error común). La paella se come a mediodía, nunca por la noche. Los domingos, las familias valencianas comen paella juntas. Es una tradición muy importante.',
            translation: "Paella is born in Valencia, near the Albufera lagoon. Farmers used to prepare a rice dish with whatever ingredients they had: rabbit, chicken, green beans, lima beans, tomato, olive oil, and saffron. Paella is cooked over orange wood fire. It NEVER has chorizo! (this is a common mistake). Paella is eaten at lunchtime, never at night. On Sundays, Valencian families eat paella together. It's a very important tradition.",
            questions: [
              { q: '¿Dónde nace la paella?', options: ['Madrid', 'Barcelona', 'Valencia'], correct: 2 },
              { q: '¿La paella lleva chorizo?', options: ['Sí', 'No, nunca', 'A veces'], correct: 1 },
              { q: '¿Cuándo se come la paella?', options: ['Por la noche', 'A mediodía', 'Por la mañana'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Describe your favorite food from your culture AND a Spanish/Valencian food you want to try. Compare them!',
            hints: ['En mi país, la comida típica es...', 'Me gusta porque...', 'En Valencia quiero probar...'],
            sampleAnswer: 'En mi país, la comida típica es el cuscús. Me gusta mucho porque lleva verduras y especias. Es delicioso. En Valencia, quiero probar la paella valenciana y la horchata con fartons. Me gusta mucho el arroz, así que creo que me va a gustar la paella.'
          },
          spelling: [
            { word: 'paella', hint: 'famous rice dish' },
            { word: 'naranja', hint: 'orange fruit' },
            { word: 'restaurante', hint: 'restaurant' },
            { word: 'delicioso', hint: 'delicious' },
            { word: 'tradición', hint: 'tradition' },
          ],
          dialogue: [],
          exercises: [
            { type: 'multiple_choice', question: 'Traditional Valencian paella contains:', options: ['Seafood and chorizo', 'Chicken, rabbit, and green beans', 'Only vegetables', 'Beef and pork'], correct: 1 },
            { type: 'multiple_choice', question: 'Horchata is made from:', options: ['Almonds', 'Coconut', 'Tiger nuts (chufas)', 'Rice'], correct: 2 },
            { type: 'fill_blank', question: 'La paella se come a ___, nunca por la noche.', answer: 'mediodía', hint: 'Midday/lunchtime' },
            { type: 'multiple_choice', question: 'On which day do families traditionally eat paella?', options: ['Monday', 'Friday', 'Sunday', 'Saturday'], correct: 2 },
            { type: 'fill_blank', question: 'Los fartons se ___ en la horchata.', answer: 'mojan', hint: 'To dip' },
          ],
          valenciaTip: {
            title: 'Where to Eat in Valencia',
            text: 'Best paella: 1) Restaurante Levante (El Palmar) — the classic. 2) La Pepica (Malvarrosa beach). 3) Casa Roberto. Best horchata: Horchatería Daniel (El Escorial), Santa Catalina. For tapas: El Cabanyal neighborhood has amazing seafood tapas. Pro tip: "menú del día" at local restaurants is your best value meal. Ask "¿Tienen menú del día?" everywhere you go!'
          }
        },
      ]
    },

    // ========================================================
    // WEEK 3: Descubriendo Valencia (Discovering Valencia)
    // ========================================================
    {
      id: 'w3',
      number: 3,
      title: 'Descubriendo Valencia',
      titleEn: 'Discovering Valencia',
      days: [
        {
          id: 'w3d1', day: 15, title: 'Moverse por la Ciudad', titleEn: 'Getting Around the City',
          tags: ['vocab', 'grammar', 'reading', 'listening'],
          objective: 'Learn transport vocabulary, the verb IR, and how to navigate Valencia.',
          vocabulary: [
            { es: 'metro', en: 'metro/subway', example: 'Voy al trabajo en metro.', phonetic: 'MEH-troh' },
            { es: 'autobús', en: 'bus', example: 'El autobús número 5 va a la playa.', phonetic: 'ow-toh-BOOS' },
            { es: 'bicicleta', en: 'bicycle', example: 'Valencia es perfecta para ir en bicicleta.', phonetic: 'bee-thee-KLEH-tah' },
            { es: 'coche', en: 'car', example: 'No tengo coche en Valencia.', phonetic: 'KOH-cheh' },
            { es: 'estación', en: 'station', example: 'La estación de metro está cerca.', phonetic: 'ehs-tah-THYON' },
            { es: 'parada', en: 'stop', example: 'La parada de autobús está aquí.', phonetic: 'pah-RAH-dah' },
            { es: 'billete', en: 'ticket', example: 'Un billete de metro, por favor.', phonetic: 'bee-YEH-teh' },
            { es: 'ir', en: 'to go', example: 'Voy a la playa.', phonetic: 'eer' },
            { es: 'a pie', en: 'on foot', example: 'Voy al trabajo a pie.', phonetic: 'ah pyeh' },
            { es: 'derecha', en: 'right', example: 'Gira a la derecha.', phonetic: 'deh-REH-chah' },
            { es: 'izquierda', en: 'left', example: 'La segunda calle a la izquierda.', phonetic: 'eeth-KYEHR-dah' },
            { es: 'todo recto', en: 'straight ahead', example: 'Sigue todo recto.', phonetic: 'TOH-doh RREK-toh' },
          ],
          grammar: {
            title: 'El Verbo IR (To Go) + Directions',
            explanation: 'IR is completely irregular and one of the most used verbs. IR + A + place = going to a place.',
            rules: [
              'IR: voy, vas, va, vamos, vais, van',
              'IR + A + place: Voy a la playa. Vamos al restaurante.',
              'A + EL = AL: Voy al cine (a + el = al)',
              'IR + EN + transport: Voy en metro, voy en bicicleta',
              'IR + A PIE: Voy a pie (I go on foot)',
              'Directions: a la derecha, a la izquierda, todo recto, al final de la calle',
            ],
            table: {
              headers: ['Pronoun', 'IR', 'Example'],
              rows: [
                ['Yo', 'voy', 'Voy al trabajo'],
                ['Tú', 'vas', '¿Adónde vas?'],
                ['Él/Ella', 'va', 'Ella va en metro'],
                ['Nosotros', 'vamos', 'Vamos a la playa'],
                ['Vosotros', 'vais', '¿Vais al cine?'],
                ['Ellos', 'van', 'Van al restaurante'],
              ]
            },
            examples: [
              { es: '¿Cómo vas al trabajo? —Voy en metro.', en: 'How do you go to work? —I go by metro.' },
              { es: 'Perdón, ¿cómo llego al Mercado Central? —Siga todo recto y gire a la derecha.', en: "Excuse me, how do I get to the Central Market? —Go straight and turn right." },
              { es: 'Vamos a la playa en bicicleta.', en: "Let's go to the beach by bike." },
            ]
          },
          reading: {
            title: 'El Transporte en Valencia',
            text: 'Valencia tiene un sistema de transporte muy bueno. El metro tiene varias líneas y es rápido y barato. Un billete sencillo cuesta 1,50 euros. También hay autobuses que van a todas partes de la ciudad. La empresa de autobuses se llama EMT. Para ir por la ciudad, muchos valencianos usan Valenbici, un sistema de bicicletas públicas. Es perfecto porque Valencia es muy plana. Una tarjeta de Valenbici cuesta 30 euros al año. También puedes ir a pie por el centro — las distancias son cortas. Para ir a la playa de la Malvarrosa, puedes tomar el tranvía.',
            translation: "Valencia has a very good transport system. The metro has several lines and is fast and cheap. A single ticket costs €1.50. There are also buses that go everywhere in the city. The bus company is called EMT. To get around the city, many Valencians use Valenbici, a public bicycle system. It's perfect because Valencia is very flat. A Valenbici card costs 30 euros per year. You can also walk through the center — distances are short. To go to Malvarrosa beach, you can take the tram.",
            questions: [
              { q: '¿Cuánto cuesta un billete sencillo de metro?', options: ['1 euro', '1,50 euros', '2 euros'], correct: 1 },
              { q: '¿Qué es Valenbici?', options: ['Un taxi', 'Bicicletas públicas', 'Un autobús'], correct: 1 },
              { q: '¿Cómo puedes ir a la playa?', options: ['En tren', 'En tranvía', 'En avión'], correct: 1 },
            ]
          },
          writing: {
            prompt: 'Describe how you get around Valencia. What transport do you use? Give directions from your home to a place you visit often.',
            hints: ['Voy en...', 'Para ir a... tomo el...', 'Mi casa está en...', 'Gira a la derecha/izquierda'],
            sampleAnswer: 'Vivo en Ruzafa. Para ir al trabajo, voy en metro. La estación de metro está cerca de mi casa, a cinco minutos a pie. Los fines de semana, voy a la playa en bicicleta. Uso Valenbici. Para ir al Mercado Central, voy a pie — está a diez minutos. Sigo todo recto por la calle y giro a la izquierda.'
          },
          spelling: [
            { word: 'izquierda', hint: 'left' },
            { word: 'estación', hint: 'station' },
            { word: 'bicicleta', hint: 'bicycle' },
            { word: 'autobús', hint: 'bus' },
            { word: 'billete', hint: 'ticket' },
          ],
          dialogue: [
            { speaker: 'A', name: 'Tú', es: 'Perdón, ¿cómo llego a la Ciudad de las Artes y las Ciencias?', en: 'Excuse me, how do I get to the City of Arts and Sciences?' },
            { speaker: 'B', name: 'Persona', es: 'Puede ir en metro. Tome la línea 5 hasta Alameda y después la línea 3.', en: 'You can go by metro. Take line 5 to Alameda and then line 3.' },
            { speaker: 'A', name: 'Tú', es: '¿O puedo ir a pie?', en: 'Or can I walk?' },
            { speaker: 'B', name: 'Persona', es: 'Sí, puede ir por el Turia. Siga todo recto unos 20 minutos. Es un paseo muy bonito.', en: "Yes, you can go through the Turia. Go straight for about 20 minutes. It's a very nice walk." },
          ],
          exercises: [
            { type: 'fill_blank', question: '___ al trabajo en metro. (I go)', answer: 'Voy', hint: 'IR for yo' },
            { type: 'multiple_choice', question: '"Vamos a la playa" means:', options: ['We go to the beach', 'They go to the beach', 'I go to the beach'], correct: 0 },
            { type: 'fill_blank', question: 'Gira a la ___. (right)', answer: 'derecha', hint: 'Opposite of izquierda' },
            { type: 'multiple_choice', question: '"A + EL" contracts to:', options: ['A el', 'Al', 'A la', 'Del'], correct: 1 },
            { type: 'fill_blank', question: '¿___ vas al trabajo? (How do you go?)', answer: 'Cómo', hint: 'How' },
          ],
          valenciaTip: {
            title: 'Getting Around Valencia',
            text: 'Must-do: Get a Valenbici card (€30/year, first 30 min free!). The metro app "Metrovalencia" shows real-time arrivals. For buses, download "EMT Valencia." Valencia is VERY walkable and bike-friendly — the old river bed (Jardines del Turia) is a 9km park you can cycle or walk through the entire city. T-10 metro card gives 10 rides for €7.20 — much better value than single tickets!'
          }
        },

        // Days 16-21 - structured but abbreviated
        { id: 'w3d2', day: 16, title: 'El Tiempo y las Estaciones', titleEn: 'Weather & Seasons', tags: ['vocab', 'grammar', 'reading', 'writing'], objective: 'Learn weather expressions with HACER, seasons, and adjective agreement.',
          vocabulary: [
            { es: 'hace sol', en: "it's sunny", example: 'Hoy hace mucho sol.', phonetic: 'AH-theh sol' },
            { es: 'hace calor', en: "it's hot", example: 'En verano hace mucho calor.', phonetic: 'AH-theh kah-LOR' },
            { es: 'hace frío', en: "it's cold", example: 'En invierno hace frío.', phonetic: 'AH-theh FREE-oh' },
            { es: 'llueve', en: "it's raining", example: 'Hoy llueve mucho.', phonetic: 'YWEH-beh' },
            { es: 'hace viento', en: "it's windy", example: 'Hace mucho viento en la playa.', phonetic: 'AH-theh BYEHN-toh' },
            { es: 'primavera', en: 'spring', example: 'La primavera en Valencia es perfecta.', phonetic: 'pree-mah-BEH-rah' },
            { es: 'verano', en: 'summer', example: 'En verano voy a la playa.', phonetic: 'beh-RAH-noh' },
            { es: 'otoño', en: 'autumn', example: 'El otoño es bonito en Valencia.', phonetic: 'oh-TOH-nyoh' },
            { es: 'invierno', en: 'winter', example: 'El invierno en Valencia es suave.', phonetic: 'een-BYEHR-noh' },
            { es: 'nublado', en: 'cloudy', example: 'Hoy está nublado.', phonetic: 'noo-BLAH-doh' },
            { es: 'temperatura', en: 'temperature', example: 'La temperatura es de 25 grados.', phonetic: 'tehm-peh-rah-TOO-rah' },
          ],
          grammar: { title: 'Weather Expressions with HACER', explanation: 'In Spanish, weather uses HACER (to do/make) or specific verbs.', rules: ['Hace + noun: Hace sol, Hace calor, Hace frío, Hace viento', 'Está + adjective: Está nublado, Está lloviendo', 'Llueve (it rains), Nieva (it snows) — these are their own verbs', 'Hay + noun: Hay niebla (there is fog), Hay tormenta (there is a storm)'], table: null, examples: [{ es: '¿Qué tiempo hace? — Hace sol y calor.', en: "What's the weather like? — It's sunny and hot." }, { es: 'En Valencia no hace mucho frío en invierno.', en: "In Valencia it's not very cold in winter." }] },
          reading: { title: 'El Clima de Valencia', text: 'Valencia tiene un clima mediterráneo. Los veranos son calurosos con temperaturas de 30-35 grados. Los inviernos son suaves — la temperatura mínima es de 5-10 grados. Llueve poco, pero en octubre y noviembre hay la "gota fría," un fenómeno de lluvias torrenciales. La primavera y el otoño son las mejores estaciones para visitar Valencia. En marzo, durante las Fallas, hace buen tiempo. Valencia tiene más de 300 días de sol al año!', translation: "Valencia has a Mediterranean climate. Summers are hot with temperatures of 30-35 degrees. Winters are mild — minimum temperature is 5-10 degrees. It rains little, but in October and November there's the 'cold drop,' a torrential rain phenomenon. Spring and autumn are the best seasons to visit Valencia. In March, during Fallas, the weather is good. Valencia has more than 300 days of sunshine per year!", questions: [{ q: '¿Cuántos días de sol tiene Valencia al año?', options: ['200', '250', 'Más de 300'], correct: 2 }, { q: '¿Qué es la "gota fría"?', options: ['Nieve', 'Lluvias torrenciales', 'Viento fuerte'], correct: 1 }] },
          writing: { prompt: 'Describe the weather in Valencia for each season. Compare it to the weather in your home country.', hints: ['En verano hace...', 'En invierno...', 'En mi país...'], sampleAnswer: 'En Valencia, en verano hace mucho calor y sol. En invierno no hace mucho frío. Llueve poco. En mi país, en verano también hace calor, pero en invierno hace más frío que en Valencia. Me gusta el clima de Valencia porque hace sol casi todo el año.' },
          spelling: [{ word: 'primavera', hint: 'spring' }, { word: 'invierno', hint: 'winter' }, { word: 'nublado', hint: 'cloudy' }, { word: 'temperatura', hint: 'temperature' }],
          dialogue: [{ speaker: 'A', name: 'Amigo', es: '¿Qué tiempo hace hoy?', en: "What's the weather like today?" }, { speaker: 'B', name: 'You', es: 'Hace sol y calor. ¡Perfecto para ir a la playa!', en: "It's sunny and hot. Perfect for going to the beach!" }],
          exercises: [{ type: 'fill_blank', question: 'Hoy ___ mucho sol.', answer: 'hace', hint: 'Weather verb' }, { type: 'multiple_choice', question: '"It\'s cold" in Spanish:', options: ['Es frío', 'Hace frío', 'Está frío', 'Tiene frío'], correct: 1 }],
          valenciaTip: { title: 'Valencia Weather Tips', text: 'Pack sunscreen year-round! Summer (June-Sept) is very hot (35°C+). Winter is mild (10-15°C by day). Best months: April-June and September-October. Watch out for "gota fría" in October — torrential rains can flood streets. Air conditioning is essential in summer apartments!' }
        },

        { id: 'w3d3', day: 17, title: 'Días, Meses y la Hora', titleEn: 'Days, Months & Time', tags: ['vocab', 'grammar', 'spelling', 'listening'], objective: 'Tell time, learn days/months, and schedule appointments.',
          vocabulary: [
            { es: 'lunes', en: 'Monday', example: 'El lunes voy al trabajo.', phonetic: 'LOO-nehs' },
            { es: 'martes', en: 'Tuesday', example: 'Los martes estudio español.', phonetic: 'MAR-tehs' },
            { es: 'miércoles', en: 'Wednesday', example: 'El miércoles voy al gimnasio.', phonetic: 'MYEHR-koh-lehs' },
            { es: 'jueves', en: 'Thursday', example: 'El jueves tengo una reunión.', phonetic: 'HWEH-behs' },
            { es: 'viernes', en: 'Friday', example: '¡El viernes salgo con amigos!', phonetic: 'BYEHR-nehs' },
            { es: 'sábado', en: 'Saturday', example: 'El sábado voy a la playa.', phonetic: 'SAH-bah-doh' },
            { es: 'domingo', en: 'Sunday', example: 'El domingo como paella.', phonetic: 'doh-MEEN-goh' },
            { es: 'enero', en: 'January', example: 'Mi cumpleaños es en enero.', phonetic: 'eh-NEH-roh' },
            { es: 'hora', en: 'hour/time', example: '¿Qué hora es?', phonetic: 'OH-rah' },
            { es: 'media', en: 'half', example: 'Son las dos y media.', phonetic: 'MEH-dyah' },
            { es: 'cuarto', en: 'quarter', example: 'Son las tres y cuarto.', phonetic: 'KWAR-toh' },
          ],
          grammar: { title: 'Telling Time: ¿Qué hora es?', explanation: 'Time uses SER. For 1 o\'clock: "Es la una." For 2-12: "Son las + number."', rules: ['Es la una (1:00) — singular!', 'Son las dos/tres/cuatro... (2:00+)', 'Y = past: Son las tres y media (3:30)', 'Menos = to: Son las cuatro menos cuarto (3:45)', 'De la mañana (AM), de la tarde (PM until ~8), de la noche (PM after ~8)', 'Days of the week are NOT capitalized in Spanish'], table: { headers: ['Time', 'Spanish'], rows: [['1:00', 'Es la una'], ['2:30', 'Son las dos y media'], ['3:15', 'Son las tres y cuarto'], ['4:45', 'Son las cinco menos cuarto'], ['8:00 PM', 'Son las ocho de la noche'], ['12:00', 'Son las doce / Es mediodía']] }, examples: [{ es: '¿Qué hora es? — Son las tres y media de la tarde.', en: "What time is it? — It's 3:30 PM." }] },
          reading: { title: 'La Agenda de Mamoune', text: 'Lunes: Trabajo de 9:00 a 14:00. Clase de español a las 17:00. Martes: Trabajo. Gimnasio a las 18:00. Miércoles: Trabajo. Estudio español en casa. Jueves: Trabajo. Clase de español a las 17:00. Viernes: Trabajo de 9:00 a 14:00. ¡El viernes por la tarde estoy libre! Sábado: Voy al Mercado Central por la mañana. Playa por la tarde. Domingo: Descanso. Paella con amigos a las 14:00.', translation: 'Monday: Work 9-2. Spanish class at 5 PM. Tuesday: Work. Gym at 6 PM. Wednesday: Work. Study Spanish at home. Thursday: Work. Spanish class at 5 PM. Friday: Work 9-2. Friday afternoon I\'m free! Saturday: Central Market in the morning. Beach in the afternoon. Sunday: Rest. Paella with friends at 2 PM.', questions: [{ q: '¿Cuándo tiene clase de español?', options: ['Lunes y martes', 'Lunes y jueves', 'Martes y viernes'], correct: 1 }] },
          writing: { prompt: 'Write your weekly schedule. What do you do each day? At what time?', hints: ['El lunes...', 'A las...', 'Por la mañana/tarde/noche...'], sampleAnswer: 'El lunes trabajo de nueve a dos. A las cinco de la tarde, tengo clase de español. El martes también trabajo. A las seis voy al gimnasio. Los sábados voy al mercado por la mañana.' },
          spelling: [{ word: 'miércoles', hint: 'Wednesday' }, { word: 'jueves', hint: 'Thursday' }, { word: 'viernes', hint: 'Friday' }, { word: 'sábado', hint: 'Saturday' }],
          dialogue: [{ speaker: 'A', name: 'Recepcionista', es: '¿Tiene usted una cita?', en: 'Do you have an appointment?' }, { speaker: 'B', name: 'You', es: 'Sí, a las diez y media con el doctor García.', en: 'Yes, at 10:30 with Dr. García.' }],
          exercises: [{ type: 'fill_blank', question: '¿Qué ___ es? (time)', answer: 'hora', hint: 'What ___ is it?' }, { type: 'multiple_choice', question: '3:30 PM in Spanish:', options: ['Son las tres y media de la tarde', 'Es las tres y media', 'Son las tres menos media'], correct: 0 }],
          valenciaTip: { title: 'Spanish Schedule', text: 'Spain runs late! Lunch is 2-3 PM. Dinner is 9-10 PM. Shops close 2-5 PM in many areas. Nightlife starts at midnight. Sunday is family day — most shops are closed.' }
        },

        { id: 'w3d4', day: 18, title: 'La Salud y el Cuerpo', titleEn: 'Health & Body', tags: ['vocab', 'grammar', 'reading', 'spelling'], objective: 'Learn body parts, health vocabulary, and the verb DOLER.',
          vocabulary: [
            { es: 'cabeza', en: 'head', example: 'Me duele la cabeza.', phonetic: 'kah-BEH-thah' },
            { es: 'estómago', en: 'stomach', example: 'Me duele el estómago.', phonetic: 'ehs-TOH-mah-goh' },
            { es: 'garganta', en: 'throat', example: 'Me duele la garganta.', phonetic: 'gar-GAHN-tah' },
            { es: 'espalda', en: 'back', example: 'Tengo dolor de espalda.', phonetic: 'ehs-PAHL-dah' },
            { es: 'fiebre', en: 'fever', example: 'Tengo fiebre.', phonetic: 'FYEH-breh' },
            { es: 'médico', en: 'doctor', example: 'Necesito ir al médico.', phonetic: 'MEH-dee-koh' },
            { es: 'farmacia', en: 'pharmacy', example: 'Hay una farmacia en la esquina.', phonetic: 'far-MAH-thyah' },
            { es: 'medicina', en: 'medicine', example: 'Tomo una medicina para el dolor.', phonetic: 'meh-dee-THEE-nah' },
            { es: 'hospital', en: 'hospital', example: 'El hospital está cerca.', phonetic: 'ohs-pee-TAHL' },
            { es: 'enfermo/a', en: 'sick/ill', example: 'Estoy enfermo, no puedo ir al trabajo.', phonetic: 'ehn-FEHR-moh' },
          ],
          grammar: { title: 'DOLER (To Hurt) — works like GUSTAR!', explanation: 'DOLER works exactly like GUSTAR: Me duele la cabeza = My head hurts (lit: "The head hurts to me").', rules: ['Me duele + singular: Me duele la cabeza', 'Me duelen + plural: Me duelen las piernas', 'TENER + symptom: Tengo fiebre, Tengo tos, Tengo gripe', 'ESTAR + condition: Estoy enfermo, Estoy cansado'], table: null, examples: [{ es: 'Me duele mucho la cabeza. Tengo fiebre.', en: 'My head hurts a lot. I have a fever.' }] },
          reading: { title: 'En el Médico', text: 'Hoy no me siento bien. Me duele la cabeza y la garganta. También tengo fiebre. Voy al centro de salud. El médico me pregunta: "¿Qué le pasa?" "Me duele la garganta y tengo fiebre desde ayer." El médico me examina. "Tiene una gripe. Necesita descansar y beber mucha agua. Le voy a recetar un medicamento." Voy a la farmacia y compro la medicina. Cuesta cinco euros con la tarjeta sanitaria.', translation: "Today I don't feel well. My head and throat hurt. I also have a fever. I go to the health center. The doctor asks me: 'What's wrong?' 'My throat hurts and I've had a fever since yesterday.' The doctor examines me. 'You have the flu. You need to rest and drink lots of water. I'm going to prescribe a medication.' I go to the pharmacy and buy the medicine. It costs 5 euros with the health card.", questions: [{ q: '¿Qué le duele?', options: ['El estómago', 'La cabeza y la garganta', 'La espalda'], correct: 1 }] },
          writing: { prompt: 'Describe a time you were sick. What symptoms did you have? What did you do?', hints: ['Me duele/duelen...', 'Tengo fiebre/tos/gripe...', 'Voy al médico...', 'Tomo medicina...'], sampleAnswer: 'La semana pasada estoy enfermo. Me duele la cabeza y la garganta. Tengo fiebre. Voy al centro de salud. El médico me dice que tengo gripe. Tomo medicina y descanso en casa dos días.' },
          spelling: [{ word: 'cabeza', hint: 'head' }, { word: 'farmacia', hint: 'pharmacy' }, { word: 'hospital', hint: 'hospital' }, { word: 'enfermo', hint: 'sick' }],
          dialogue: [{ speaker: 'A', name: 'Médico', es: 'Buenos días, ¿qué le pasa?', en: "Good morning, what's wrong?" }, { speaker: 'B', name: 'You', es: 'Me duele mucho la cabeza y tengo fiebre.', en: 'My head hurts a lot and I have a fever.' }],
          exercises: [{ type: 'fill_blank', question: 'Me ___ la cabeza. (hurts)', answer: 'duele', hint: 'Doler singular' }, { type: 'multiple_choice', question: '"I have a fever":', options: ['Soy fiebre', 'Tengo fiebre', 'Estoy fiebre'], correct: 1 }],
          valenciaTip: { title: 'Healthcare in Valencia', text: 'Spain has excellent public healthcare. Register at your local "Centro de Salud" with your NIE and Seguridad Social number. Emergency: call 112. Pharmacies (farmacias) have green cross signs and can advise on minor issues without a doctor visit. "Farmacia de guardia" = 24-hour pharmacy (check farmaguia.es).' }
        },

        { id: 'w3d5', day: 19, title: 'La Ciudad y Direcciones', titleEn: 'City & Directions', tags: ['vocab', 'grammar', 'reading', 'writing'], objective: 'Navigate the city, learn landmarks vocabulary, and basic imperative for directions.',
          vocabulary: [
            { es: 'plaza', en: 'square', example: 'La Plaza del Ayuntamiento es grande.', phonetic: 'PLAH-thah' },
            { es: 'iglesia', en: 'church', example: 'La Catedral de Valencia es muy antigua.', phonetic: 'ee-GLEH-syah' },
            { es: 'museo', en: 'museum', example: 'El museo está abierto de martes a domingo.', phonetic: 'moo-SEH-oh' },
            { es: 'parque', en: 'park', example: 'Los Jardines del Turia son un parque enorme.', phonetic: 'PAR-keh' },
            { es: 'esquina', en: 'corner', example: 'La farmacia está en la esquina.', phonetic: 'ehs-KEE-nah' },
            { es: 'semáforo', en: 'traffic light', example: 'Gira a la derecha en el semáforo.', phonetic: 'seh-MAH-foh-roh' },
            { es: 'cruzar', en: 'to cross', example: 'Cruza la calle con cuidado.', phonetic: 'kroo-THAR' },
            { es: 'girar', en: 'to turn', example: 'Gira a la izquierda.', phonetic: 'hee-RAR' },
            { es: 'seguir', en: 'to continue', example: 'Sigue todo recto.', phonetic: 'seh-GEER' },
            { es: 'cerca de', en: 'near', example: 'El museo está cerca de la plaza.', phonetic: 'THER-kah deh' },
          ],
          grammar: { title: 'Giving Directions (Informal Imperative)', explanation: 'For giving directions, you\'ll hear/use the informal imperative (tú form).', rules: ['Gira (turn), Sigue (continue), Cruza (cross), Toma (take)', 'Gira a la derecha/izquierda', 'Sigue todo recto', 'Cruza la calle/plaza', 'Está al final de la calle'], table: null, examples: [{ es: 'Sigue todo recto, cruza la plaza y gira a la derecha. El museo está ahí.', en: 'Go straight, cross the square, and turn right. The museum is there.' }] },
          reading: { title: 'Explorando Valencia a Pie', text: 'Valencia es una ciudad perfecta para caminar. Empiezo mi paseo en la Plaza del Ayuntamiento, la plaza más grande de la ciudad. Sigo por la calle San Vicente hacia el norte. Llego al Mercado Central, un edificio modernista muy bonito. Al lado del mercado está la Lonja de la Seda, un edificio gótico que es Patrimonio de la Humanidad. Cruzo la plaza y llego a la Catedral. Dicen que el Santo Grial está aquí. Después, voy por el barrio del Carmen, con sus calles estrechas y arte urbano. Al final, camino por los Jardines del Turia hasta la Ciudad de las Artes y las Ciencias.', translation: "Valencia is a perfect city for walking. I start my walk at Plaza del Ayuntamiento, the biggest square in the city. I continue along San Vicente street heading north. I arrive at the Central Market, a very beautiful modernist building. Next to the market is the Silk Exchange, a Gothic building that is a World Heritage Site. I cross the square and arrive at the Cathedral. They say the Holy Grail is here. Then I go through the Carmen neighborhood, with its narrow streets and urban art. Finally, I walk through the Turia Gardens to the City of Arts and Sciences.", questions: [{ q: '¿Qué hay al lado del Mercado Central?', options: ['La Catedral', 'La Lonja de la Seda', 'Un parque'], correct: 1 }] },
          writing: { prompt: 'Give directions from your home to a famous place in Valencia.', hints: ['Sal de casa y gira...', 'Sigue todo recto...', 'Cruza la calle...', 'Está al lado de...'], sampleAnswer: 'Salgo de mi casa en Ruzafa. Giro a la izquierda y sigo todo recto por la calle Sueca. Cruzo la Gran Vía. Sigo recto cinco minutos hasta la calle San Vicente. El Mercado Central está ahí, a la derecha.' },
          spelling: [{ word: 'izquierda', hint: 'left' }, { word: 'derecha', hint: 'right' }, { word: 'esquina', hint: 'corner' }, { word: 'semáforo', hint: 'traffic light' }],
          dialogue: [],
          exercises: [{ type: 'fill_blank', question: '___ todo recto y gira a la derecha.', answer: 'Sigue', hint: 'Continue/follow' }],
          valenciaTip: { title: 'Must-Visit Valencia Landmarks', text: '1. Ciudad de las Artes y las Ciencias 2. Mercado Central 3. La Lonja de la Seda (UNESCO) 4. Catedral (see the Holy Grail!) 5. Jardines del Turia 6. Barrio del Carmen 7. Playa de la Malvarrosa 8. L\'Albufera natural park' }
        },

        // DAY 20: FINAL EXAM
        { id: 'w3d6', day: 20, title: '📝 Examen Final A1', titleEn: 'A1 Final Exam', tags: ['review', 'writing', 'spelling'], objective: 'Complete the A1 final exam: grammar, vocabulary, reading, writing, and listening comprehension.',
          vocabulary: [],
          grammar: { title: 'A1 Complete Review', explanation: 'Final review of ALL A1 grammar.', rules: ['SER/ESTAR/TENER/IR/GUSTAR/QUERER/PODER/DOLER', 'Present tense regular -AR/-ER/-IR', 'Reflexive verbs', 'HAY, Articles, Possessives, Demonstratives', 'Numbers, Time, Days, Months, Weather'], table: null, examples: [] },
          reading: { title: 'Test de Comprensión Lectora', text: 'Me llamo Mamoune y vivo en Valencia desde hace dos meses. Soy de Marruecos y tengo veinticinco años. Vivo en un piso en el barrio de Ruzafa. Mi piso tiene dos habitaciones, una cocina pequeña y un salón con terraza. Me levanto a las siete, me ducho y desayuno café con tostadas. Voy al trabajo en metro — la estación está a cinco minutos a pie. Trabajo de nueve a dos de la tarde. Me gusta mucho la comida valenciana, especialmente la paella y la horchata. Los fines de semana, voy a la playa o al Mercado Central. Estoy aprendiendo español porque quiero hablar con mis vecinos. ¡Me encanta Valencia!', translation: "My name is Mamoune and I've been living in Valencia for two months. I'm from Morocco and I'm 25 years old. I live in an apartment in the Ruzafa neighborhood. My apartment has two bedrooms, a small kitchen, and a living room with a terrace. I get up at seven, shower, and have coffee with toast for breakfast. I go to work by metro — the station is five minutes on foot. I work from nine to two. I really like Valencian food, especially paella and horchata. On weekends, I go to the beach or the Central Market. I'm learning Spanish because I want to talk to my neighbors. I love Valencia!", questions: [
            { q: '¿Cuánto tiempo lleva Mamoune en Valencia?', options: ['Un mes', 'Dos meses', 'Tres meses'], correct: 1 },
            { q: '¿Cómo va al trabajo?', options: ['En autobús', 'En metro', 'A pie'], correct: 1 },
            { q: '¿Por qué estudia español?', options: ['Para el trabajo', 'Para hablar con vecinos', 'Para un examen'], correct: 1 },
          ] },
          writing: { prompt: '📝 EXAMEN FINAL DE ESCRITURA: Write a comprehensive text about your life in Valencia. Include ALL of these topics: personal info, family, home, daily routine, food, transportation, weather, and your neighborhood. Minimum 15 sentences. This is your A1 certification writing!', hints: ['Start with personal intro', 'Describe family', 'Describe home', 'Daily routine', 'Food preferences', 'How you get around', 'Weather', 'What you like about Valencia'], sampleAnswer: '' },
          spelling: [{ word: 'Valencia', hint: 'the city' },{ word: 'español', hint: 'Spanish' },{ word: 'restaurante', hint: 'restaurant' },{ word: 'habitación', hint: 'room' },{ word: 'izquierda', hint: 'left' },{ word: 'miércoles', hint: 'Wednesday' },{ word: 'farmacia', hint: 'pharmacy' },{ word: 'supermercado', hint: 'supermarket' },{ word: 'temperatura', hint: 'temperature' },{ word: 'profesión', hint: 'profession' }],
          dialogue: [],
          exercises: [
            { type: 'fill_blank', question: 'Yo ___ de Marruecos. (SER)', answer: 'soy', hint: 'SER yo' },
            { type: 'fill_blank', question: 'Mi piso ___ en Ruzafa. (ESTAR)', answer: 'está', hint: 'ESTAR location' },
            { type: 'fill_blank', question: '___ 25 años. (TENER)', answer: 'Tengo', hint: 'TENER age' },
            { type: 'fill_blank', question: '___ al trabajo en metro. (IR)', answer: 'Voy', hint: 'IR yo' },
            { type: 'fill_blank', question: 'Me ___ la paella. (GUSTAR)', answer: 'gusta', hint: 'GUSTAR singular' },
            { type: 'fill_blank', question: '___ una paella, por favor. (QUERER)', answer: 'Quiero', hint: 'QUERER yo' },
            { type: 'fill_blank', question: '¿___ repetir, por favor? (PODER)', answer: 'Puede', hint: 'PODER usted' },
            { type: 'fill_blank', question: 'Me ___ la cabeza. (DOLER)', answer: 'duele', hint: 'DOLER singular' },
            { type: 'fill_blank', question: 'En mi piso ___ dos habitaciones. (there are)', answer: 'hay', hint: 'HAY' },
            { type: 'fill_blank', question: 'Me ___ a las siete. (to get up)', answer: 'levanto', hint: 'Levantarse yo' },
          ],
          valenciaTip: { title: '¡Examen Final!', text: 'This is your A1 final assessment. Take your time, review your notes, and show everything you\'ve learned! After completing this, you\'ll receive your A1 certificate. ¡Mucha suerte, Mamoune!' }
        },

        // DAY 21: GRADUATION
        { id: 'w3d7', day: 21, title: '🏆 ¡Graduación A1!', titleEn: 'A1 Graduation Day!', tags: ['culture', 'review'], objective: 'Celebrate completing A1! Review your achievements, receive your certificate, and preview A2.',
          vocabulary: [
            { es: '¡Felicidades!', en: 'Congratulations!', example: '¡Felicidades, Mamoune!', phonetic: 'feh-lee-thee-DAH-dehs' },
            { es: '¡Enhorabuena!', en: 'Congratulations! (formal)', example: '¡Enhorabuena por tu certificado!', phonetic: 'ehn-oh-rah-BWEH-nah' },
            { es: 'logro', en: 'achievement', example: 'Es un gran logro.', phonetic: 'LOH-groh' },
            { es: 'continuar', en: 'to continue', example: 'Quiero continuar aprendiendo.', phonetic: 'kohn-tee-NWAR' },
            { es: 'mejorar', en: 'to improve', example: 'Quiero mejorar mi español.', phonetic: 'meh-hoh-RAR' },
          ],
          grammar: { title: 'A1 Complete — What You\'ve Learned', explanation: 'You\'ve completed A1! Here\'s everything you can now do in Spanish.', rules: ['✅ Greet people and introduce yourself', '✅ Give personal info: name, age, nationality, profession', '✅ Describe your family', '✅ Talk about daily routines', '✅ Order food at restaurants', '✅ Go shopping and ask prices', '✅ Navigate the city and give directions', '✅ Talk about weather and time', '✅ Express likes and dislikes', '✅ Describe your home', '✅ Handle basic health situations', '✅ Use 7+ essential verbs in present tense'], table: null, examples: [] },
          reading: { title: 'Preview: What\'s Next in A2?', text: 'En el nivel A2, vas a aprender los tiempos del pasado (pretérito indefinido e imperfecto), hablar sobre experiencias pasadas, hacer planes para el futuro, y mucho más. ¡Prepárate para una aventura más grande con el español!', translation: "In level A2, you're going to learn past tenses (preterite and imperfect), talk about past experiences, make plans for the future, and much more. Get ready for a bigger adventure with Spanish!", questions: [] },
          writing: { prompt: '🎓 Write a reflection on your A1 journey. What was the hardest part? What did you enjoy most? What are your goals for A2?', hints: ['He aprendido...', 'Lo más difícil fue...', 'Me gusta...', 'En A2 quiero...'], sampleAnswer: '' },
          spelling: [],
          dialogue: [],
          exercises: [],
          valenciaTip: { title: '🏆 ¡Felicidades, Mamoune!', text: 'You\'ve completed A1! You now have the foundation to survive in Valencia. Your next challenge: spend a whole day speaking only Spanish. Go to a café, order food, ask for directions, talk to your neighbors. You\'re ready! Level A2 will take your Spanish to the next level — past tenses, future plans, and real conversations. ¡Vamos!' }
        },
      ]
    },
  ]
};
