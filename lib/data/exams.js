export const EXAMS_DATA = {
  a1: {
    id: 'a1_exam',
    level: 'A1 - Acceso',
    title: 'Examen Final A1 (DELE Style)',
    description: 'Prueba tu nivel A1 con este examen final. Necesitas un 60% para aprobar.',
    passScore: 60,
    sections: [
      {
        id: 'reading',
        title: 'Comprensión de Lectura',
        type: 'reading',
        points: 25,
        passages: [
          {
            text: 'Hola, me llamo Carlos y soy de Madrid. Tengo 28 años y soy profesor de español. Vivo en un piso pequeño en el centro. Mi piso tiene dos habitaciones, un salón, una cocina y un baño. Me gusta mucho leer y hacer deporte. Los fines de semana, voy al parque con mi perro Max. Mi familia vive cerca, así que como con mis padres los domingos.',
            questions: [
              { q: '¿De dónde es Carlos?', options: ['De Barcelona', 'De Madrid', 'De Valencia'], correct: 1 },
              { q: '¿Qué profesión tiene?', options: ['Profesor', 'Médico', 'Estudiante'], correct: 0 },
              { q: '¿Cuántas habitaciones tiene su piso?', options: ['Una', 'Dos', 'Tres'], correct: 1 },
              { q: '¿Qué hace los fines de semana?', options: ['Trabaja', 'Va al cine', 'Va al parque con su perro'], correct: 2 }
            ]
          }
        ]
      },
      {
        id: 'listening',
        title: 'Comprensión Auditiva',
        type: 'listening',
        points: 25,
        audio: 'Buenos días. Quería reservar una mesa para cenar esta noche a las nueve y media, para cuatro personas. A nombre de Martínez. ¿Tienen menú vegetariano? Gracias.',
        questions: [
          { q: '¿Para qué momento del día es la reserva?', options: ['Para comer', 'Para cenar', 'Para desayunar'], correct: 1 },
          { q: '¿Para cuántas personas es?', options: ['Dos', 'Tres', 'Cuatro'], correct: 2 },
          { q: '¿A qué hora quieren cenar?', options: ['A las ocho', 'A las nueve', 'A las nueve y media'], correct: 2 },
          { q: '¿Qué tipo de menú preguntan si tienen?', options: ['Menú infantil', 'Menú vegetariano', 'Menú sin gluten'], correct: 1 }
        ]
      },
      {
        id: 'grammar',
        title: 'Uso de la Lengua',
        type: 'grammar',
        points: 25,
        questions: [
          { q: 'Yo ___ de México, pero ahora ___ en Valencia.', options: ['soy / soy', 'soy / estoy', 'estoy / soy', 'estoy / estoy'], correct: 1 },
          { q: 'Mi hermana ___ veinticinco años.', options: ['es', 'tiene', 'está', 'hay'], correct: 1 },
          { q: 'En mi barrio ___ un supermercado muy grande.', options: ['es', 'está', 'tiene', 'hay'], correct: 3 },
          { q: 'Ellos ___ en la oficina todos los días a las nueve.', options: ['empiezan', 'empieza', 'empezamos', 'empezar'], correct: 0 },
          { q: 'Los sábados siempre ___ tarde.', options: ['acostarme', 'me acuesto', 'te acuestas', 'se acuestan'], correct: 1 }
        ]
      },
      {
        id: 'writing',
        title: 'Expresión Escrita',
        type: 'writing',
        points: 25,
        prompt: 'Presentación personal: Escribe un mensaje (50-60 palabras) presentándote. Incluye: cómo te llamas, de dónde eres, qué idiomas hablas, a qué te dedicas y por qué estudias español.',
        minWords: 30
      }
    ]
  },
  a1_hardo: {
    id: 'a1_hardo',
    level: 'A1 - Avanzado',
    title: 'Physical Hardo A1 Examen',
    description: 'A physical and practical exam. Test your real-world survival skills in Spanish. Minimum 70% to pass.',
    passScore: 70,
    sections: [
      {
        id: 'reading',
        title: 'Comprensión de Lectura (Hardo)',
        type: 'reading',
        points: 30,
        passages: [
          {
            text: 'Ayer Juan tuvo un día muy ocupado. Se levantó a las seis de la mañana, desayunó muy rápido y corrió para alcanzar el autobús 24. En el trabajo, su ordenador se rompió y tuvo que ir a la tienda de tecnología en el centro comercial. Por la tarde, empezó a llover muchísimo, pero no tenía paraguas. Llegó a casa empapado y con dolor de cabeza.',
            questions: [
              { q: '¿A qué hora se levantó Juan?', options: ['A las siete', 'A las cinco', 'A las seis'], correct: 2 },
              { q: '¿Qué le pasó a su ordenador?', options: ['Funcionaba bien', 'Se rompió', 'Se perdió'], correct: 1 },
              { q: '¿Qué medio de transporte intentó tomar?', options: ['Autobús 24', 'Metro', 'Taxi'], correct: 0 },
              { q: '¿Cómo llegó a casa?', options: ['Seco y feliz', 'Empapado y con dolor de cabeza', 'Tarde pero bien'], correct: 1 }
            ]
          }
        ]
      },
      {
        id: 'grammar',
        title: 'Respuestas Rápidas (Gramática)',
        type: 'grammar',
        points: 40,
        questions: [
          { q: 'Ayer yo ___ a la tienda para comprar pan.', options: ['voy', 'fui', 'iba', 'ir'], correct: 1 },
          { q: 'A nosotros no nos ___ los lunes.', options: ['gusta', 'gustan', 'gustamos', 'gustáis'], correct: 1 },
          { q: 'Perdone, ¿___ un banco por aquí cerca?', options: ['hay', 'está', 'es', 'tiene'], correct: 0 },
          { q: 'No ___ dinero en la cartera para pagar.', options: ['tengo', 'soy', 'voy', 'hago'], correct: 0 },
          { q: 'El mercado ___ a la derecha de la farmacia.', options: ['hay', 'es', 'está', 'tiene'], correct: 2 }
        ]
      },
      {
        id: 'writing',
        title: 'Situación Práctica Escrita',
        type: 'writing',
        points: 30,
        prompt: 'Estás perdido en la ciudad y tu teléfono no tiene batería. Escribe en español una frase preguntando a alguien cómo llegar a la estación de tren más cercana.',
        minWords: 10
      }
    ]
  },
  a1_axis: {
    id: 'a1_axis',
    level: 'A1 - Axis',
    title: 'Exam Axis Basic Hard',
    description: 'An axis-tier test focusing on complex structures for basic level. Push your A1 limits.',
    passScore: 75,
    sections: [
      {
        id: 'grammar',
        title: 'Estructuras Complejas A1',
        type: 'grammar',
        points: 50,
        questions: [
          { q: '¿Qué tiempo hace hoy en tu ciudad?', options: ['Es lloviendo', 'Hace mucho frío y llueve', 'Está sol', 'Hace llover'], correct: 1 },
          { q: '¿Tus padres ___ en el campo o en la ciudad?', options: ['viven', 'vive', 'vivís', 'vivimos'], correct: 0 },
          { q: '¿Qué hora es? - ___ las cuatro menos cuarto.', options: ['Son', 'Es', 'Están', 'Hay'], correct: 0 },
          { q: '___ libros rojos son de mi hermano.', options: ['Ese', 'Estos', 'Este', 'Aquellas'], correct: 1 }
        ]
      },
      {
        id: 'reading',
        title: 'Lectura Comprensiva',
        type: 'reading',
        points: 50,
        passages: [
          {
            text: 'Estimados clientes, nuestro supermercado va a cambiar de horario. A partir de la próxima semana, abrimos desde las 08:30 hasta las 21:00 horas sin interrupción. Además, los domingos abriremos solo por la mañana, de 09:00 a 14:00. Les recordamos que nuestra panadería ofrece pan caliente cada día a las 10:00 y a las 18:00.',
            questions: [
              { q: '¿A qué hora cierra el supermercado entre semana?', options: ['A las 20:30', 'A las 21:00', 'A las 22:00'], correct: 1 },
              { q: '¿El supermercado abre los domingos por la tarde?', options: ['Sí, hasta las 21:00', 'No se sabe', 'No, sólo por la mañana'], correct: 2 },
              { q: '¿A qué horas hay pan caliente en la panadería?', options: ['A las 10:00 y 18:00', 'Todo el día', 'A las 14:00 y a las 21:00'], correct: 0 }
            ]
          }
        ]
      }
    ]
  },
  a1_smart_final: {
    id: 'a1_smart_final',
    level: 'A1 - Maestro',
    title: 'Smart A1 Final (The Hardest One)',
    description: 'The ultimate final exam. Smart scenario questions to truly prove mastery of A1.',
    passScore: 85,
    sections: [
      {
        id: 'reading',
        title: 'Análisis de Texto (Inteligente)',
        type: 'reading',
        points: 40,
        passages: [
          {
            text: 'Carmen y Luis planean sus vacaciones. Carmen dice: "Quiero ir a la montaña porque detesto el calor y me encanta caminar." Luis responde: "Pero yo prefiero el mar. En la playa podemos nadar y relajarnos. La costa tiene comida fabulosa. ¿Por qué no vamos cinco días a la montaña y luego cinco días a la playa?" Carmen sonríe y acepta la propuesta.',
            questions: [
              { q: '¿Por qué Carmen quiere ir a la montaña?', options: ['Porque le gusta el mar', 'Porque odia el calor y le gusta caminar', 'Porque la comida es buena'], correct: 1 },
              { q: '¿Qué argumento usa Luis para ir a la playa?', options: ['Hace mucha lluvia', 'Nadar y comer muy bien', 'Para dormir todo el día'], correct: 1 },
              { q: '¿Cómo resuelven la situación?', options: ['No van de vacaciones', 'Van a la montaña solos', 'Dividen las vacaciones entre ambos lugares'], correct: 2 },
              { q: '¿Está de acuerdo Carmen al final?', options: ['No, está enfadada', 'Sí, acepta y sonríe', 'No se sabe todavía'], correct: 1 }
            ]
          }
        ]
      },
      {
        id: 'grammar',
        title: 'Gramática de Situación (Escenarios)',
        type: 'grammar',
        points: 30,
        questions: [
          { q: 'Imagina que estornudas en público. ¿Qué te dicen en España?', options: ['¡Salud!', '¡Adiós!', '¡Buen provecho!', '¡Saluda!'], correct: 0 },
          { q: '¿Cuál es la forma correcta si hablas con una persona mayor y muy formal?', options: ['¿Cómo te llamas tú?', 'Hola chico, ¿qué tal?', 'Buenos días, ¿cómo se llama usted?', 'Dime tú.'], correct: 2 },
          { q: 'Quiero un café ___ leche y ___ azúcar, porque estoy a dieta.', options: ['con / con', 'sin / sin', 'con / sin', 'sin / por'], correct: 2 },
          { q: '¿Dónde está la biblioteca? - ___ al lado del parque.', options: ['Hay', 'Es', 'Está', 'Tiene'], correct: 2 }
        ]
      },
      {
        id: 'writing',
        title: 'Redacción de Maestría',
        type: 'writing',
        points: 30,
        prompt: 'Un amigo acaba de mudarse a España y te pregunta cómo es tu rutina de fin de semana. Descríbela con vocabulario variado, indicando adónde vas, a qué horas, e incluyendo tu opinión.',
        minWords: 30
      }
    ]
  },
  a2_exam: {
    id: 'a2_exam',
    level: 'A2 - Plataforma',
    title: 'Examen Final A2 (DELE Style)',
    description: 'Prueba tu nivel A2 con este examen final. Necesitas un 60% para aprobar.',
    passScore: 60,
    sections: [
      {
        id: 'grammar', title: 'Uso de la Lengua A2', type: 'grammar', points: 50,
        questions: [{ q: 'Ayer ___ (ir/yo) al cine con mis amigos.', options: ['voy', 'fui', 'fueron', 'iba'], correct: 1 }, { q: 'Mientras yo ___, el teléfono sonó.', options: ['leí', 'leía', 'leo', 'leer'], correct: 1 }]
      },
      {
        id: 'writing', title: 'Expresión Escrita A2', type: 'writing', points: 50,
        prompt: 'Escribe un correo a tu amigo contándole qué hiciste el fin de semana pasado y qué planes tienes para el próximo.', minWords: 40
      }
    ]
  },
  a2_hardo: {
    id: 'a2_hardo', level: 'A2 - Avanzado', title: 'Physical Hardo A2 Examen', description: 'A physical and practical exam for A2 survival skills. Minimum 70% to pass.', passScore: 70,
    sections: [
      {
        id: 'reading', title: 'Comprensión de Lectura (Hardo)', type: 'reading', points: 50,
        passages: [{
          text: 'Fui al médico porque me dolía mucho el estómago. El doctor me recomendó que no comiera grasas y que descansara. Además, me recetó unas pastillas para el dolor.',
          questions: [{ q: '¿Por qué fue al médico?', options: ['Para saludar', 'Le dolía el estómago', 'Para pedir trabajo'], correct: 1 }, { q: '¿Qué receta le dio?', options: ['Solamente agua', 'Pastillas para el dolor', 'Cirugía'], correct: 1 }]
        }]
      },
      { id: 'grammar', title: 'Gramática Rápida A2', type: 'grammar', points: 50, questions: [{ q: 'Dile a tu hermano que ___ (venir) rápido.', options: ['venga', 'viene', 'vino', 'vendrá'], correct: 0 }, { q: 'Me alegro de que ___ (estar) bien.', options: ['estés', 'estás', 'estuviste', 'estuvieras'], correct: 0 }] }
    ]
  },
  a2_axis: {
    id: 'a2_axis', level: 'A2 - Axis', title: 'Exam Axis Basic Hard A2', description: 'An axis-tier test focusing on complex A2 structures. Push your A2 limits.', passScore: 75,
    sections: [
      { id: 'grammar', title: 'Estructuras Axis A2', type: 'grammar', points: 100, questions: [{ q: 'Si mañana ___, no iremos a la playa.', options: ['lloverá', 'llueve', 'llovía', 'llueva'], correct: 1 }, { q: 'Te llamaré cuando ___ (llegar) a casa.', options: ['llegaré', 'llegue', 'llegó', 'llego'], correct: 1 }, { q: 'Es importante que ___ (estudiar) cada día.', options: ['estudias', 'estudiar', 'estudies', 'estudiaron'], correct: 2 }] }
    ]
  },
  a2_smart_final: {
    id: 'a2_smart_final', level: 'A2 - Maestro', title: 'Smart A2 Final (The Hardest)', description: 'The ultimate smart scenario questions for A2 mastery.', passScore: 85,
    sections: [
      { id: 'writing', title: 'Redacción Inteligente A2', type: 'writing', points: 100, prompt: 'Tu vuelo ha sido cancelado debido al mal tiempo y tienes que quedarte en una ciudad desconocida. Escribe cómo resolverías el problema de buscar hotel y avisar a tu familia.', minWords: 60 }
    ]
  },
  b1_exam: {
    id: 'b1_exam', level: 'B1 - Umbral', title: 'Examen Final B1 (DELE Style)', description: 'Consolida tu nivel intermedio B1. Necesitas 60% para aprobar.', passScore: 60,
    sections: [
      { id: 'grammar', title: 'Gramática B1', type: 'grammar', points: 100, questions: [{ q: 'Me molestó que me ___ (hablar) así.', options: ['habló', 'hablara', 'hable', 'hablar'], correct: 1 }, { q: 'No creo que ella ___ (tener) razón.', options: ['tiene', 'tenía', 'tenga', 'tendrá'], correct: 2 }] }
    ]
  },
  b1_hardo: {
    id: 'b1_hardo', level: 'B1 - Avanzado', title: 'Physical Hardo B1 Examen', description: 'Real-world situations at B1 level to test actual speaking and writing readiness.', passScore: 70,
    sections: [
      { id: 'reading', title: 'Lectura Práctica', type: 'reading', points: 50, passages: [{ text: 'Existen múltiples beneficios al implementar el teletrabajo. Sin embargo, no a todo el mundo le gusta, ya que muchos echan de menos la interacción social.', questions: [{ q: '¿Qué desventaja se menciona sobre el teletrabajo?', options: ['Falta de internet', 'Falta de interacción social', 'Bajo salario'], correct: 1 }] }] },
      { id: 'writing', title: 'Redacción Rápida B1', type: 'writing', points: 50, prompt: 'Redacta un breve ensayo sobre las ventajas y desventajas de vivir en el extranjero.', minWords: 80 }
    ]
  },
  b1_axis: {
    id: 'b1_axis', level: 'B1 - Axis', title: 'Exam Axis Basic Hard B1', description: 'Challenge yourself with edge-case B1 grammar and subjunctive mood contexts.', passScore: 75,
    sections: [
      { id: 'grammar', title: 'El Subjuntivo B1', type: 'grammar', points: 100, questions: [{ q: 'Busco un piso que ___ (ser) luminoso.', options: ['es', 'sea', 'fuera', 'sería'], correct: 1 }, { q: 'Aunque ___ (hacer) frío mañana, saldré a correr.', options: ['hace', 'haga', 'hacía', 'hará'], correct: 1 }] }
    ]
  },
  b1_smart_final: {
    id: 'b1_smart_final', level: 'B1 - Maestro', title: 'Smart B1 Final (The Hardest)', description: 'Mastering the subjunctive and complex contexts. B1 ultimate test.', passScore: 85,
    sections: [
      { id: 'writing', title: 'Debate B1', type: 'writing', points: 100, prompt: 'Describe un problema social en tu país y propón al menos tres soluciones (usa el subjuntivo para dar consejos).', minWords: 100 }
    ]
  },
  b2_exam: {
    id: 'b2_exam', level: 'B2 - Avanzado', title: 'Examen Final B2 (DELE Style)', description: 'Fluency in Spanish B2 level. 60% required.', passScore: 60,
    sections: [
      { id: 'grammar', title: 'Gramática B2', type: 'grammar', points: 100, questions: [{ q: 'Si ___ (saber) que venías, habría preparado la cena.', options: ['sabía', 'supiera', 'hubiera sabido', 'habría sabido'], correct: 2 }, { q: 'Por mucho que te ___, no te van a hacer un descuento.', options: ['quejas', 'quejes', 'quejarás', 'quejaste'], correct: 1 }] }
    ]
  },
  b2_hardo: {
    id: 'b2_hardo', level: 'B2 - Avanzado', title: 'Physical Hardo B2 Examen', description: 'Advanced real-world conversational contexts.', passScore: 70,
    sections: [
      { id: 'writing', title: 'Reporte Profesional', type: 'writing', points: 100, prompt: 'Escribe un correo formal quejándote al director de un hotel sobre una serie de incidencias graves. Exige un reembolso.', minWords: 120 }
    ]
  },
  b2_axis: {
    id: 'b2_axis', level: 'B2 - Axis', title: 'Exam Axis Basic Hard B2', description: 'A test designed to trick you with B2 edge-cases.', passScore: 75,
    sections: [
      { id: 'grammar', title: 'Perífrasis y Tiempos B2', type: 'grammar', points: 100, questions: [{ q: 'Lleva tres años ___ (estudiar) alemán.', options: ['haber estudiado', 'estudiar', 'estudiado', 'estudiando'], correct: 3 }, { q: 'De habérmelo dicho antes, yo no ___ (hacer) ese comentario.', options: ['hubiera hecho', 'habría hecho', 'hacía', 'hice'], correct: 1 }] }
    ]
  },
  b2_smart_final: {
    id: 'b2_smart_final', level: 'B2 - Maestro', title: 'Smart B2 Final (The Hardest)', description: 'Native-like proficiency check. Ultimate B2 exam.', passScore: 85,
    sections: [
      { id: 'reading', title: 'Análisis Literario B2', type: 'reading', points: 50, passages: [{ text: 'El inexorable paso del tiempo dejaba su huella en los rostros curtidos de los pescadores, quienes, de manera estoica, se enfrentaban al embravecido mar cada madrugada.', questions: [{ q: '¿Qué actitud muestran los pescadores ante el mar?', options: ['Miedo e histeria', 'Indiferencia total', 'Resignación y estoicismo', 'Alegría desbordante'], correct: 2 }] }] },
      { id: 'writing', title: 'Artículo de Opinión', type: 'writing', points: 50, prompt: 'Escribe un artículo de opinión sobre el impacto de la inteligencia artificial en el arte, usando conectores discursivos complejos.', minWords: 150 }
    ]
  }
};
