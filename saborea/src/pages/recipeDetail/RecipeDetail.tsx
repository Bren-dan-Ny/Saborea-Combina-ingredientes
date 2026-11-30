import { useState, useEffect } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { getRecipeInformation } from "../../services/dataService";
import {
  Box,
  Heading,
  Image,
  Text,
  VStack,
  Spinner,
  Flex,
  List,
  Badge,
  SimpleGrid,
  Separator,
} from "@chakra-ui/react";
import { FavoriteButton } from "../../components/card/favoriteButton/FavoriteButton";
import { FaArrowLeft, FaRegClock } from "react-icons/fa6";
import BaseLayout from "../../shared/layout/BaseLayout";
import Fondo from "../../assets/vayro-shapeScatter-113.png";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      if (id) {
        setLoading(true);
        const data = await getRecipeInformation(id);
        setRecipe(data);
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <BaseLayout>
        <Flex justify="center" align="center" h="60vh">
          <Spinner size="xl" color="orangered" />
        </Flex>
      </BaseLayout>
    );
  }

  if (!recipe) {
    return (
      <BaseLayout>
        <Flex justify="center" align="center" h="60vh">
          <Text>Receta no encontrada.</Text>
        </Flex>
      </BaseLayout>
    );
  }

  const ingredientes = recipe.extendedIngredients || [];
  const pasos = recipe.analyzedInstructions?.[0]?.steps || [];

  return (
    <BaseLayout>
      {/* 1. CONTENEDOR PRINCIPAL: Ocupa el alto de la pantalla y mantiene todo unido */}
      <Box position="relative" w="100%" minH="85vh" py={10}>
        {/* 2. FONDO: Está "detrás" de todo y cubre el 100% */}
        <Box
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          bgImage={`url(${Fondo})`}
          bgSize="cover"
          bgPos="center"
          bgRepeat="no-repeat"
          zIndex={0}
        />

        {/* 3. CONTENEDOR DE LA TARJETA: Se encarga de centrar la tarjeta en la pantalla */}
        <Box
          maxW="1100px"
          mx="auto"
          px={{ base: 4, md: 8, lg: 12 }}
          position="relative"
          zIndex={1} // <-- Por encima del fondo
        >
          {/* 4. LA TARJETA BLANCA: Donde va todo tu contenido */}
          <Box
            bg="#fbfaf5"
            borderRadius="2xl"
            p={{ base: 6, md: 10 }}
            boxShadow="xl"
          >
            <Box mb={4}>
              <RouterLink
                to="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  color: "#4A5568",
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                <FaArrowLeft style={{ marginRight: "8px" }} /> Volver al inicio
              </RouterLink>
            </Box>

            <Flex justifyContent="space-between" align="center">
              <Heading
                as="h1"
                size={{ base: "2xl", md: "3xl" }}
                fontFamily="'Fraunces', serif"
                color="orangered"
                mb={6}
              >
                {recipe.title}
              </Heading>
              <Box flexShrink={0}>
                <FavoriteButton recipe={recipe} isFloating={false} />
              </Box>
            </Flex>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 8, lg: 12 }}>
              <VStack align="stretch" gap={8}>
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  w="100%"
                  h={{ base: "250px", md: "350px" }}
                  objectFit="cover"
                  borderRadius="xl"
                  boxShadow="md"
                />

                <Box>
                  <Heading
                    as="h2"
                    size="md"
                    mb={4}
                    fontFamily="heading"
                    color="gray.800"
                  >
                    Ingredientes
                  </Heading>
                  <List.Root color="gray.600" gap={3}>
                    {ingredientes.map((ing: any) => (
                      <List.Item
                        key={ing.id}
                        display="flex"
                        alignItems="center"
                      >
                        <Badge
                          colorPalette="orangered"
                          mr={3}
                          borderRadius="full"
                          px={2}
                        >
                          •
                        </Badge>
                        <Text fontWeight="500">{ing.original}</Text>
                      </List.Item>
                    ))}
                  </List.Root>
                </Box>
              </VStack>

              <VStack align="stretch" gap={6}>
                <Flex gap={4} flexWrap="wrap">
                  <Badge
                    colorPalette="orangered"
                    variant="subtle"
                    p={2}
                    borderRadius="md"
                    fontSize="sm"
                  >
                    <Flex align="center" gap={1}>
                      <FaRegClock /> {recipe.readyInMinutes} min
                    </Flex>
                  </Badge>
                  <Badge
                    colorPalette="green"
                    variant="subtle"
                    p={2}
                    borderRadius="md"
                    fontSize="sm"
                  >
                    {recipe.servings} porciones
                  </Badge>
                </Flex>

                <Separator borderColor="gray.400" />

                <Box>
                  <Heading
                    as="h2"
                    size="md"
                    mb={4}
                    fontFamily="DM Sans"
                    color="gray.800"
                  >
                    Preparación
                  </Heading>

                  <VStack align="stretch" gap={4}>
                    {pasos.map((step: any) => (
                      <Box
                        key={step.number}
                        p={4}
                        backgroundColor="#fff"
                        borderRadius="md"
                        borderLeft="4px solid"
                        borderColor="orangered"
                      >
                        <Text fontWeight="bold" color="orangered" mb={1}>
                          Paso {step.number}
                        </Text>
                        <Text color="gray.700">{step.step}</Text>
                      </Box>
                    ))}
                  </VStack>
                </Box>
              </VStack>
            </SimpleGrid>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
};

export default RecipeDetail;
