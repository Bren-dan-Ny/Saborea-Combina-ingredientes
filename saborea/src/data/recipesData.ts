// src/data/recipesData.ts

// Cada receta tiene máximo 4 ingredientes y 4 pasos.
// Sal, pimienta y agua se consideran básicos de despensa: no cuentan como ingrediente.
// `have: true` = ingrediente que el usuario ya tiene (usedIngredients)
// `have: false` = ingrediente que le falta (missedIngredients)

type Ingrediente = { name: string; original: string; have: boolean };

const tengo = (name: string, original: string): Ingrediente => ({
  name,
  original,
  have: true,
});
const falta = (name: string, original: string): Ingrediente => ({
  name,
  original,
  have: false,
});

const recetasBase = [
  {
    id: 1,
    title: "Pasta Cremosa de Champiñones",
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    readyInMinutes: 25,
    servings: 2,
    ingredientes: [
      tengo("Pasta", "200 g de pasta tipo penne"),
      tengo("Champiñones", "200 g de champiñones laminados"),
      tengo("Ajo", "2 dientes de ajo picados"),
      falta("Crema de leche", "150 ml de crema de leche"),
    ],
    pasos: [
      "Hierve la pasta en agua con sal durante 10 minutos y escúrrela.",
      "Saltea el ajo y los champiñones en una sartén con un chorrito de aceite durante 6 minutos.",
      "Agrega la crema de leche y cocina a fuego bajo 3 minutos más.",
      "Mezcla la pasta con la salsa, sazona con sal y pimienta y sirve caliente.",
    ],
  },
  {
    id: 2,
    title: "Ensalada Fresca de Tomate y Albahaca",
    image: "https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg",
    readyInMinutes: 15,
    servings: 2,
    ingredientes: [
      tengo("Tomate", "3 tomates maduros en rodajas"),
      tengo("Albahaca", "1 puñado de hojas de albahaca fresca"),
      tengo("Aceite de oliva", "2 cucharadas de aceite de oliva"),
    ],
    pasos: [
      "Lava los tomates y córtalos en rodajas gruesas.",
      "Acomódalos en un plato y reparte las hojas de albahaca por encima.",
      "Aliña con el aceite de oliva y sal al gusto.",
      "Deja reposar 5 minutos para que se mezclen los sabores y sirve.",
    ],
  },
  {
    id: 3,
    title: "Pollo al Limón con Hierbas",
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    readyInMinutes: 45,
    servings: 4,
    ingredientes: [
      tengo("Pollo", "4 muslos de pollo con piel"),
      tengo("Aceite de oliva", "2 cucharadas de aceite de oliva"),
      falta("Limón", "1 limón (jugo y ralladura)"),
      falta("Romero", "2 ramitas de romero fresco"),
    ],
    pasos: [
      "Precalienta el horno a 200 °C.",
      "Mezcla el jugo y la ralladura del limón, el romero picado, el aceite, sal y pimienta, y unta el pollo con esa mezcla.",
      "Coloca el pollo en una bandeja y hornea de 35 a 40 minutos, volteándolo a la mitad.",
      "Deja reposar 5 minutos y sirve con los jugos de la bandeja.",
    ],
  },
  {
    id: 4,
    title: "Tacos de Carne Asada con Cilantro",
    image: "https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg",
    readyInMinutes: 35,
    servings: 4,
    ingredientes: [
      tengo("Carne", "300 g de bistec de res"),
      tengo("Cilantro", "1 manojo pequeño de cilantro picado"),
      tengo("Cebolla", "1/2 cebolla picada fina"),
      falta("Tortillas", "8 tortillas pequeñas de maíz"),
    ],
    pasos: [
      "Sazona la carne con sal y pimienta.",
      "Cocínala en una sartén bien caliente de 3 a 4 minutos por lado.",
      "Déjala reposar 5 minutos y córtala en tiras pequeñas.",
      "Calienta las tortillas, rellénalas con la carne y cubre con cebolla y cilantro.",
    ],
  },
  {
    id: 5,
    title: "Sopa de Lentejas y Zanahoria",
    image: "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg",
    readyInMinutes: 40,
    servings: 4,
    ingredientes: [
      tengo("Lentejas", "1 taza de lentejas lavadas"),
      tengo("Zanahoria", "2 zanahorias en cubitos"),
      tengo("Cebolla", "1 cebolla picada"),
      tengo("Caldo", "1 litro de caldo o agua"),
    ],
    pasos: [
      "Sofríe la cebolla y la zanahoria en una olla con un poco de aceite durante 5 minutos.",
      "Agrega las lentejas y el caldo.",
      "Cocina tapado a fuego medio durante 25 minutos, hasta que las lentejas estén suaves.",
      "Sazona con sal y pimienta y sirve caliente.",
    ],
  },
  {
    id: 6,
    title: "Salmón a la Plancha con Espárragos",
    image: "https://images.pexels.com/photos/5152283/pexels-photo-5152283.jpeg",
    readyInMinutes: 20,
    servings: 2,
    ingredientes: [
      tengo("Salmón", "2 filetes de salmón"),
      tengo("Aceite de oliva", "1 cucharada de aceite de oliva"),
      tengo("Limón", "1/2 limón"),
      falta("Espárragos", "1 manojo de espárragos"),
    ],
    pasos: [
      "Seca los filetes con papel de cocina y sazónalos con sal y pimienta.",
      "Calienta el aceite en una sartén y cocina el salmón 4 minutos por lado. Retíralo.",
      "En la misma sartén saltea los espárragos durante 4 minutos.",
      "Sirve el salmón con los espárragos y un chorrito de limón.",
    ],
  },
  {
    id: 7,
    title: "Arroz Salteado con Verduras y Huevo",
    image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
    readyInMinutes: 25,
    servings: 2,
    ingredientes: [
      tengo("Arroz", "2 tazas de arroz cocido (del día anterior)"),
      tengo("Huevo", "2 huevos"),
      tengo("Zanahoria", "1 zanahoria en cubitos"),
      falta("Salsa de soja", "2 cucharadas de salsa de soja"),
    ],
    pasos: [
      "Saltea la zanahoria en una sartén grande con un poco de aceite durante 3 minutos.",
      "Empuja la zanahoria a un lado, bate los huevos en el espacio libre y revuélvelos hasta que cuajen.",
      "Agrega el arroz y saltea a fuego alto durante 4 minutos.",
      "Añade la salsa de soja, mezcla bien y sirve.",
    ],
  },
  {
    id: 8,
    title: "Hamburguesa Casera con Queso Cheddar",
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
    readyInMinutes: 30,
    servings: 2,
    ingredientes: [
      tengo("Carne", "300 g de carne molida de res"),
      tengo("Queso", "2 lonchas de queso cheddar"),
      falta("Pan de hamburguesa", "2 panes de hamburguesa"),
      falta("Lechuga", "2 hojas de lechuga"),
    ],
    pasos: [
      "Forma 2 discos con la carne y sazónalos con sal y pimienta.",
      "Cocínalos en una sartén bien caliente 4 minutos por lado.",
      "En el último minuto, coloca el queso encima para que se derrita.",
      "Tuesta ligeramente los panes y arma las hamburguesas con la lechuga.",
    ],
  },
  {
    id: 9,
    title: "Pancakes Esponjosos con Miel",
    image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg",
    readyInMinutes: 20,
    servings: 3,
    ingredientes: [
      tengo("Harina", "1 taza de harina con polvo de hornear"),
      tengo("Leche", "1 taza de leche"),
      tengo("Huevo", "1 huevo"),
      falta("Miel", "Miel para servir"),
    ],
    pasos: [
      "Mezcla la harina, la leche y el huevo hasta obtener una masa sin grumos.",
      "Calienta una sartén antiadherente a fuego medio con un poco de mantequilla.",
      "Vierte un cucharón de masa y cocina 2 minutos, hasta que salgan burbujas. Voltea y cocina 1 minuto más.",
      "Sirve los pancakes apilados con miel por encima.",
    ],
  },
  {
    id: 10,
    title: "Guacamole Auténtico Mexicano",
    image: "https://images.pexels.com/photos/5737254/pexels-photo-5737254.jpeg",
    readyInMinutes: 10,
    servings: 4,
    ingredientes: [
      tengo("Aguacate", "2 aguacates maduros"),
      tengo("Cebolla", "1/4 de cebolla picada fina"),
      tengo("Tomate", "1 tomate sin semillas, picado"),
      tengo("Limón", "El jugo de 1 limón"),
    ],
    pasos: [
      "Machaca los aguacates con un tenedor, dejando algunos trozos.",
      "Agrega la cebolla y el tomate picados.",
      "Añade el jugo de limón y sal al gusto.",
      "Mezcla y sirve de inmediato con totopos o tacos.",
    ],
  },
  {
    id: 11,
    title: "Pizza Margarita Tradicional",
    image: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg",
    readyInMinutes: 60,
    servings: 2,
    ingredientes: [
      tengo("Harina", "300 g de harina con levadura"),
      tengo("Queso", "200 g de mozzarella en rodajas"),
      falta("Tomate", "200 g de tomate triturado"),
      falta("Albahaca", "Unas hojas de albahaca fresca"),
    ],
    pasos: [
      "Amasa la harina con 150 ml de agua tibia y una pizca de sal. Déjala reposar 30 minutos tapada.",
      "Precalienta el horno a 220 °C y extiende la masa en una bandeja.",
      "Cubre con el tomate triturado sazonado con sal y reparte la mozzarella.",
      "Hornea de 12 a 15 minutos y termina con las hojas de albahaca.",
    ],
  },
  {
    id: 12,
    title: "Wrap de Pollo y Aguacate",
    image: "https://images.pexels.com/photos/2955819/pexels-photo-2955819.jpeg",
    readyInMinutes: 15,
    servings: 2,
    ingredientes: [
      tengo("Pollo", "1 pechuga cocida y desmenuzada"),
      tengo("Aguacate", "1 aguacate maduro"),
      falta("Tortillas", "2 tortillas de trigo grandes"),
    ],
    pasos: [
      "Calienta las tortillas 20 segundos por lado en una sartén seca.",
      "Machaca el aguacate con una pizca de sal y úntalo sobre las tortillas.",
      "Reparte el pollo desmenuzado encima.",
      "Enrolla bien apretado y corta cada wrap por la mitad.",
    ],
  },
  {
    id: 13,
    title: "Brownie de Chocolate Fundido",
    image:
      "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg",
    readyInMinutes: 45,
    servings: 8,
    ingredientes: [
      tengo("Chocolate", "150 g de chocolate negro"),
      tengo("Huevo", "3 huevos"),
      falta("Mantequilla", "100 g de mantequilla"),
      falta("Azúcar", "100 g de azúcar"),
    ],
    pasos: [
      "Derrite el chocolate con la mantequilla a baño maría y deja entibiar.",
      "Bate los huevos con el azúcar e incorpora la mezcla de chocolate.",
      "Vierte la masa en un molde engrasado y forrado con papel.",
      "Hornea a 180 °C durante 25 minutos y deja enfriar antes de cortar.",
    ],
  },
  {
    id: 14,
    title: "Ceviche Clásico de Pescado",
    image:
      "https://images.pexels.com/photos/15352336/pexels-photo-15352336.jpeg",
    readyInMinutes: 25,
    servings: 3,
    ingredientes: [
      tengo("Pescado", "400 g de pescado blanco fresco (corvina o lenguado)"),
      tengo("Limón", "10 limones (solo el jugo)"),
      falta("Cebolla", "1 cebolla roja en pluma"),
      falta("Ají limo", "1 ají limo picado"),
    ],
    pasos: [
      "Corta el pescado en cubos de 2 cm y sazónalo con sal.",
      "Cúbrelo con el jugo de limón recién exprimido.",
      "Agrega la cebolla roja lavada y el ají limo picado.",
      "Mezcla y sirve a los 5 minutos, con la leche de tigre.",
    ],
  },
  {
    id: 15,
    title: "Revuelto de Garbanzos y Espinacas",
    image: "https://images.pexels.com/photos/5938/food-salad-healthy-lunch.jpg",
    readyInMinutes: 15,
    servings: 2,
    ingredientes: [
      tengo("Garbanzos", "1 lata de garbanzos cocidos (400 g)"),
      tengo("Espinacas", "2 puñados de espinacas frescas"),
      tengo("Ajo", "2 dientes de ajo laminados"),
      tengo("Aceite de oliva", "2 cucharadas de aceite de oliva"),
    ],
    pasos: [
      "Escurre y enjuaga los garbanzos.",
      "Dora el ajo en el aceite durante 1 minuto a fuego medio.",
      "Agrega los garbanzos y saltea 4 minutos.",
      "Añade las espinacas hasta que se marchiten y sazona con sal y pimienta.",
    ],
  },
  {
    id: 16,
    title: "Smoothie Verde Detox",
    image:
      "https://images.pexels.com/photos/28376670/pexels-photo-28376670.jpeg",
    readyInMinutes: 5,
    servings: 1,
    ingredientes: [
      tengo("Espinacas", "1 puñado de espinacas frescas"),
      tengo("Manzana", "1 manzana verde en trozos"),
      tengo("Limón", "El jugo de 1/2 limón"),
      tengo("Hielo", "4 cubos de hielo"),
    ],
    pasos: [
      "Lava la manzana y córtala en trozos, sin semillas.",
      "Colócala en la licuadora con las espinacas, el limón, el hielo y 1 vaso de agua fría.",
      "Licúa durante 1 minuto hasta que quede suave.",
      "Sirve de inmediato.",
    ],
  },
  {
    id: 17,
    title: "Lasaña de Carne y Queso",
    image:
      "https://images.pexels.com/photos/31119071/pexels-photo-31119071.jpeg",
    readyInMinutes: 75,
    servings: 4,
    ingredientes: [
      tengo("Carne", "300 g de carne molida"),
      tengo("Queso", "200 g de mozzarella rallada"),
      falta("Pasta", "6 láminas de lasaña (sin precocción)"),
      falta("Tomate", "400 g de salsa de tomate"),
    ],
    pasos: [
      "Sofríe la carne con sal durante 8 minutos y mézclala con la salsa de tomate.",
      "En un molde alterna capas de salsa con carne, láminas de lasaña y queso.",
      "Termina con una capa de queso y hornea tapada a 180 °C durante 40 minutos.",
      "Destapa, hornea 10 minutos más y deja reposar antes de cortar.",
    ],
  },
  {
    id: 18,
    title: "Tostadas de Aguacate y Huevo Poché",
    image: "https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg",
    readyInMinutes: 15,
    servings: 2,
    ingredientes: [
      tengo("Aguacate", "1 aguacate maduro"),
      tengo("Huevo", "2 huevos"),
      falta("Pan de molde", "2 rebanadas de pan de molde"),
    ],
    pasos: [
      "Tuesta el pan hasta que esté dorado.",
      "Machaca el aguacate con una pizca de sal y extiéndelo sobre las tostadas.",
      "Hierve agua con un chorrito de vinagre, forma un remolino y cocina cada huevo 3 minutos.",
      "Coloca el huevo sobre cada tostada y termina con pimienta.",
    ],
  },
  {
    id: 19,
    title: "Curry de Pollo con Leche de Coco",
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg",
    readyInMinutes: 50,
    servings: 3,
    ingredientes: [
      tengo("Pollo", "400 g de pechuga en cubos"),
      tengo("Cebolla", "1 cebolla picada"),
      falta("Leche de coco", "400 ml de leche de coco"),
      falta("Curry", "2 cucharadas de curry en polvo"),
    ],
    pasos: [
      "Sofríe la cebolla en una olla con un poco de aceite durante 5 minutos.",
      "Agrega el pollo y el curry y dora durante 5 minutos.",
      "Vierte la leche de coco y cocina tapado a fuego bajo 25 minutos.",
      "Sazona con sal y sirve caliente, idealmente con arroz.",
    ],
  },
  {
    id: 20,
    title: "Ensalada César con Pollo",
    image: "https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg",
    readyInMinutes: 20,
    servings: 2,
    ingredientes: [
      tengo("Lechuga", "1 lechuga romana"),
      tengo("Pollo", "1 pechuga de pollo"),
      falta("Queso", "40 g de parmesano en lascas"),
      falta("Crutones", "1 puñado de crutones"),
    ],
    pasos: [
      "Sazona la pechuga y cocínala en una plancha 6 minutos por lado. Córtala en tiras.",
      "Corta la lechuga en trozos y colócala en un bol.",
      "Agrega el pollo, los crutones y el parmesano.",
      "Aliña con aceite de oliva, jugo de limón y pimienta, y sirve.",
    ],
  },
  {
    id: 21,
    title: "Risotto de Setas y Parmesano",
    image: "https://images.pexels.com/photos/1203175/pexels-photo-1203175.jpeg",
    readyInMinutes: 40,
    servings: 2,
    ingredientes: [
      tengo("Arroz", "1 taza de arroz arborio"),
      tengo("Champiñones", "200 g de champiñones laminados"),
      tengo("Caldo", "1 litro de caldo caliente"),
      falta("Queso", "50 g de parmesano rallado"),
    ],
    pasos: [
      "Saltea los champiñones 5 minutos en una sartén amplia y resérvalos.",
      "En la misma sartén tuesta el arroz durante 1 minuto.",
      "Agrega el caldo caliente cucharón a cucharón, removiendo, durante unos 18 minutos.",
      "Incorpora los champiñones y el parmesano, y deja reposar 2 minutos antes de servir.",
    ],
  },
  {
    id: 22,
    title: "Galletas de Avena y Plátano",
    image: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg",
    readyInMinutes: 25,
    servings: 10,
    ingredientes: [
      tengo("Plátano", "2 plátanos muy maduros"),
      tengo("Avena", "1 taza de avena en hojuelas"),
      tengo("Canela", "1 pizca de canela"),
    ],
    pasos: [
      "Precalienta el horno a 180 °C.",
      "Aplasta los plátanos y mézclalos con la avena y la canela.",
      "Forma bolitas, colócalas en una bandeja con papel y aplástalas ligeramente.",
      "Hornea durante 15 minutos hasta que estén doradas.",
    ],
  },
  {
    id: 23,
    title: "Fajitas de Pollo y Pimientos",
    image: "https://images.pexels.com/photos/5737468/pexels-photo-5737468.jpeg",
    readyInMinutes: 30,
    servings: 3,
    ingredientes: [
      tengo("Pollo", "2 pechugas en tiras"),
      tengo("Pimiento", "2 pimientos de colores en tiras"),
      tengo("Cebolla", "1 cebolla en pluma"),
      falta("Tortillas", "6 tortillas de trigo"),
    ],
    pasos: [
      "Sazona el pollo con sal y pimienta y saltéalo de 6 a 7 minutos en una sartén caliente. Resérvalo.",
      "En la misma sartén saltea los pimientos y la cebolla durante 5 minutos.",
      "Devuelve el pollo a la sartén y mezcla todo.",
      "Sirve en tortillas calientes.",
    ],
  },
  {
    id: 24,
    title: "Berenjenas Rellenas de Carne",
    image: "https://images.pexels.com/photos/6544374/pexels-photo-6544374.jpeg",
    readyInMinutes: 60,
    servings: 4,
    ingredientes: [
      tengo("Berenjena", "2 berenjenas grandes"),
      tengo("Carne", "250 g de carne molida"),
      tengo("Cebolla", "1/2 cebolla picada"),
      falta("Tomate", "2 tomates picados"),
    ],
    pasos: [
      "Corta las berenjenas por la mitad y vacía la pulpa, dejando un borde de 1 cm. Pica la pulpa.",
      "Sofríe la cebolla, la carne, la pulpa y el tomate durante 10 minutos con sal y pimienta.",
      "Rellena las berenjenas con la mezcla y colócalas en una bandeja.",
      "Hornea a 180 °C durante 35 minutos y sirve calientes.",
    ],
  },
  {
    id: 25,
    title: "Crema de Calabacín y Cebolla",
    image: "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg",
    readyInMinutes: 35,
    servings: 4,
    ingredientes: [
      tengo("Calabacín", "3 calabacines en trozos"),
      tengo("Cebolla", "1 cebolla picada"),
      tengo("Papa", "1 papa mediana en trozos"),
    ],
    pasos: [
      "Sofríe la cebolla en una olla con un poco de aceite durante 5 minutos.",
      "Agrega el calabacín y la papa, y cubre con agua o caldo.",
      "Hierve 20 minutos hasta que todo esté tierno.",
      "Tritura hasta obtener una crema suave y sazona con sal y pimienta.",
    ],
  },
  {
    id: 26,
    title: "Tarta de Manzana Casera",
    image: "https://images.pexels.com/photos/2955821/pexels-photo-2955821.jpeg",
    readyInMinutes: 80,
    servings: 8,
    ingredientes: [
      tengo("Manzana", "4 manzanas en láminas finas"),
      tengo("Harina", "250 g de harina"),
      tengo("Mantequilla", "125 g de mantequilla fría en cubos"),
      falta("Azúcar", "100 g de azúcar"),
    ],
    pasos: [
      "Mezcla la harina, la mantequilla y 50 g de azúcar con 3 cucharadas de agua fría hasta formar una masa. Refrigera 20 minutos.",
      "Extiende la masa y cubre con ella un molde.",
      "Reparte las manzanas encima y espolvorea con el azúcar restante.",
      "Hornea a 180 °C durante 40 minutos, hasta que esté dorada.",
    ],
  },
  {
    id: 27,
    title: "Albóndigas en Salsa de Tomate",
    image: "https://images.pexels.com/photos/6287527/pexels-photo-6287527.jpeg",
    readyInMinutes: 45,
    servings: 4,
    ingredientes: [
      tengo("Carne", "400 g de carne molida"),
      tengo("Tomate", "500 g de tomate triturado"),
      tengo("Huevo", "1 huevo"),
      falta("Cebolla", "1/2 cebolla rallada"),
    ],
    pasos: [
      "Mezcla la carne con la cebolla rallada, el huevo, sal y pimienta.",
      "Forma bolitas del tamaño de una nuez.",
      "Dóralas en una sartén con un poco de aceite durante 5 minutos.",
      "Agrega el tomate triturado y cocina tapado 20 minutos a fuego bajo.",
    ],
  },
  {
    id: 28,
    title: "Helado Casero de Fresa",
    image: "https://images.pexels.com/photos/1352281/pexels-photo-1352281.jpeg",
    readyInMinutes: 20,
    servings: 2,
    ingredientes: [
      tengo("Fresa", "300 g de fresas congeladas"),
      tengo("Leche", "1/2 taza de leche"),
      falta("Azúcar", "3 cucharadas de azúcar"),
    ],
    pasos: [
      "Si usas fresas frescas, congélalas con anticipación.",
      "Licúa las fresas congeladas con la leche y el azúcar hasta que quede cremoso.",
      "Sirve de inmediato o congela 30 minutos para una textura más firme.",
    ],
  },
  {
    id: 29,
    title: "Causa Limeña de Pollo",
    image: "https://images.pexels.com/photos/6444350/pexels-photo-6444350.jpeg",
    readyInMinutes: 50,
    servings: 4,
    ingredientes: [
      tengo("Papa", "600 g de papa amarilla"),
      tengo("Pollo", "1 pechuga cocida y deshilachada"),
      falta("Limón", "El jugo de 3 limones"),
      falta("Ají amarillo", "2 cucharadas de pasta de ají amarillo"),
    ],
    pasos: [
      "Sancocha las papas 20 minutos, pélalas y pásalas por el prensapapas.",
      "Amasa el puré con el jugo de limón, el ají amarillo y sal hasta obtener una masa suave.",
      "Mezcla el pollo con unas gotas de limón y sal.",
      "Arma en un molde una capa de masa, el pollo y otra capa de masa. Refrigera 15 minutos y desmolda.",
    ],
  },
  {
    id: 30,
    title: "Salteado de Tofu y Brócoli",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    readyInMinutes: 25,
    servings: 2,
    ingredientes: [
      tengo("Tofu", "250 g de tofu firme en cubos"),
      tengo("Brócoli", "1 brócoli en floretes"),
      tengo("Ajo", "2 dientes de ajo picados"),
      falta("Salsa de soja", "3 cucharadas de salsa de soja"),
    ],
    pasos: [
      "Dora el tofu en una sartén con aceite durante 6 minutos y resérvalo.",
      "Saltea el ajo y el brócoli con 2 cucharadas de agua durante 4 minutos.",
      "Devuelve el tofu a la sartén, agrega la salsa de soja y cocina 2 minutos.",
      "Sirve caliente.",
    ],
  },
];

export const recipesData = recetasBase.map(
  ({ ingredientes, pasos, ...receta }) => {
    const usados = ingredientes.filter((ing) => ing.have);
    const faltantes = ingredientes.filter((ing) => !ing.have);

    return {
      ...receta,
      usedIngredientCount: usados.length,
      missedIngredientCount: faltantes.length,
      usedIngredients: usados.map(({ name }) => ({ name })),
      missedIngredients: faltantes.map(({ name }) => ({ name })),
      extendedIngredients: ingredientes.map((ing, i) => ({
        id: i + 1,
        original: ing.original,
      })),
      analyzedInstructions: [
        {
          steps: pasos.map((step, i) => ({ number: i + 1, step })),
        },
      ],
    };
  },
);
