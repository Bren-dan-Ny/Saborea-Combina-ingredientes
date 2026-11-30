// src/services/mealService.ts
import { recipesData } from "../data/recipesData";

// 1. AUTOCOMPLETADO (Usamos una lista local para no gastar API)
const INGREDIENTES_COMUNES = [
  "Tomate",
  "Aguacate",
  "Pollo",
  "Pasta",
  "Garbanzos",
  "Cebolla",
  "Ajo",
  "Zanahoria",
  "Pimiento",
  "Queso",
  "Huevo",
  "Leche",
  "Arroz",
  "Lentejas",
  "Atún",
  "Limón",
  "Romero",
  "Champiñones",
  "Crema de leche",
  "Albahaca",
];

export const autocompleteIngredients = async (query: string) => {
  if (!query || query.trim().length < 2) return [];

  await new Promise((resolve) => setTimeout(resolve, 300));

  return INGREDIENTES_COMUNES.filter((ing) =>
    ing.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 5);
};

// 2 BUSCAR RECETAS POR INGREDIENTES
export const searchRecipesByIngredients = async (ingredients: string) => {
  if (!ingredients || ingredients.trim().length === 0) return [];

  await new Promise((resolve) => setTimeout(resolve, 0));

  const terminos = ingredients
    .toLowerCase()
    .split(",")
    .map((i) => i.trim());

  const resultados = recipesData.filter((recipe) => {
    const nombresIngredientes = recipe.usedIngredients.map((ing: any) =>
      ing.name.toLowerCase(),
    );
    // Retorna true si al menos uno de los ingredientes buscados está en la receta
    return terminos.some((term) => nombresIngredientes.includes(term));
  });

  return resultados;
};

// 3 RECETAS ALEATORIAS PARA EL INICIO
export const getRandomRecipes = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return [...recipesData].sort(() => 0.5 - Math.random()).slice(0, 6);
};

// 4. OBTENER INFO DE UNA RECETA
export const getRecipeInformation = async (id: string | number) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const receta = recipesData.find((r) => r.id === Number(id));
  return receta || null;
};
