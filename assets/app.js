// ====== TEXTOS / TABLAS ======
const passages = {
  eclipse: {
    title: "EL ECLIPSE",
    meta: "Texto base para preguntas 1 a 6",
    body: `
<b>EL ECLIPSE</b>

Cuando Fray Bartolomé Arrazola se sintió perdido aceptó que ya nada podría salvarlo. La selva poderosa de Guatemala lo había atrapado. Ante su ignorancia se sentó con tranquilidad a esperar a la muerte. Quiso morir allí, sin ninguna esperanza, aislado, con el pensamiento fijo en su España, ahora distante.

Al despertar se encontró rodeado por un grupo de indígenas de rostro inconmovible que se disponían a sacrificarlo ante un altar que a Bartolomé le pareció como el lecho en que descansaría, al fin, de sus temores, de su destino, de sí mismo.

Tres años en el país le habían aportado un mediano dominio de las lenguas nativas. Intentó algo. Dijo algunas palabras que fueron comprendidas.

Entonces floreció en él una idea que tuvo por digna de su talento y de su cultura universal y de su amplio conocimiento de Aristóteles. Recordó que para ese día se esperaba un eclipse total de sol. Y dispuso valerse de ese conocimiento cultural de occidente para engañar a sus opresores y salvar la vida.

— Si me matáis — les dijo — puedo hacer que el sol se oscurezca en su altura.

Los indígenas lo miraron fijamente y Bartolomé sorprendió la incredulidad en sus ojos. Vio que se produjo un pequeño consejo de autoridades, y esperó confiado, no sin cierto desdén.

Dos horas después el corazón de Fray Bartolomé Arrazola chorreaba su sangre sobre la piedra de los sacrificios, mientras uno de los indígenas recitaba, sin ninguna prisa, una por una, las infinitas fechas en que se producirían eclipses solares y lunares, que los astrónomos de la cultura Maya habían previsto y registrado, sin la valiosa ayuda de Aristóteles.

<i>[Adaptado de "El eclipse" de Augusto Monterroso]</i>

<b>A partir del texto, conteste las siguientes preguntas:</b>
`.trim(),
    extrasHTML: ""
  },

  tesla: {
    title: "Tesla Model 3: ¿Por qué todos quieren uno?",
    meta: "Texto base para preguntas 7 a 11",
    body: `
Creada en el 2003, la marca de vehículos eléctricos de alta gama revoluciona el sector automotriz eléctrico con un nuevo modelo a un precio casi imbatible. El <i>Tesla Model 3</i> no tiene rival en su categoría, con un precio alrededor de <b>30 000</b> euros. A continuación, algunas claves para entender la fiebre del Tesla:

<b>Precio competitivo.-</b> Es la clave del éxito del nuevo Tesla Model 3. La relación calidad- precio se ha conseguido gracias a los acuerdos con la empresa de baterías que permite bajar el coste.
<b><i>Autonomía.-</i></b> Los responsables del proyecto se han fijado como prioridad superar los 320 kilómetros de autonomía con este auto que supera al menos en 100 km a sus rivales.
<b>Innovación.-</b> El proyecto ha contado con la ayuda de Gigafactory, el fabricante especializado en baterías que también nutre a los eléctricos de la alianza <i>Nissan-Renault</i> y de <i>Daimler</i>.
<b>Ingeniería.-</b> El responsable del proyecto es Chris Porritt, que fuera ingeniero de <i>Aston Martin</i>, con las garantías que ello supone.
<b>Enfoque premium.-</b> El posicionamiento desde el principio en un nicho de mercado de máxima calidad e innovación ha llevado a este producto a ser deseado por los clientes más exigentes.
<b>Prestigio.-</b> Cuenta con un bagaje de calidad e innovación desde su creación en 2003, avalado por la genialidad de su creador Elon Musk.

Se adjunta dos tablas con información de los autos de la Familia Tesla y algunos rivales:
`.trim(),
    extrasHTML: `
<table class="table" aria-label="Tabla Familia Tesla">
  <thead>
    <tr>
      <th>Familia Tesla</th>
      <th>Model 3</th>
      <th>Model X (SUV)</th>
      <th>Model S</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Precios (promedio)</td><td>30 000</td><td>Desde 80 000</td><td>60 000 a 90 000</td></tr>
    <tr><td>Autonomía (en Km)</td><td>346 km</td><td>470 km</td><td>400 km</td></tr>
    <tr><td>Aceleración (de 0 a 100 Km/h)</td><td>6 seg</td><td>4 seg</td><td>4,4 seg</td></tr>
    <tr><td>Velocidad</td><td>210</td><td>250</td><td>210</td></tr>
  </tbody>
</table>

<table class="table" aria-label="Tabla Rivales">
  <thead>
    <tr>
      <th>Rivales</th>
      <th>Nissan Leaf</th>
      <th>BMW i3</th>
      <th>Chevrolet Bolt</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Precios (promedio)</td><td>37 500</td><td>40 000</td><td>28 000</td></tr>
    <tr><td>Autonomía (en Km)</td><td>200 km</td><td>130 km</td><td>250 km</td></tr>
    <tr><td>Aceleración (de 0 a 100 Km/h)</td><td>11,2 seg</td><td>7,2 seg</td><td>9 seg</td></tr>
    <tr><td>Velocidad</td><td>130</td><td>150</td><td>150</td></tr>
  </tbody>
</table>

<div class="footerNote">
  <i>[Adaptado de: Sío Dopeso, M.; 14 de abril de 2016: Tesla Model 3: ¿Por qué todos quieren uno?]</i>
</div>

<div class="passage" style="margin-top:12px">
<b>Glosario:</b><br>
<b>Aston Martin:</b> prestigiosa marca inglesa de automóviles deportivos de lujo.
<b>Autonomía:</b> distancia que puede recorrer un automóvil antes de detenerse para su necesaria recarga de la batería.
<b>Daimler:</b> importante empresa multinacional alemana, propietaria de la marca Mercedes-Benz.
<b>Elon Musk:</b> físico, inventor y magnate sudafricano. Es director general de SpaceX, de Tesla Motors y presidente de SolarCity.
<b>Nissan-Renault:</b> mítica empresa japonesa fabricante de automóviles.
</div>
`
  },

  valores: {
    title: "La escuela y los valores",
    meta: "Texto base para preguntas 12 a 14",
    body: `
Una preocupación recurrente de la comunidad educativa y parte de la ciudadanía es la necesidad de desarrollar valores en los estudiantes. En la actual coyuntura, es cada vez más común escuchar expresiones como <i>se han perdido los valores</i> o <i>ya a nadie le interesan los valores</i>; por otro lado, se reclama a la escuela vigilancia y atención a hechos que son preocupantes en el orden social, como la violencia juvenil, la depresión en los jóvenes (con sus secuelas de intentos de suicidio), embarazos no deseados, casos de drogadicción, etc.
Desde la escuela se deben formular e implementar planes de trabajo para, ciertamente, evidenciar cambios; pero, estos necesitan fijar su atención en la transformación de las intencionalidades educativas, en las que el centro de la atención recaiga en la adquisición de valores de la persona no como individuo sino como ser social: en sus capacidades, en sus actitudes y en sus emociones. Para ello, lo esencial es promover la participación activa y comprometida del adolescente en actividades curriculares que los motiven y cuestionen, para que desde la duda observen, identifiquen, aprendan, experimenten y las repliquen en el día a día. Sin embargo, la sola acción de la escuela no resulta suficiente; es necesario, también, un liderazgo social y político. Es decir, que toda la sociedad se involucre en una cruzada grande de vivencias de valores, para que las contradicciones entre la intencionalidad del discurso educativo y la vida real no sean tan notoriamente opuestos.
`.trim(),
    extrasHTML: `
<div class="passage" style="margin-top:10px">
<b>A partir del texto, conteste las siguientes preguntas:</b>
</div>
`
  },

 






  cyber: {
    title: "CYBER DESCUENTOS",
    meta: "Texto base para preguntas 15 a 17",
    body: `
Los comerciantes de una galería acordaron participar de la semana de Cyber Descuentos para atraer a más clientes a sus negocios y hacer más conocidos sus emprendimientos.
El tarifario de descuentos acordado se muestra en la tabla adjunta:
`.trim(),
    extrasHTML: `
<table class="table" aria-label="Tabla de Cyber Descuentos">
  <thead>
    <tr>
      <th>Artículo</th>
      <th>Precio de lista (*)</th>
      <th>Descuento</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Camisa</td><td>90</td><td>20 %</td></tr>
    <tr><td>Pantalón</td><td>150</td><td>30 %</td></tr>
    <tr><td>Chompa</td><td>120</td><td>20 %</td></tr>
    <tr><td>Par de zapatos</td><td>230</td><td>12 %</td></tr>
    <tr><td>Casaca</td><td>160</td><td>40 %</td></tr>
    <tr><td>Par de medias</td><td>50</td><td>15 %</td></tr>
    <tr><td>Mochila</td><td>200</td><td>10 %</td></tr>
  </tbody>
</table>

<div class="passage" style="margin-top:10px">
<i>(*) Precio de lista:</i> es el precio de venta del artículo sin descuento.
</div>

<div class="passage" style="margin-top:10px">
<b>A partir del texto, conteste las siguientes preguntas:</b>
</div>
`
  },

  cartesiano: {
    title: "SISTEMA DE COORDENADAS CARTESIANAS",
    meta: "Texto base para preguntas 36 y 37",
    body: `
En el plano cartesiano adjunto, el eje X es el eje horizontal y el eje Y es el eje vertical.
Estos dos ejes se cortan en un punto al que se le denomina origen de coordenadas: (0,0)
`.trim(),
    extrasHTML: `
<div style="text-align:center; margin:12px 0">
  <img src="assets/q36_37_plano_cartesiano.png"
       class="q-img md"
       alt="Plano cartesiano">
</div>

<div class="passage">
<b>A partir del texto, conteste las siguientes preguntas:</b>
</div>
`
  }
};

// ====== PREGUNTAS ======
const questions = [
  { id:1, group:"eclipse", text:"El país de origen de Fray Bartolomé Arrazola, es:", opts:["México.","Guatemala.","España.","Grecia."] },
  { id:2, group:"eclipse", text:"Uno de los siguientes enunciados, NO es verdadero, según el texto:", opts:[
    "Los indígenas conocían todas las fechas de los eclipses solares y lunares.",
    "Fray Bartolomé era versado en filosofía y conocimiento occidental.",
    "Fray Bartolomé confiaba salvarse gracias a su talento, cultura y conocimiento.",
    "El jefe de los Mayas decidió la muerte de Fray Bartolomé, pese al eclipse."
  ]},
  { id:3, group:"eclipse", text:"¿Qué problema relacionado con la perspectiva cultural se plantea en el texto?", opts:[
    "La sobreestimación del talento y sapiencia personales.",
    "La subestimación del conocimiento de los indígenas.",
    "La creencia en la igualdad de las razas en el mundo.",
    "El dominio de la astronomía y fenómenos estelares."
  ]},
  { id:4, group:"eclipse", text:"El autor hace una crítica a:", opts:[
    "La deshumanización de los hombres de la cultura Maya.",
    "La deficiente labor redentora de Fray Bartolomé Arrazola.",
    "La sobrestimación de su talento por Bartolomé Arrazola.",
    "La creencia o idea de superioridad de la cultura occidental."
  ]},
  { id:5, group:"eclipse", text:"Del texto se puede inferir:", opts:[
    "La cultura Maya se oponía a la corona española.",
    "La cultura occidental es más importante que la Maya.",
    "Existe una lucha entre la cultura occidental y la americana.",
    "Toda cultura tiene sus propios métodos y conocimientos."
  ]},
  { id:6, group:"eclipse", text:"De lo narrado por el autor, se desprende que:", opts:[
    "La sabiduría de los españoles era superior a la de los indígenas.",
    "Los indígenas se resignaron ante el saber superior de los frailes.",
    "Los frailes fueron muy humildes ante la sabiduría de los indígenas.",
    "La dominación española no reconoció la sabiduría indígena."
  ]},

  { id:7, group:"tesla", text:"¿Cuál es uno de los rivales de la familia Tesla?", opts:["El BMW i3.","El Model S.","El Audi XXI.","El Toyota Prius."] },
  { id:8, group:"tesla", text:"Se deduce del texto que el Tesla Model 3 es un vehículo:", opts:["Clásico.","Atractivo.","Ecológico.","Reciclado."] },
  { id:9, group:"tesla", text:"¿Cuál es el propósito comunicativo del texto?", opts:[
    "Detallar las bondades del Tesla Model 3.",
    "Incentivar la compra de automóviles Tesla.",
    "Comparar las características de los modelos Tesla.",
    "Destacar la importancia de las baterías eléctricas."
  ]},
  { id:10, group:"tesla", text:"Si se comparan el Tesla Model 3 y el Nissan Leaf, ¿a qué conclusión se llega?", opts:[
    "Que el Nissan Leaf es más costoso y su autonomía es superior.",
    "Que el Tesla Model 3 es menos costoso y goza de mayor autonomía.",
    "Que ambos modelos son atractivos por su costo y autonomía.",
    "Que ambos son los modelos más baratos presentados."
  ]},
  { id:11, group:"tesla", text:"¿Cuál de las afirmaciones expresa el beneficio que aporta el texto al lector, si tuviera la posibilidad de comprar un auto?", opts:[
    "Averiguar las cualidades del modelo y la marca en base a criterios previamente establecidos.",
    "Comparar, únicamente, los precios de diversos modelos y marcas de automóviles eléctricos.",
    "Identificar si el auto del que te “enamoras a primera vista”, está de moda en el mercado.",
    "Comparar la(s) ventaja(s) de un auto eléctrico respecto de otro auto que consume gasolina."
  ]},

  { id:12, group:"valores", text:"De la lectura, se desprende que parte de la ciudadanía tiene preocupación recurrente por:", opts:[
    "Transformar el objetivo educativo.",
    "Desarrollar o formar a la persona.",
    "Promover el compromiso y la acción.",
    "Inculcar la adquisición de valores."
  ]},
  { id:13, group:"valores", text:"El sector o ente rector llamado a generar cambios requeridos para la adquisición y desarrollo de valores, según el reclamo de la ciudadanía, es:", opts:[
    "El Poder Ejecutivo y el Congreso.",
    "El Ministerio de Educación.",
    "El Ministerio Público.",
    "El Poder Judicial."
  ]},
  { id:14, group:"valores", text:"Para promover cambios en las intencionalidades educativas, se debe priorizar:", opts:[
    "A los hechos sociales, políticos y educativos.",
    "A los padres y madres, profesores y estudiantes.",
    "A la persona y sus valores, como ser social.",
    "A los tutores educativos y las autoridades."
  ]},

  { id:15, group:"cyber", text:"De acuerdo al tarifario, Henry compró dos pantalones, ¿cuánto pagó en esta compra?", opts:["90","215","120","210"] },
  { id:16, group:"cyber", text:"De acuerdo al tarifario, Elard compró dos pares de zapatos, ¿cuánto es el descuento aplicado en esta compra?", opts:["45","54","55,2","52,5"] },
  { id:17, group:"cyber", text:"Luz viajará a la región andina en esta temporada de frío. Ella posee un billete de 100 soles y tres billetes de 20 soles para cubrir sus necesidades de abrigo y solo considera comprar o una chompa o una casaca. Si eligió la de mayor descuento, ¿cuánto ahorró?", opts:["40","44","54","64"] },

  { id:18, group:"none", text:"Un pirata tiene dos cofres. El cofre de la izquierda contiene 10 monedas y el otro está vacío. Cada día, el pirata pondrá 1 moneda en el cofre de la izquierda y 2 monedas, en el otro. ¿En cuántos días los dos cofres tendrán el mismo número de monedas?", image:"assets/p18.png", opts:["5 días.","8 días.","10 días.","12 días."] },
  { id:19, group:"none", text:"Cada una de las tres balanzas con dos platillos se encuentra en perfectas condiciones y en equilibrio. Para que la cuarta pesada de la balanza se encuentre en equilibrio, ¿un cuadrado a cuántos círculos equivale?", image:"assets/p19.png", opts:[
    "Un cuadrado equivale a tres círculos.",
    "Un cuadrado equivale a cuatro círculos.",
    "Un cuadrado equivale a cinco círculos.",
    "Un cuadrado equivale a seis círculos."
  ]},
  { id:20, group:"none", text:"Dada la secuencia de círculos dónde el primer término contiene un círculo; el segundo término contiene cuatro círculos; el tercer término contiene nueve círculos y el cuarto término contiene dieciséis círculos.", image:"assets/p20.png", opts:["t(8)=16","t(8)=128","t(8)=64","t(8)=256"] },
  { id:21, group:"none", text:"Asumir la siguiente notación como equivalente: t(1) = T₁ = 1. De lo declarado, se entiende que el primer término contiene un círculo; el segundo término contiene tres círculos; el tercer término contiene seis círculos y así sucesivamente como se identifica en el gráfico adjunto: Obtenga el número de círculos del décimo término:", image:"assets/p21.png", opts:["T10=45","T10=55","T10=63","T10=66"] },
  { id:22, group:"none", text:"Considere el sólido geométrico adjunto (vista desde arriba). ¿Cuál figura representa la vista desde arriba del sólido geométrico?", image:"assets/p22.png", opts:["Figura A.","Figura B.","Figura C.","Figura D."] },
  { id:23, group:"none", text:"Hugoni tiene como pasatiempo lanzar dardos. En la figura adjunta, se muestran los tres lanzamientos que realizó. En el primer lanzamiento (izquierda) de tres dardos obtuvo nueve puntos, en el segundo lanzamiento (centro) obtuvo once puntos. ¿Qué puntaje obtuvo al lanzar la tercera vez (derecha) los tres dardos?", image:"assets/p23.png", opts:["12 puntos.","14 puntos.","15 puntos.","18 puntos."] },

  { id:24, group:"none", text:"Si 3x − 2 = 7, entonces 12x es:", opts:["12","24","36","26"] },
  { id:25, group:"none", isMath:true, text:"Si \\( N = \\dfrac{15}{10 - \\dfrac{5}{2}} \\), obtener el valor de \\(N\\):", opts:["3/2","1/2","2/3","6"] },
  { id:26, group:"none", isMath:true, text:"Si \\( \\dfrac{x+y}{2} = 45 \\) y \\( \\dfrac{z}{5} = 10 \\). Calcular: \\( \\dfrac{x+y+z}{7} \\)", opts:["15","20","14","10"] },
  { id:27, group:"none", text:"Luz compra 60 lapiceros azules, la decena vale 15 soles ¿cuánto pagó en total?", opts:["90","65","80","75"] },
  { id:28, group:"none", isMath:true, text:"Si el área de un cuadrado es \\( 81\\,u^2 \\). ¿Cuál es la longitud \\(L\\) del lado del cuadrado?", opts:[
    "\\( L = 9 \\)",
    "\\( L = 6\\sqrt{2} \\)",
    "\\( L = 9\\sqrt{2} \\)",
    "\\( L = 8\\sqrt{2} \\)"
  ]},
  { id:29, group:"none", isMath:true, text:"Si \\( M = 9{,}2 \\) y \\( N = \\sqrt{81} \\), se puede afirmar que:", opts:[
    "\\( M > N \\)",
    "\\( M < N \\)",
    "\\( M = N \\)",
    "\\( \\dfrac{M}{N} < 1 \\)"
  ]},
  { id:30, group:"none", text:"Un albañil pensó hacer un muro en 15 días pero tardó 5 días más por trabajar dos horas menos en cada día ¿cuántas horas trabajó diariamente?", opts:["8 horas.","6 horas.","5 horas.","10 horas."] },
  { id:31, group:"none", isMath:true, text:"Si \\( \\dfrac{2^{16}}{16^{2}} = 2^{2x} \\), el valor de \\(x\\) es:", opts:["2","3","4","8"] },
  { id:32, group:"none", text:"Hallar el volumen del paralelepípedo (12 × 6 × 4):", image:"assets/p32.png", opts:["V = 76","V = 54","V = 288","V = 268"] },

  { id:33, group:"none", text:"Walter es un estudiante universitario que, para pagar sus estudios, trabaja en una cafetería donde recibe un jornal diario de 70 soles, aunque hay días en que, recibe, en promedio 12 soles de propina. El mes pasado, Walter trabajó 23 días, de los cuales 15 fueron sin propina. ¿Cuál es la expresión que modela lo recibido por Walter el mes pasado?", opts:[
    "soles = 15(70) + 21(12)",
    "soles = 15(70) + 21(6)",
    "soles = 15(70) + 8(82)",
    "soles = 23(70) − 12(12)"
  ]},
  {
  id:34,
  group:"none",
  html: `
    <p>
      Según un modelo lineal, la talla de calzado (<b>y</b>) depende linealmente de la longitud del pie (<b>x</b>).
      Se tienen los datos de dos personas. Obtener la regla de correspondencia de la función que modela esta relación.
    </p>

    <table class="table" style="margin-top:12px">
      <thead>
        <tr>
          <th>Persona</th>
          <th>Longitud del pie (cm)</th>
          <th>Talla</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Micaela</td>
          <td>17</td>
          <td>32</td>
        </tr>
        <tr>
          <td>Norma</td>
          <td>21</td>
          <td>36</td>
        </tr>
      </tbody>
    </table>
  `,
  text: "Obtener la regla de correspondencia de la función:",
  opts:["y = 2x + 8","y = x + 15","y = x + 4","y = x − 15"]
},
  { id:35, group:"none", text:"Dado el bosquejo de la gráfica de la recta, hallar su pendiente:", image:"assets/p35.png", opts:["3/2","-3/2","2/3","-2/3"] },

  { id:36, group:"cartesiano", isMath:true,
    text:"Identifique, en el plano cartesiano, los pares ordenados \\((-2,2)\\) y \\((3,-1)\\), luego halle la pendiente de la recta que pasa por dichos puntos.",
    opts:["\\(-\\dfrac{3}{5}\\)","\\(-\\dfrac{3}{2}\\)","\\(-\\dfrac{5}{3}\\)","\\(-3\\)"]
  },
  { id:37, group:"cartesiano", isMath:true,
    text:"Halle la ecuación de la recta que pasa por los puntos \\((-2,2)\\) y \\((3,-1)\\).",
    opts:[
      "\\(y + 1 = -\\dfrac{3}{5}x\\)",
      "\\(y + 1 = -\\dfrac{3}{5}(x - 3)\\)",
      "\\(y + 1 = -\\dfrac{3}{5}(x + 3)\\)",
      "\\(\\text{No se puede precisar}\\)"
    ]
  },

  { id:38, group:"none", text:"Si x² + 4x − 9 = (x + a)² − b − 1, obtener el valor de a + b:", opts:["2","12","14","16"] },
  { id:39, group:"none", isMath:true,
    text:"Se tiene tres cajas \\(C_1\\), \\(C_2\\) y \\(C_3\\)... ¿de cuál caja es más probable sacar una ficha verde?",
    opts:[
      "De la caja con \\(600\\) fichas.",
      "De la caja con \\(100\\) fichas.",
      "De la caja con \\(50\\) fichas.",
      "De cualquiera de las cajas."
    ]
  },
  { id:40, group:"none", isMath:true,
    text:"Dos secciones... Si el total es \\(60\\), ¿cuántos estudiantes son talla XL?",
    image:"assets/p40.png",
    opts:["24","18","12","6"]
  }
];

// ====== Estado ======
const PHONE_WA = "+51933816319"; // 👈 número dedicado (con +51, sin +)

const answers = {};
const answerKey = {
  1:"C", 2:"D", 3:"B", 4:"D", 5:"D", 6:"D",
  7:"D", 8:"C", 9:"C", 10:"D", 11:"D",
  12:"D", 13:"B", 14:"C",
  15:"B", 16:"C", 17:"D",
  18:"C", 19:"C", 20:"C", 21:"B", 22:"A", 23:"C",
  24:"C", 25:"D", 26:"A", 27:"B", 28:"C", 29:"A", 30:"C", 31:"A", 32:"C",
  33:"D", 34:"A", 35:"B", 36:"A", 37:"C", 38:"A", 39:"D", 40:"C"
};

let idx = 0;
const total = questions.length;

const els = {
  statusAnswered: document.getElementById("statusAnswered"),
  statusTotal: document.getElementById("statusTotal"),
  progressBar: document.getElementById("progressBar"),
  passageCard: document.getElementById("passageCard"),
  passageTitle: document.getElementById("passageTitle"),
  passageMeta: document.getElementById("passageMeta"),
  passageBody: document.getElementById("passageBody"),
  passageExtras: document.getElementById("passageExtras"),
  qIndex: document.getElementById("qIndex"),
  qShort: document.getElementById("qShort"),
  qText: document.getElementById("qText"),
  qImage: document.getElementById("qImage"),
  qOptions: document.getElementById("qOptions"),
  btnPrev: document.getElementById("btnPrev"),
  btnNext: document.getElementById("btnNext"),
  btnCopy: document.getElementById("btnCopy"),
  btnDownload: document.getElementById("btnDownload"),
  navHint: document.getElementById("navHint"),
  navGrid: document.getElementById("navGrid"),
  toast: document.getElementById("toast"),
  imgModal: document.getElementById("imgModal"),
  imgModalContent: document.getElementById("imgModalContent"),
  apellidos: document.getElementById("apellidos"),
  nombres: document.getElementById("nombres"),
  dni: document.getElementById("dni"),
  btnGrade: document.getElementById("btnGrade"),
  scoreBox: document.getElementById("scoreBox"),
    
    



};

els.statusTotal.textContent = total;

// ====== Helpers ======
function currentQuestion(){ return questions[idx]; }

function showToast(msg){
  els.toast.textContent = msg;
  els.toast.style.display = "block";
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(()=>els.toast.style.display="none", 1600);
}

function enviarWhatsApp(){
  const data = getPayload();
  const PHONE_WA = "+51933816319"; // 👈 tu número intermedio (sin +)

  // Generar listado de respuestas: 1:A 2:C ...
  const lines = questions.map(q => {
    const r = answers[q.id] || "-";
    return `${q.id}:${r}`;
  });

  // WhatsApp tiene límite de texto, así que lo partimos en bloques
  const respuestasTxt = lines.join("  ");

  const msg =
`PRUEBA DE HABILIDADES COGNITIVAS 2024

Postulante: ${data.postulante.apellidos}, ${data.postulante.nombres}
DNI: ${data.postulante.dni}
Respondidas: ${data.respondidas}/${data.total}

Respuestas:
${respuestasTxt}
`;

  const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}





function openImage(src){
  els.imgModalContent.src = src;
  els.imgModal.style.display = "flex";
}

function closeImgModal(){
  els.imgModal.style.display = "none";
}

// Cierra modal con click afuera o tecla ESC
els.imgModal.addEventListener("click", closeImgModal);
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape") closeImgModal();
});

function setPassage(group){
  const p = passages[group];

  if(!p || group==="none"){
    els.passageCard.classList.add("hidden");
    return;
  }
  els.passageCard.classList.remove("hidden");
  els.passageTitle.textContent = p.title;
  els.passageMeta.textContent = p.meta;
  els.passageBody.innerHTML = p.body;
  els.passageExtras.innerHTML = p.extrasHTML || "";
}

function renderQuestion(){
  const q = currentQuestion();
  els.qIndex.textContent = q.id;
  els.qShort.textContent = `Pregunta ${q.id}`;

// Texto
if(q.html){
  els.qText.innerHTML = q.html;
}else if(q.isMath){
  els.qText.innerHTML = q.text;
  if(window.MathJax) MathJax.typesetPromise([els.qText]);
}else{
  els.qText.textContent = q.text;
}


  // Imagen
  if(q.image){
    els.qImage.innerHTML = `
      <img src="${q.image}" class="q-img" alt="Gráfico pregunta ${q.id}">
    `;
    const img = els.qImage.querySelector("img");
    img.addEventListener("click", ()=>openImage(q.image));
    els.qImage.style.display = "block";
  }else{
    els.qImage.style.display = "none";
    els.qImage.innerHTML = "";
  }

  // Pasaje
  setPassage(q.group);

  // Opciones
  els.qOptions.innerHTML = "";
  const saved = answers[q.id] || null;

  if (!saved) {
  document.querySelectorAll(`input[name="q${q.id}"]`).forEach(r => r.checked = false);
}
  const letters = ["A","B","C","D"];

  q.opts.forEach((optText, i)=>{
    const letter = letters[i];
    const inputId = `q${q.id}_${letter}`;

    const wrapper = document.createElement("label");
    wrapper.className = "opt";
    wrapper.setAttribute("for", inputId);

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `q${q.id}`;
    radio.id = inputId;
    radio.value = letter;
    radio.checked = (answers[q.id] === letter);



    radio.addEventListener("change", ()=>{
      answers[q.id] = letter;
      updateProgress();
      renderNavGrid();
    });

    const b = document.createElement("b");
    b.textContent = letter + ".";

    const span = document.createElement("span");
    span.innerHTML = optText;

    wrapper.appendChild(radio);
    wrapper.appendChild(b);
    wrapper.appendChild(span);

    els.qOptions.appendChild(wrapper);

    if(q.isMath && window.MathJax){
      MathJax.typesetPromise([span]);
    }
  });

  els.btnPrev.disabled = idx === 0;
  els.btnNext.disabled = idx === total - 1;
  els.navHint.textContent = `Estás en la pregunta ${q.id} de ${total}.`;
}

function updateProgress(){
  const answered = Object.keys(answers).length;
  els.statusAnswered.textContent = answered;

  const pct = Math.round((answered / total) * 100);
  els.progressBar.style.width = pct + "%";
}

function getPayload(){
  return {
    postulante: {
      apellidos: els.apellidos.value.trim(),
      nombres: els.nombres.value.trim(),
      dni: els.dni.value.trim()
    },
    respuestas: Object.fromEntries(
      questions.map(q => [String(q.id), answers[q.id] || ""])
    ),
    respondidas: Object.keys(answers).length,
    total: total,
    generado_en: new Date().toISOString()
  };
}

async function copyToClipboard(text){
  try{
    await navigator.clipboard.writeText(text);
    showToast("Copiado ✅");
  }catch(e){
    showToast("No se pudo copiar (permiso del navegador).");
  }
}

let graded = false; // 👈 global

function renderNavGrid(){
  els.navGrid.innerHTML = "";

  questions.forEach((q, i)=>{
    const btn = document.createElement("div");
    btn.className = "nav-item";
    btn.textContent = q.id;

    const user = answers[q.id] || "";
    const key  = answerKey[q.id] || "";

    if(user) btn.classList.add("answered");
    if(i === idx) btn.classList.add("active");

    // 👇 si ya calificaste, marca correcto/incorrecto
    if(graded && user){
      if(user === key) btn.classList.add("correct");
      else btn.classList.add("wrong");
    }

    btn.addEventListener("click", ()=>{
      idx = i;
      renderQuestion();
      renderNavGrid();
    });

    els.navGrid.appendChild(btn);
  });
}


function downloadJSON(){
  const data = JSON.stringify(getPayload(), null, 2);
  const blob = new Blob([data], {type:"application/json"});
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  const dni = els.dni.value.trim() || "sin_dni";
  a.href = url;
  a.download = `respuestas_prueba_${dni}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  showToast("Descargado ✅");
}

function gradeQuiz(){

    graded = true;
    renderNavGrid();

  let correct = 0;
  let wrong = 0;
  let blank = 0;

  for(const q of questions){
    const user = answers[q.id] || "";
    const key = answerKey[q.id] || "";

    if(!user) blank++;
    else if(user === key) correct++;
    else wrong++;
  }

  const pct = Math.round((correct / questions.length) * 100);

  els.scoreBox.classList.remove("hidden");
  els.scoreBox.innerHTML = `
    <b>Resultado:</b> ${correct}/${questions.length} correctas (${pct}%)<br>
    ✅ Correctas: <b>${correct}</b> &nbsp; | &nbsp;
    ❌ Incorrectas: <b>${wrong}</b> &nbsp; | &nbsp;
    ⬜ En blanco: <b>${blank}</b>
  `;

  showToast("Calificado ✅");
}





// ====== Eventos UI ======
els.btnPrev.addEventListener("click", ()=>{
  if(idx > 0){ idx--; renderQuestion(); renderNavGrid(); }
});
els.btnNext.addEventListener("click", ()=>{
  if(idx < total - 1){ idx++; renderQuestion(); renderNavGrid(); }
});
els.btnCopy.addEventListener("click", ()=>{
  copyToClipboard(JSON.stringify(getPayload(), null, 2));
});
els.btnDownload.addEventListener("click", downloadJSON);

els.btnGrade.addEventListener("click", gradeQuiz);






// ====== Init ======
updateProgress();
renderQuestion();
renderNavGrid();
