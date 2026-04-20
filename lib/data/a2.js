export const A2_DATA = {
  id: 'a2',
  name: 'A2 — Plataforma',
  subtitle: 'The Explorer: Connecting the past, present, and future.',
  color: 'a2',
  totalDays: 21,
  description: 'In Level A2, you will learn to navigate the past tenses, describe your experiences, give advice, and handle complex travel and social situations in Valencia.',
  weeks: [
    {
      id: 'a2w1',
      number: 1,
      title: 'El Pasado: The Present Perfect',
      days: [
        {
          id: 'a2w1d1',
          day: 1,
          title: '¿Qué has hecho hoy?',
          titleEn: 'What have you done today?',
          tags: ['grammar', 'vocab'],
          vocabulary: [
            { es: 'hoy', en: 'today', example: 'Hoy hace mucho sol en Valencia.', phonetic: 'OY' },
            { es: 'esta mañana', en: 'this morning', example: 'Esta mañana he desayunado tostadas.', phonetic: 'ES-tah mah-NYAH-nah' },
            { es: 'esta semana', en: 'this week', example: 'Esta semana he estudiado español.', phonetic: 'ES-tah seh-MAH-nah' },
            { es: 'ya', en: 'already', example: 'Ya he visto esa película.', phonetic: 'YAH' },
            { es: 'todavía no', en: 'not yet', example: 'Todavía no he visitado la Ciudad de las Artes.', phonetic: 'toh-dah-VEE-ah NOH' },
            { es: 'alguna vez', en: 'ever / sometime', example: '¿Has estado alguna vez en Madrid?', phonetic: 'al-GOO-nah veth' },
            { es: 'nunca', en: 'never', example: 'Nunca he comido pulpo.', phonetic: 'NOON-kah' },
            { es: 'hacer (hecho)', en: 'to do / done', example: '¿Qué has hecho hoy?', phonetic: 'ah-THER (EH-choh)' },
            { es: 'ver (visto)', en: 'to see / seen', example: 'He visto a María.', phonetic: 'BER (VEES-toh)' },
            { es: 'escribir (escrito)', en: 'to write / written', example: 'He escrito una carta.', phonetic: 'es-kree-BEER (es-KREE-toh)' }
          ],
          grammar: {
            title: 'Pretérito Perfecto (Present Perfect)',
            explanation: 'The Pretérito Perfecto connects the past to the present. It translates to "have done", "have eaten", etc. We use it for actions in an unfinished timeframe (today, this week) or experiences in your life (ever, never). It is formed using the auxiliary verb HABER + the Past Participle.',
            rules: [
              '1. Conjugate HABER: he, has, ha, hemos, habéis, han',
              '2. Add the Past Participle: -ar verbs become -ado (hablado), -er/-ir verbs become -ido (comido, vivido).',
              '3. The participle NEVER changes its ending (it never becomes -ada or -ados).'
            ],
            table: {
              headers: ['Pronoun', 'Haber', 'Participle (Regular)', 'Irregular Participles'],
              rows: [
                ['Yo', 'he', 'hablado / comido', 'hacer -> hecho'],
                ['Tú', 'has', 'hablado / comido', 'ver -> visto'],
                ['Él/Ella/Ud.', 'ha', 'hablado / comido', 'escribir -> escrito'],
                ['Nosotros/as', 'hemos', 'hablado / comido', 'poner -> puesto'],
                ['Vosotros/as', 'habéis', 'hablado / comido', 'volver -> vuelto'],
                ['Ellos/Ellas/Uds.', 'han', 'hablado / comido', 'decir -> dicho']
              ]
            },
            examples: [
              { es: 'Hoy he trabajado mucho.', en: 'Today I have worked a lot.' },
              { es: '¿Has estado alguna vez en España?', en: 'Have you ever been to Spain?' },
              { es: 'Todavía no hemos cenado.', en: 'We haven\'t had dinner yet.' },
              { es: 'Ya han vuelto de sus vacaciones.', en: 'They have already returned from their vacation.' }
            ]
          },
          reading: {
            title: 'El diario de Ana: Un día en Valencia',
            text: 'Querido diario: Hoy ha sido un día fantástico. Esta mañana me he levantado temprano y he desayunado horchata con fartons por primera vez. ¡Qué rico! Después, he ido al centro en bicicleta y he visitado la Catedral. Ya he visto la plaza de la Virgen, pero todavía no he subido al Miguelete. Al mediodía, he comido paella con mis nuevos amigos. Esta tarde hemos paseado por el río Turia. Todavía no he escrito a mi madre, así que voy a hacerlo ahora. ¡Nunca he estado tan feliz!',
            translation: 'Dear diary: Today has been a fantastic day. This morning I got up early and had horchata with fartons for the first time. How delicious! Later, I went downtown by bike and visited the Cathedral. I have already seen the Plaza de la Virgen, but I haven\'t climbed the Miguelete yet. At noon, I ate paella with my new friends. This afternoon we strolled through the Turia riverbed. I haven\'t written to my mother yet, so I am going to do it now. I have never been so happy!',
            questions: [
              { q: '¿Qué ha desayunado Ana?', options: ['Tostadas con tomate', 'Café con leche', 'Horchata con fartons'], correct: 2 },
              { q: '¿A qué monumento TODAVÍA NO ha subido?', options: ['A la Catedral', 'Al Miguelete', 'A la plaza de la Virgen'], correct: 1 },
              { q: '¿Qué va a hacer ahora?', options: ['Dormir', 'Pasear', 'Escribir a su madre'], correct: 2 }
            ]
          },
          writing: {
            prompt: '¿Qué has hecho hoy o esta semana? Escribe 4-5 frases usando el Pretérito Perfecto.',
            hints: ['Hoy he...', 'Esta semana hemos...', 'Todavía no he...', 'Ya he...'],
            sampleAnswer: 'Hoy me he levantado a las ocho. He tomado un café y he leído las noticias. Luego, he ido a trabajar. Esta tarde he ido al gimnasio, pero todavía no he cenado. Y tú, ¿qué has hecho hoy?'
          },
          spelling: [
            { word: 'hecho', hint: 'done (irregular)' },
            { word: 'visto', hint: 'seen (irregular)' },
            { word: 'todavía', hint: 'yet / still' },
            { word: 'desayunado', hint: 'had breakfast' }
          ],
          dialogue: [
            { speaker: 'A', name: 'Laura', es: 'Hola Carlos. ¿Qué has hecho este fin de semana?', en: 'Hi Carlos. What have you done this weekend?' },
            { speaker: 'B', name: 'Carlos', es: 'He ido a la playa de la Malvarrosa el sábado, y el domingo he descansado.', en: 'I went to Malvarrosa beach on Saturday, and on Sunday I rested.' },
            { speaker: 'A', name: 'Laura', es: '¿Has comido ahí?', en: 'Did you eat there?' },
            { speaker: 'B', name: 'Carlos', es: 'Sí, he probado el arroz a banda. ¡Buenísimo!', en: 'Yes, I tried the arroz a banda. Delicious!' },
            { speaker: 'A', name: 'Laura', es: 'Yo todavía no he probado el arroz a banda, solo la paella.', en: 'I haven\'t tried arroz a banda yet, only paella.' },
            { speaker: 'B', name: 'Carlos', es: 'Tienes que probarlo alguna vez.', en: 'You have to try it sometime.' }
          ],
          exercises: [
            { type: 'multiple_choice', question: 'Ellos ___ en Valencia esta semana.', options: ['has estado', 'han estado', 'hemos estado', 'son estado'], correct: 1 },
            { type: 'multiple_choice', question: '¿___ alguna vez a Sudamérica?', options: ['Ha viajado', 'Has viajado', 'Habéis viajado', 'He viajado'], correct: 1 },
            { type: 'text_input', question: 'Translate: We have written a letter.', answer: 'Hemos escrito una carta' },
            { type: 'text_input', question: 'Translate: I have already seen that movie.', answer: 'Ya he visto esa película' }
          ],
          valenciaTip: {
            title: 'El Miguelete',
            text: 'El Miguelete is the bell tower of Valencia Cathedral. If you climb its 207 steps, you get the best panoramic view of the city!'
          }
        },
        {
          id: 'a2w1d2',
          day: 2,
          title: 'El año pasado: Pret. Indefinido',
          titleEn: 'Last year: The Preterite',
          tags: ['grammar', 'vocab'],
          vocabulary: [
            { es: 'ayer', en: 'yesterday', example: 'Ayer fui al cine.', phonetic: 'ah-YER' },
            { es: 'anoche', en: 'last night', example: 'Anoche dormí muy bien.', phonetic: 'ah-NO-cheh' },
            { es: 'el año pasado', en: 'last year', example: 'El año pasado viajé a Perú.', phonetic: 'el AH-nyo pah-SAH-doh' },
            { es: 'el mes pasado', en: 'last month', example: 'El mes pasado empecé a estudiar.', phonetic: 'el mehs pah-SAH-doh' },
            { es: 'la semana pasada', en: 'last week', example: 'La semana pasada llovió.', phonetic: 'lah seh-MAH-nah pah-SAH-dah' },
            { es: 'viajar', en: 'to travel', example: 'Viajé a Madrid.', phonetic: 'byah-HAR' },
            { es: 'nacer', en: 'to be born', example: 'Nací en 1995.', phonetic: 'nah-THER' },
            { es: 'vivir', en: 'to live', example: 'Viví allí dos años.', phonetic: 'vee-VEER' }
          ],
          grammar: {
            title: 'Pretérito Indefinido (The Preterite - Regular Verbs)',
            explanation: 'The Pretérito Indefinido is used for completed actions in the past that happened in a specific, finished timeframe (yesterday, last year, in 2010). Unlike the Present Perfect, there is no connection to the present.',
            rules: [
              'Regular -AR verbs: -é, -aste, -ó, -amos, -asteis, -aron',
              'Regular -ER / -IR verbs: -í, -iste, -ió, -imos, -isteis, -ieron',
              'Note that the "nosotros" form for -AR and -IR verbs is identical to the present tense (hablamos, vivimos). Context tells us if it\'s past or present.'
            ],
            table: {
              headers: ['Pronoun', 'Hablar (-ar)', 'Comer (-er)', 'Vivir (-ir)'],
              rows: [
                ['Yo', 'hablé', 'comí', 'viví'],
                ['Tú', 'hablaste', 'comiste', 'viviste'],
                ['Él/Ella/Ud.', 'habló', 'comió', 'vivió'],
                ['Nosotros/as', 'hablamos', 'comimos', 'vivimos'],
                ['Vosotros/as', 'hablasteis', 'comisteis', 'vivisteis'],
                ['Ellos/Ellas/Uds.', 'hablaron', 'comieron', 'vivieron']
              ]
            },
            examples: [
              { es: 'Ayer hablé con mi jefe.', en: 'Yesterday I spoke with my boss.' },
              { es: 'El año pasado viví en Barcelona.', en: 'Last year I lived in Barcelona.' },
              { es: 'Mis padres viajaron a Italia en septiembre.', en: 'My parents traveled to Italy in September.' },
              { es: '¿A qué hora comisteis ayer?', en: 'What time did you guys eat yesterday?' }
            ]
          },
          reading: {
            title: 'Mi viaje a Valencia en 2022',
            text: 'El año pasado, mis amigos y yo viajamos a Valencia por primera vez. Viajamos en marzo para ver las Fallas. Llegamos al aeropuerto y tomamos un taxi al hotel. El primer día, caminamos por el centro histórico y visitamos la Lonja de la Seda. Por la noche, comimos en un restaurante tradicional y probamos la paella. Un día alquilamos bicicletas y pedaleamos por los Jardines del Turia hasta la playa. Disfrutamos muchísimo del viaje y regresamos a casa muy contentos.',
            translation: 'Last year, my friends and I traveled to Valencia for the first time. We traveled in March to see Las Fallas. We arrived at the airport and took a taxi to the hotel. The first day, we walked through the historic center and visited the Silk Exchange. At night, we ate in a traditional restaurant and tried paella. One day we rented bicycles and rode through the Turia Gardens to the beach. We enjoyed the trip very much and returned home very happy.',
            questions: [
              { q: '¿Cuándo viajaron a Valencia?', options: ['Ayer', 'El año pasado', 'El mes pasado'], correct: 1 },
              { q: '¿Qué hicieron el primer día?', options: ['Fueron a la playa', 'Caminaron por el centro', 'Alquilaron bicicletas'], correct: 1 },
              { q: '¿Cómo fueron a la playa?', options: ['En taxi', 'En bicicleta', 'Caminando'], correct: 1 }
            ]
          },
          writing: {
            prompt: 'Describe un viaje que hiciste en el pasado (dónde fuiste, con quién, qué visitaste). Escribe 4-5 frases usando el Pretérito Indefinido.',
            hints: ['El año pasado viajé a...', 'Viajé con...', 'Visitamos...', 'Comimos...'],
            sampleAnswer: 'El año pasado viajé a Roma con mi familia. Llegamos el viernes y visitamos el Coliseo. Caminamos por la ciudad y comimos mucha pizza. Disfrutamos mucho del viaje y regresamos el lunes.'
          },
          spelling: [
            { word: 'viajaron', hint: 'they traveled' },
            { word: 'comimos', hint: 'we ate' },
            { word: 'pasado', hint: 'past' },
            { word: 'ayer', hint: 'yesterday' }
          ],
          dialogue: [
            { speaker: 'A', name: 'Ana', es: 'Hola Juan, ¿qué tal el fin de semana?', en: 'Hi Juan, how was the weekend?' },
            { speaker: 'B', name: 'Juan', es: 'Muy bien. El sábado salí con unos amigos por el barrio de Ruzafa.', en: 'Great. On Saturday I went out with some friends in the Ruzafa neighborhood.' },
            { speaker: 'A', name: 'Ana', es: '¿A qué hora regresaste a casa?', en: 'What time did you return home?' },
            { speaker: 'B', name: 'Juan', es: 'Regresé muy tarde, a las tres de la mañana.', en: 'I returned very late, at three in the morning.' },
            { speaker: 'A', name: 'Ana', es: '¡Madre mía! Yo me quedé en casa y vi una película.', en: 'My goodness! I stayed at home and watched a movie.' }
          ],
          exercises: [
            { type: 'multiple_choice', question: 'Ayer (yo) ___ con mi madre por teléfono.', options: ['hablo', 'habló', 'hablé', 'hablar'], correct: 2 },
            { type: 'multiple_choice', question: 'Ellos ___ en Madrid en 2015.', options: ['viven', 'vivieron', 'vivió', 'vivimos'], correct: 1 },
            { type: 'text_input', question: 'Translate: He ate an apple yesterday.', answer: 'Ayer comió una manzana' },
            { type: 'text_input', question: 'Translate: We traveled to Mexico last year.', answer: 'El año pasado viajamos a México' }
          ],
          valenciaTip: {
            title: 'La Lonja de la Seda',
            text: 'The Silk Exchange is a stunning, late Gothic style building. Built in the 15th century, it shows the massive wealth Valencia had during its golden age of silk trading.'
          }
        },
        {
          id: 'a2w1d3',
          day: 3,
          title: 'Fui, Tuve, Hice: Irregulares',
          titleEn: 'I went, I had, I did: Irregular Preterites',
          tags: ['grammar', 'vocab'],
          vocabulary: [
            { es: 'ir', en: 'to go', example: 'Fui al supermercado.', phonetic: 'EER' },
            { es: 'ser', en: 'to be', example: 'La película fue excelente.', phonetic: 'SER' },
            { es: 'tener', en: 'to have', example: 'Tuve un problema ayer.', phonetic: 'teh-NER' },
            { es: 'estar', en: 'to be (location/state)', example: 'Estuve en casa todo el día.', phonetic: 'es-TAR' },
            { es: 'hacer', en: 'to do / to make', example: 'Hice la cena para todos.', phonetic: 'ah-THER' },
            { es: 'decir', en: 'to say', example: 'Me dijo la verdad.', phonetic: 'deh-THEER' },
            { es: 'poder', en: 'to be able to', example: 'No pude ir a la fiesta.', phonetic: 'poh-DER' },
            { es: 'venir', en: 'to come', example: 'Vinieron a visitarme.', phonetic: 'beh-NEER' }
          ],
          grammar: {
            title: 'Pretérito Indefinido (Irregular Verbs)',
            explanation: 'Many very common verbs are highly irregular in the Preterite tense. Notice that IR (to go) and SER (to be) have the EXACT same conjugation in the past! Also, most irregular preterites DO NOT have accent marks.',
            rules: [
              'IR / SER: fui, fuiste, fue, fuimos, fuisteis, fueron',
              'TENER: tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron',
              'HACER: hice, hiciste, hizo, hicimos, hicisteis, hicieron',
              'ESTAR: estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron',
              'Many of these share the same "irregular" ending set: -e, -iste, -o, -imos, -isteis, -ieron'
            ],
            table: {
              headers: ['Pronoun', 'Ir / Ser', 'Tener', 'Hacer', 'Estar'],
              rows: [
                ['Yo', 'fui', 'tuve', 'hice', 'estuve'],
                ['Tú', 'fuiste', 'tuviste', 'hiciste', 'estuviste'],
                ['Él/Ella/Ud.', 'fue', 'tuvo', 'hizo', 'estuvo'],
                ['Nosotros/as', 'fuimos', 'tuvimos', 'hicimos', 'estuvimos'],
                ['Vosotros/as', 'fuisteis', 'tuvisteis', 'hicisteis', 'estuvisteis'],
                ['Ellos/Ellas/Uds.', 'fueron', 'tuvieron', 'hicieron', 'estuvieron']
              ]
            },
            examples: [
              { es: 'Ayer fui al teatro y la obra fue muy aburrida.', en: 'Yesterday I went to the theater and the play was very boring.' },
              { es: 'Ayer tuve mucho trabajo, así que estuve en la oficina hasta tarde.', en: 'Yesterday I had a lot of work, so I was in the office until late.' },
              { es: 'El año pasado hicimos una fiesta enorme.', en: 'Last year we threw a huge party.' }
            ]
          },
          reading: {
            title: 'El fin de semana desastroso de Marcos',
            text: '¡Qué fin de semana tuve! El viernes por la noche fui a una fiesta, pero fue un desastre. Llegué tarde porque no pude encontrar la calle. Cuando llegué, estuve solo mucho tiempo porque mis amigos no vinieron. El sábado hice planes para ir a la playa, pero llovió todo el día. Por eso, estuve en casa y tuve que limpiar mi habitación. El domingo fui a comer con mis padres. Mi madre hizo una paella riquísima y, al final, el fin de semana no fue tan malo.',
            translation: 'What a weekend I had! On Friday night I went to a party, but it was a disaster. I arrived late because I couldn\'t find the street. When I arrived, I was alone for a long time because my friends didn\'t come. On Saturday I made plans to go to the beach, but it rained all day. Because of that, I was at home and had to clean my room. On Sunday I went to eat with my parents. My mother made a delicious paella and, in the end, the weekend wasn\'t so bad.',
            questions: [
              { q: '¿Cómo fue la fiesta del viernes?', options: ['Fue muy divertida', 'Fue un desastre', 'Fue interesante'], correct: 1 },
              { q: '¿Por qué llegó tarde?', options: ['Porque llovió', 'Porque no encontró la calle', 'Porque limpió la habitación'], correct: 1 },
              { q: '¿Qué hizo el domingo?', options: ['Limpió su habitación', 'Fue a comer con sus padres', 'Fue a la playa'], correct: 1 }
            ]
          },
          writing: {
            prompt: '¿Qué hiciste el fin de semana pasado? Usa los verbos IR, SER, ESTAR, TENER o HACER en pasado.',
            hints: ['El fin de semana pasado fui a...', 'Estuve con...', 'Tuve que...', 'Hicimos...'],
            sampleAnswer: 'El fin de semana pasado fui a un concierto. Fue increíble. Mis amigos y yo estuvimos en primera fila. Después del concierto, tuvimos mucha hambre, así que fuimos a cenar. Hice muchas fotos esa noche.'
          },
          spelling: [
            { word: 'estuvimos', hint: 'we were (estar)' },
            { word: 'hicieron', hint: 'they did' },
            { word: 'tuve', hint: 'I had' },
            { word: 'fue', hint: 'he/she/it was or went' }
          ],
          dialogue: [
            { speaker: 'A', name: 'Laura', es: 'Hola, ¿dónde estuviste ayer? No te vi en clase.', en: 'Hi, where were you yesterday? I didn\'t see you in class.' },
            { speaker: 'B', name: 'David', es: 'Ayer tuve que ir al médico.', en: 'Yesterday I had to go to the doctor.' },
            { speaker: 'A', name: 'Laura', es: '¿Qué te pasó? ¿Estuvo grave?', en: 'What happened to you? Was it serious?' },
            { speaker: 'B', name: 'David', es: 'No, no fue nada grave. Solo un dolor de estómago.', en: 'No, it wasn\'t anything serious. Just a stomach ache.' },
            { speaker: 'A', name: 'Laura', es: '¿Y qué hiciste después?', en: 'And what did you do after?' },
            { speaker: 'B', name: 'David', es: 'Fui a la farmacia y luego estuve en la cama todo el día.', en: 'I went to the pharmacy and then I was in bed all day.' }
          ],
          exercises: [
            { type: 'multiple_choice', question: 'Nosotros ___ al cine ayer y la película ___ muy buena.', options: ['fuimos / fue', 'fuimos / fuimos', 'fui / fue', 'fueron / fue'], correct: 0 },
            { type: 'multiple_choice', question: 'Ayer yo ___ que trabajar hasta muy tarde.', options: ['tení', 'tuvo', 'tuve', 'tengo'], correct: 2 },
            { type: 'text_input', question: 'Translate: He made a cake yesterday.', answer: 'Hizo un pastel ayer' },
            { type: 'text_input', question: 'Translate: Where were you yesterday?', answer: '¿Dónde estuviste ayer?' }
          ],
          valenciaTip: {
            title: 'Las Fallas: Origen',
            text: 'Las Fallas actually originated from a medieval tradition where carpenters would burn their old wood (parots) on the eve of Saint Joseph to celebrate the end of winter.'
          }
        },
        {
          id: 'a2w1d4',
          day: 4,
          title: 'Cuando era niño: El Imperfecto',
          titleEn: 'When I was a kid: The Imperfect',
          tags: ['grammar', 'reading'],
          vocabulary: [
            { es: 'cuando era niño', en: 'when I was a child', example: 'Cuando era niño, jugaba mucho en la calle.', phonetic: 'KWAHN-doh EH-rah NEE-nyo' },
            { es: 'siempre', en: 'always', example: 'Siempre comía manzanas.', phonetic: 'SYEM-preh' },
            { es: 'a menudo', en: 'often', example: 'Íbamos a la playa a menudo.', phonetic: 'ah meh-NOO-doh' },
            { es: 'todos los días', en: 'every day', example: 'Leía libros todos los días.', phonetic: 'TOH-dos los DEE-ahs' },
            { es: 'antes', en: 'before / in the past', example: 'Antes, la ciudad era más tranquila.', phonetic: 'AHN-tes' },
            { es: 'jugar', en: 'to play', example: 'Jugábamos en el parque.', phonetic: 'hoo-GAR' },
            { es: 'soler', en: 'to usually do', example: 'Solía dormir la siesta.', phonetic: 'soh-LER' }
          ],
          grammar: {
            title: 'Pretérito Imperfecto (The Imperfect)',
            explanation: 'The Imperfect is the *other* past tense. It’s used to describe ongoing past actions, habits ("I used to..."), descriptions of people/places in the past, and setting the scene. It focuses on the continuous nature of the action rather than its completion.',
            rules: [
              '-AR verbs take the endings: -aba, -abas, -aba, -ábamos, -abais, -aban',
              '-ER/-IR verbs take the endings: -ía, -ías, -ía, -íamos, -íais, -ían',
              'Irregular verbs? Only THREE! Ser (era), Ir (iba), Ver (veía)'
            ],
            table: {
              headers: ['Pronoun', '-ar (Jugar)', '-er/-ir (Comer)', 'Ir (to go)', 'Ser (to be)'],
              rows: [
                ['Yo', 'jugaba', 'comía', 'iba', 'era'],
                ['Tú', 'jugabas', 'comías', 'ibas', 'eras'],
                ['Él/Ella', 'jugaba', 'comía', 'iba', 'era'],
                ['Nosotros', 'jugábamos', 'comíamos', 'íbamos', 'éramos'],
                ['Vosotros', 'jugabais', 'comíais', 'ibais', 'erais'],
                ['Ellos', 'jugaban', 'comían', 'iban', 'eran']
              ]
            },
            examples: [
              { es: 'Cuando era pequeña, iba al parque todos los días.', en: 'When I was little, I used to go to the park every day.' },
              { es: 'Antes, mi abuela cocinaba paella todos los domingos.', en: 'In the past, my grandmother would cook paella every Sunday.' },
              { es: 'Hacía mucho calor y el cielo era azul.', en: 'It was very hot and the sky was blue. (Setting the scene)' }
            ]
          },
          reading: {
            title: 'La Valencia de mis abuelos',
            text: 'Mi abuelo se llama Ramón y tiene ochenta años. A menudo me habla de cómo era Valencia cuando él era joven. Antes, la ciudad era mucho más pequeña y tranquila. No había tantos coches y los niños jugaban en la calle con total libertad. Mi abuelo me cuenta que él solía ir a la playa en tranvía. En verano, su familia pasaba los fines de semana en la Albufera. Allí, alquilaban una barca de madera y pescaban. La comida también era diferente; compraban los ingredientes frescos en el mercado todos los días. Ahora todo es muy rápido, pero a él le gustaba la tranquilidad de antes.',
            translation: 'My grandfather\'s name is Ramón and he is eighty years old. He often talks to me about what Valencia was like when he was young. In the past, the city was much smaller and quieter. There weren\'t as many cars and the children played in the street with total freedom. My grandfather tells me that he used to go to the beach by tram. In summer, his family spent the weekends at the Albufera. There, they rented a wooden boat and fished. The food was also different; they bought fresh ingredients at the market every day. Now everything is very fast, but he liked the tranquility of the past.',
            questions: [
              { q: '¿Cómo era la ciudad cuando el abuelo era joven?', options: ['Más grande y ruidosa', 'Más pequeña y tranquila', 'Idéntica a hoy'], correct: 1 },
              { q: '¿Cómo iba a la playa?', options: ['En coche', 'En bicicleta', 'En tranvía'], correct: 2 },
              { q: '¿Qué hacían en la Albufera?', options: ['Dormían', 'Pescaban', 'Nadaban'], correct: 1 }
            ]
          },
          writing: {
            prompt: '¿Qué cosas hacías frecuentemente cuando eras niño/a? Usa el Imperfecto (jugaba, iba, comía...).',
            hints: ['Cuando era niño/a...', 'Todos los días yo...', 'En verano mi familia...', 'No me gustaba...'],
            sampleAnswer: 'Cuando era niño, vivía en una casa muy grande. Todos los días jugaba en el jardín con mi perro. Me encantaba comer chocolate y no me gustaban las verduras. En verano, siempre íbamos a la casa de mis abuelos cerca de la playa.'
          },
          exercises: [
            { type: 'multiple_choice', question: 'Cuando yo ___ (ser) pequeño, ___ (tener) un perro llamado Max.', options: ['era / tenía', 'fui / tuve', 'era / tuve', 'fui / tenía'], correct: 0 },
            { type: 'multiple_choice', question: 'De joven, nosotros ___ (ir) al cine todas las semanas.', options: ['fuimos', 'íbamos', 'ibais', 'iban'], correct: 1 },
            { type: 'text_input', question: 'Translate: She used to read every day.', answer: 'Ella leía todos los días' }
          ]
        },
        {
          id: 'a2w1d5',
          day: 5,
          title: 'Dos Caminos: Pretérito vs Imperfecto',
          titleEn: 'Two Paths: Preterite vs Imperfect',
          tags: ['grammar', 'writing'],
          vocabulary: [
            { es: 'mientras', en: 'while', example: 'Mientras leía, el teléfono sonó.', phonetic: 'MYEN-tras' },
            { es: 'de repente', en: 'suddenly', example: 'De repente, empezó a llover.', phonetic: 'deh reh-PEN-teh' },
            { es: 'entonces', en: 'then', example: 'Entonces él dijo que no.', phonetic: 'en-TON-thes' },
            { es: 'porque', en: 'because (for giving reasons in the past)', example: 'No fui porque estaba cansado.', phonetic: 'POR-keh' }
          ],
          grammar: {
            title: 'Contar Historias: Combining the Pasts',
            explanation: 'When telling a story, we use both past tenses together. The Imperfect sets the scene, describes backgrounds or ongoing actions ("was doing"). The Preterite is the interrupting action or the main event ("happened").',
            rules: [
              '1. Ongoing past action = Imperfect (Yo caminaba por la calle - I was walking down the street)',
              '2. Interrupting action = Preterite (De repente, vi a Juan - Suddenly, I saw Juan)',
              '3. Background details (weather, age, time) = Imperfect (Hacía sol, eran las tres)',
              '4. Series of completed events = Preterite (Entré, pagué y salí)'
            ],
            table: {
              headers: ['Imperfect (Background)', '+', 'Preterite (Event)'],
              rows: [
                ['Yo veía la televisión...', 'cuando', 'alguien llamó a la puerta.'],
                ['Hacía mucho frío...', 'así que', 'me puse un abrigo cerrado.'],
                ['Mientras nosotros cenábamos...', ',', 'se fue la luz (power went out).']
              ]
            },
            examples: [
              { es: 'Ayer hacía mucho sol (Imp), así que fui (Pret) a la playa.', en: 'Yesterday it was very sunny, so I went to the beach.' },
              { es: 'Yo dormía (Imp) cuando el teléfono sonó (Pret).', en: 'I was sleeping when the phone rang.' }
            ]
          },
          reading: {
            title: 'Una sorpresa en la calle',
            text: 'Era un martes por la tarde. Hacía mucho frío y llovía un poco. Yo caminaba rápidamente por el centro porque no tenía paraguas. Las calles estaban vacías. Mientras cruzaba la plaza del Ayuntamiento, vi a algo extraño. Había un pequeño perro debajo de un banco. El perro temblaba porque tenía mucho frío. Me acerqué, tomé al perro en mis brazos y fui a buscar una tienda de animales para comprar comida. Al final, me llevé al perro a mi casa y ahora es mi mejor amigo.',
            translation: 'It was a Tuesday afternoon. It was very cold and raining a little. I was walking quickly through the center because I didn\'t have an umbrella. The streets were empty. While crossing the Town Hall square, I saw something strange. There was a small dog under a bench. The dog was shivering because it was very cold. I approached, took the dog in my arms and went to look for a pet store to buy food. In the end, I took the dog home and now he is my best friend.',
            questions: [
              { q: '¿Qué tiempo hacía?', options: ['Hacía sol', 'Hacía mucho frío y llovía', 'Estaba nevando'], correct: 1 },
              { q: '¿Qué estaba haciendo el narrador cuando ocurrió el evento principal?', options: ['Estaba trabajando', 'Cruzaba la plaza', 'Estaba comprando comida'], correct: 1 },
              { q: '¿Qué acción interrumpe la escena ("Preterite")?', options: ['Vi a algo extraño', 'Hacía frío', 'Las calles estaban vacías'], correct: 0 }
            ]
          },
          writing: {
            prompt: 'Cuenta una anécdota corta. Empieza describiendo la situación (Imperfecto: Era de noche, yo estaba en casa...) y luego qué pasó (Pretérito: De repente, escuché un ruido...).',
            hints: ['Era un día...', 'Yo estaba...', 'Mientras...', 'De repente...'],
            sampleAnswer: 'Era un sábado por la mañana. Hacía sol y yo caminaba por la playa. Tenía mucha hambre. De repente, vi un restaurante muy bonito. Entré, pedí un café y comí un cruasán. Fue delicioso.'
          },
          exercises: [
            { type: 'multiple_choice', question: 'Nosotros ___ (cenar) cuando alguien ___ (llamar) a la puerta.', options: ['cenamos / llamaba', 'cenábamos / llamó', 'cenábamos / llamaba', 'cenamos / llamó'], correct: 1 },
            { type: 'multiple_choice', question: '___ (ser) las diez de la noche cuando la película ___ (terminar).', options: ['fueron / terminó', 'eran / terminó', 'eran / terminaba', 'fueron / terminaba'], correct: 1 },
            { type: 'text_input', question: 'Translate: It was raining when I arrived.', answer: 'Llovía cuando llegué' }
          ]
        },
        {
          id: 'a2w1d6',
          day: 6,
          title: 'Repaso Semanal',
          titleEn: 'Weekly Review',
          tags: ['review', 'listening', 'grammar'],
          grammar: {
            title: 'Resumen de los Tiempos del Pasado',
            explanation: 'This week we covered all the major past tenses in Spanish!',
            rules: [
              'Pretérito Perfecto (he hablado): Unfinished time or experiences. Focuses on the present result.',
              'Pretérito Indefinido (hablé): Finished, specific past events. Focuses on the action itself.',
              'Pretérito Imperfecto (hablaba): Habits, descriptions, and ongoing background actions. Focuses on the context.'
            ]
          },
          exercises: [
            { type: 'multiple_choice', question: '¿Alguna vez ___ (probar) la paella valenciana?', options: ['probaste', 'has probado', 'probabas', 'pruebas'], correct: 1 },
            { type: 'multiple_choice', question: 'El año pasado mi hermana ___ (comprar) una casa nueva.', options: ['ha comprado', 'compraba', 'compró', 'compra'], correct: 2 },
            { type: 'multiple_choice', question: 'De pequeño, yo ___ (tener) miedo a la oscuridad.', options: ['tenía', 'tuve', 'he tenido', 'tengo'], correct: 0 },
            { type: 'text_input', question: 'Translate: Today I have worked a lot.', answer: 'Hoy he trabajado mucho' },
            { type: 'text_input', question: 'Translate: I went to the store yesterday.', answer: 'Ayer fui a la tienda' }
          ],
          dialogue: [
            { speaker: 'A', name: 'Marta', es: '¿Has estado en el nuevo museo?', en: 'Have you been to the new museum?' },
            { speaker: 'B', name: 'Luis', es: 'Sí, fui la semana pasada.', en: 'Yes, I went last week.' },
            { speaker: 'A', name: 'Marta', es: '¿Y qué tal? ¿Te gustó?', en: 'And how was it? Did you like it?' },
            { speaker: 'B', name: 'Luis', es: 'Me encantó. Era muy moderno y tenía muchas exposiciones interactivas. Mientras caminaba por el museo, vi a un amigo.', en: 'I loved it. It was very modern and had many interactive exhibits. While I was walking through the museum, I saw a friend.' },
            { speaker: 'A', name: 'Marta', es: '¡Qué casualidad! Yo todavía no he ido.', en: 'What a coincidence! I haven\'t gone yet.' }
          ]
        },
        {
          id: 'a2w1d7',
          day: 7,
          title: 'Cultura: La Historia Textil',
          titleEn: 'Culture: The Textile History',
          tags: ['culture', 'reading'],
          vocabulary: [
            { es: 'la seda', en: 'silk' },
            { es: 'el siglo', en: 'century' },
            { es: 'construir', en: 'to build' },
            { es: 'el comercio', en: 'trade/commerce' },
            { es: 'próspero', en: 'prosperous' }
          ],
          reading: {
            title: 'La Edad de Oro Valenciana',
            text: 'En el siglo XV (quince), Valencia era una de las ciudades más ricas e importantes del Mediterráneo gracias al comercio de la seda. Esta época se conoce como el Siglo de Oro valenciano. Durante este tiempo, la ciudad creció mucho y se construyeron edificios magníficos. El edificio más representativo de esta prosperidad es La Lonja de la Seda. Los comerciantes de toda Europa venían a Valencia para comprar y vender productos. En esa época, se escribió el primer libro impreso en España ("Obres o Trobes en lahors de la Verge Maria") en Valencia. La ciudad era un centro no solo económico, sino también cultural y literario espectacular.',
            translation: 'In the 15th century, Valencia was one of the richest and most important cities in the Mediterranean thanks to the silk trade. This era is known as the Valencian Golden Age. During this time, the city grew a lot and magnificent buildings were built. The most representative building of this prosperity is The Silk Exchange. Merchants from all over Europe came to Valencia to buy and sell products. At that time, the first printed book in Spain ("Obres o Trobes en lahors de la Verge Maria") was written in Valencia. The city was not only an economic center, but also a spectacular cultural and literary one.',
            questions: [
              { q: '¿Qué producto hizo muy rica a Valencia en el siglo XV?', options: ['El oro', 'La seda', 'La cerámica'], correct: 1 },
              { q: '¿Qué edificio es el más representativo de esta época?', options: ['La Catedral', 'La Ciudad de las Artes', 'La Lonja de la Seda'], correct: 2 },
              { q: 'Además del comercio, ¿en qué otro aspecto destacó Valencia?', options: ['Cultura y literatura', 'Agricultura', 'Deportes'], correct: 0 }
            ]
          },
          valenciaTip: {
            title: 'Barrio de Velluters',
            text: 'The Velluters neighborhood (velvet makers) in Ciutat Vella was the epicenter of the silk industry. Today, you can visit the interesting Museo de la Seda located there!'
          }
        }
      ]
    }
  ]
};
