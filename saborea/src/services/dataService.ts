// src/services/mealService.ts
import { recipesData } from "../data/recipesData";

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
    return terminos.some((term) => nombresIngredientes.includes(term));
  });

  return resultados;
};

export const getRandomRecipes = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return [...recipesData].sort(() => 0.5 - Math.random()).slice(0, 6);
};

export const getRecipeInformation = async (id: string | number) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const receta = recipesData.find((r) => r.id === Number(id));
  return receta || null;
};
