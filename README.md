# Saborea

**Comer bien empieza por aquí.** Saborea es una aplicación web para encontrar recetas a partir de los ingredientes que tienes en casa. El usuario escribe hasta 2 ingredientes y la app muestra las recetas que puede preparar, indicando cuántos ingredientes ya tiene y cuántos le faltan.

🔗 **Demo:** _(https://bren-dan-ny.github.io/Saborea-Combina-ingredientes/)_

![Vista previa de Saborea](./docs/preview.png)

## Funcionalidades

- **Buscador por ingredientes:** ingresa hasta 2 ingredientes y obtén recetas que los incluyan.
- **Ingredientes usados y faltantes:** cada tarjeta indica "Usas X" y "Faltan Y".
- **Tiempo y dificultad:** cada receta muestra su tiempo de preparación y un nivel de dificultad calculado según ese tiempo.
- **Detalle de receta:** ingredientes con cantidades, porciones y pasos de preparación.
- **Favoritos:** guarda las recetas que más te gustan y consúltalas en una página aparte.
- **Inicio de sesión (demo):** la sección de favoritos está protegida con una ruta privada y requiere iniciar sesión con un usuario de prueba.
- **Página 404:** ruta de respaldo para direcciones que no existen.

## Tecnologías

- [React](https://react.dev/) con TypeScript
- [Vite](https://vitejs.dev/)
- [Chakra UI](https://chakra-ui.com/) para los estilos y componentes
- [React Router](https://reactrouter.com/) para la navegación
- [React Icons](https://react-icons.github.io/react-icons/) para los iconos
- Context API para manejar la sesión del usuario y los favoritos

## Sobre los datos

La primera versión del proyecto consumía una API externa de recetas. Sin embargo, el plan gratuito tenía límites de peticiones y el acceso completo era de pago, así que decidí **crear mi propia base de datos de recetas, hecha a mano**.

Las recetas viven en `src/data/recipesData.ts` y conservan una estructura similar a la de la API original, por lo que los componentes casi no necesitaron cambios. Hay 30 recetas en total y cada una cumple con:

- Máximo **4 ingredientes**, con cantidades reales.
- Máximo **4 pasos** de preparación.
- Tiempo de preparación y número de porciones propios.

Cada receta define una sola lista de ingredientes, marcados como `tengo` o `falta`. A partir de esa lista se calculan automáticamente `usedIngredients`, `missedIngredients` y sus contadores.

```ts
{
  id: 1,
  title: "Pasta Cremosa de Champiñones",
  image: "https://...",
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
    // ...
  ],
}
```

## Usuario de prueba

La app no tiene un backend real. El inicio de sesión es una **demo con un usuario ficticio**, definido directamente en el código dentro del contexto de usuario (`UserContext`). Para acceder a la sección de **Favoritos** usa estas credenciales:

| Campo      | Valor       |
| ---------- | ----------- |
| Usuario    | `admin1`    |
| Contraseña | `adminpass` |

Al iniciar sesión correctamente, la sesión se guarda en el `localStorage` del navegador con la clave `SesionSaborea`, y se mantiene aunque recargues la página.

## Instalación

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Bren-dan-Ny/Saborea-Combina-ingredientes.git
   cd saborea
   ```

2. Instala las dependencias:

   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm run dev
   ```

4. Abre la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

No necesitas claves de API ni variables de entorno, porque todos los datos son locales.

## Estructura del proyecto

```
src/
├── components/     # Tarjetas de receta, botón de favoritos, header...
├── data/           # recipesData.ts (base de datos de recetas)
├── modules/        # Tipos de TypeScript (recipe.ts)
├── pages/          # Home, Login, Favorites, RecipeDetail, NotFound
├── router/         # Rutas de la aplicación y ruta protegida
├── services/       # Funciones para obtener las recetas
└── shared/         # Layout, contexto y utilidades
```

## Próximas mejoras

- Ampliar la base de datos con más recetas.
- Permitir buscar con más de 2 ingredientes.
- Agregar filtros por tiempo de preparación y dificultad.

## Autora

**Dayana Ccama** — Lima, Perú

- GitHub: _(tu enlace)_
