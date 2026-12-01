export interface Ingredient {
  name: string;
}

// base de la receta -card
export interface RecipeBase {
  id: number;
  title: string;
  image: string;
  readyInMinutes?: number;
}

// Receta con info de ingredientes
export interface RecipeSummary extends RecipeBase {
  usedIngredientCount?: number;
  missedIngredientCount?: number;
  usedIngredients?: Ingredient[];
  missedIngredients?: Ingredient[];
}

export interface ExtendedIngredient {
  id: number;
  original: string;
}

export interface RecipeStep {
  number: number;
  step: string;
}

// receta completa
export interface RecipeDetails extends RecipeSummary {
  servings?: number;
  extendedIngredients?: ExtendedIngredient[];
  analyzedInstructions?: { steps: RecipeStep[] }[];
}
