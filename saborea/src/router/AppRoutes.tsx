import { Route, Routes } from "react-router-dom";
import { Paths } from "./path";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./outlets/ProtectedRoute";
import { Flex, Spinner } from "@chakra-ui/react";

const Home = lazy(() => import("../pages/home/Home"));
const Login = lazy(() => import("../pages/login/Login"));
const Favorites = lazy(() => import("../pages/favorites/Favorites"));
const RecipeDetail = lazy(() => import("../pages/recipeDetail/RecipeDetail"));
const NotFound = lazy(() => import("../pages/notFound/NotFound"));

const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <Flex justify="center" align="center" h="100vh" bg="cream">
          <Spinner size="xl" color="orangered" />
        </Flex>
      }
    >
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={Paths.login} element={<Login />} />
        <Route path={`${Paths.recipe}/:id`} element={<RecipeDetail />} />

        <Route element={<ProtectedRoute />}>
          <Route path={Paths.favorites} element={<Favorites />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
export default AppRoutes;
