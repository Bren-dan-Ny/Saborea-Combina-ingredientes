import { Flex, Heading, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import BaseLayout from "../../shared/layout/BaseLayout";

const NotFound = () => {
  return (
    <BaseLayout>
      <Flex
        direction="column"
        justify="center"
        align="center"
        textAlign="center"
        minH="60vh"
        gap={4}
        px={4}
      >
        <Heading
          as="h1"
          fontSize={{ base: "6xl", md: "8xl" }}
          fontFamily="'Fraunces', serif"
          color="orangered"
        >
          404
        </Heading>
        <Heading as="h2" size="lg" fontFamily="heading">
          Esta página no existe
        </Heading>
        <Text color="gray.600" maxW="400px">
          Parece que la receta que buscas se quemó en el horno. Vuelve al inicio
          para seguir explorando.
        </Text>
        <RouterLink
          to="/"
          style={{
            backgroundColor: "#171c1a",
            color: "white",
            padding: "0.8rem 1.5rem",
            borderRadius: "100px",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "0.875rem",
          }}
        >
          Volver al inicio
        </RouterLink>
      </Flex>
    </BaseLayout>
  );
};

export default NotFound;
