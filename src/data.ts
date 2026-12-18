import facts from "./facts.json";
import list from "./list.json";
export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-");
export const offline = location.protocol === "file:";
export const base = offline ? "#/" : import.meta.env.BASE_URL;
export const asset = (path: string) =>
  offline
    ? (window as unknown as { dailyMedia: Record<string, string> }).dailyMedia[
        path
      ]
    : base + path;
const prices = [
  [34.95, 39.95, 44.95],
  [34.99, 49.99],
  [29.99, 36.99, 43.99, 49.99],
  [29.99, 36.99, 42.99],
  [32.99, 42.99],
  [34.99, 49.99],
  [29.99, 34.99, 39.99],
  [29.99, 44.95],
  [39.99, 59.99],
];
const options = [
  "2 plazas|3 plazas|4 plazas",
  "1 unidad|2 unidades",
  "1 unidad|2 unidades|3 + 1|4 + 2 y regalo",
  "1 rollo|2 rollos|3 + 1 rollos",
  "1 + 1 gratis|2 + 2 gratis",
  "1 unidad|2 unidades + MaxCharge Pro",
  "2 × 3 m|3 × 4 m|4 × 5 m",
  "1 unidad|2 unidades + kit ClearDrive",
  "Juego de carreras|Con avión Aerojet",
];
const story = [
  [
    "Otra cara para tu salón",
    "El tejido con relieve cambia el aspecto del sofá y cubre los asientos que más usas.",
    "Un ajuste flexible",
    "El perímetro elástico se adapta a la forma del mueble. Distribuye la tela desde el respaldo hacia los brazos.",
    "Elige tu tono",
    "El beige aporta luz, el gris claro combina con tonos fríos y el marrón café encaja con maderas oscuras.",
    "Cuenta las plazas y comprueba la forma del sofá.|Extiende la funda desde el respaldo.|Ajusta la banda inferior y alisa los pliegues.",
    "¿Puedo escoger el color?",
    "Sí, los tres colores están disponibles en las tres medidas.",
  ],
  [
    "A la vista",
    "El cuerpo de vidrio transparente deja ver cómo cambia la intensidad del té a medida que reposa.",
    "De la cocina a la mesa",
    "El borosilicato ofrece una superficie lisa que deja el protagonismo al color de cada infusión.",
    "Una para regalar",
    "Puedes elegir dos teteras en el mismo pedido para tener una en casa y otra en la oficina.",
    "Prepara la infusión siguiendo las indicaciones del té.|Déjala reposar el tiempo recomendado.|Sirve por el asa y espera a que se enfríe antes de limpiar.",
    "¿De qué está hecha?",
    "El cuerpo es de vidrio de borosilicato.",
  ],
  [
    "Grasa en la cocina",
    "El formato en espray permite dirigir el desengrasante hacia las zonas de uso frecuente.",
    "Primero, una prueba",
    "Comprueba la compatibilidad con el acabado de la superficie en una zona poco visible.",
    "Para tu rutina",
    "Elige una unidad para probarlo o un lote para tener recambios a mano.",
    "Lee la etiqueta y ventila la zona.|Aplica según las indicaciones del envase.|Retira los residuos como indica el fabricante.",
    "¿Sirve para cualquier superficie?",
    "Consulta la etiqueta antes de aplicarlo en acabados delicados.",
  ],
  [
    "Protección a medida",
    "El aluminio en rollo se recorta para cubrir solo la zona que necesitas proteger.",
    "Un acabado continuo",
    "La cara adhesiva permite colocar el protector sobre superficies lisas compatibles.",
    "Cada esquina cuenta",
    "Alisa desde el centro hacia los bordes para reducir las burbujas.",
    "Mide y limpia la superficie.|Recorta el rollo a la medida.|Retira el respaldo poco a poco mientras alisas.",
    "¿Hace falta pegamento?",
    "No, el protector ya incluye una cara adhesiva.",
  ],
  [
    "Dos extremos",
    "El formato doble reúne dos aplicadores para diferenciar los momentos de tu rutina.",
    "Un gesto preciso",
    "La bola metálica del aplicador permite distribuir el sérum con movimientos suaves.",
    "Fácil de llevar",
    "Un único envase ocupa poco espacio en el neceser y permite distinguir los extremos por color.",
    "Lee los ingredientes y las precauciones del envase.|Identifica el extremo según la etiqueta.|Tras el uso, cierra ambos extremos.",
    "¿Cómo distingo los aplicadores?",
    "El de día es blanco y el de noche es morado.",
  ],
  [
    "Energía de bolsillo",
    "Una batería portátil para recargar tu reloj compatible cuando estás lejos de un enchufe.",
    "Contacto magnético",
    "La base magnética ayuda a colocar el reloj sobre la zona de carga.",
    "Planifica el viaje",
    "Carga la batería antes de salir y guarda el accesorio en un bolsillo del equipaje de mano.",
    "Verifica la compatibilidad con tu reloj.|Carga la batería conforme al manual.|Coloca el reloj y comprueba el indicador de carga.",
    "¿Qué potencia indica la ficha?",
    "La potencia anunciada es de 5 W.",
  ],
  [
    "Una cubierta para el exterior",
    "El polietileno impermeable ayuda a resguardar los muebles de jardín cuando cambia el tiempo.",
    "Margen para cubrir",
    "Mide también los laterales del conjunto para que la lona alcance los extremos.",
    "Al terminar la temporada",
    "Deja que se seque por completo antes de doblarla para guardarla.",
    "Mide la zona que quieres cubrir.|Extiende la lona sobre los objetos.|Sujétala según las instrucciones y revisa el ajuste.",
    "¿Qué formatos hay?",
    "Puedes elegir entre 2 × 3, 3 × 4 y 4 × 5 metros.",
  ],
  [
    "En el parasol",
    "La visera auxiliar se coloca sobre el parasol del coche. Comprueba el espacio disponible antes de elegirla.",
    "El ángulo importa",
    "Con el coche estacionado, comprueba que la visera no obstaculiza la visión ni los mandos.",
    "Para dos vehículos",
    "La opción doble incluye dos unidades y un kit ClearDrive.",
    "Consulta la compatibilidad en el manual.|Instálala con el vehículo estacionado.|Revisa la visibilidad antes de iniciar la marcha.",
    "¿Dónde se coloca?",
    "Sobre el parasol del vehículo, siguiendo el manual.",
  ],
  [
    "La carrera empieza en casa",
    "El volante pone al jugador al mando de una carrera de sobremesa.",
    "Curva a curva",
    "Gira el volante para seguir el recorrido y prueba a superar tu marca anterior.",
    "Una partida por turnos",
    "Alterna con otro jugador para comparar recorridos o elige el conjunto que incluye un avión.",
    "Comprueba la edad indicada en el embalaje.|Coloca el juego sobre una mesa estable.|Sigue las instrucciones y empieza la carrera.",
    "¿Incluye el avión Aerojet?",
    "Solo la opción que lo indica incluye el avión.",
  ],
];
type OptionLabel = "Talla" | "Diseño" | "Medida" | "Tamaño" | "Elige tu opción";
const labels: Partial<Record<number, OptionLabel>> = {
  127465: "Tamaño",
  109140: "Medida",
};
export const products = list.map(([n, c, t, id], i) => ({
  ...facts[id as keyof typeof facts],
  i,
  optionLabel: labels[Number(id)] ?? ("Elige tu opción" as OptionLabel),
  name: String(n),
  cat: String(c),
  title: String(t),
  slug: slug(String(n)),
  path: "categoria/" + slug(String(c)),
  opts: options[i].split("|"),
  prices: prices[i],
  story: story[i],
  photo: (j = 0) => asset("img/" + i + "-" + j + ".webp"),
}));
export type Product = (typeof products)[number];
export const colors = ["Beige", "Gris claro", "Marrón café"];
export const euro = (n: number) =>
  n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
export const featured = [0, 1, 5, 8, 4, 2, 3, 6, 7].map((i) => products[i]);
