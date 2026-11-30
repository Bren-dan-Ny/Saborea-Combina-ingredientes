import { Link as RouterLink } from "react-router-dom";
import LogoBlanco from "../../assets/sabore-logo-blanco.svg";
import { Flex, Text, Image, Box } from "@chakra-ui/react";
import { FaArrowUp } from "react-icons/fa6";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Box as="footer" bg="#171c1a" py={6} px={{ base: 4, md: 8, lg: 16 }}>
      <Flex
        direction="row"
        align={{ base: "start", md: "center" }}
        justify="space-between"
        w="100%"
        gap={4}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ base: "start", md: "center" }}
          justify={{ base: "start", md: "space-between" }}
          flex="1"
          gap={{ base: 3, md: 8 }}
        >
          <RouterLink to="/">
            <Image
              src={LogoBlanco}
              onClick={scrollTop}
              alt="Saborea Logo"
              h={{ base: "35px", md: "50px" }}
              objectFit="contain"
            />
          </RouterLink>

          <Text
            color="gray.400"
            fontSize="sm"
            textAlign={{ base: "left", md: "center" }}
            flex={{ base: "none", md: "1" }}
          >
            Idea sencilla. Comida extraordinaria
          </Text>
        </Flex>

        <Box
          as="button"
          onClick={scrollTop}
          cursor="pointer"
          _hover={{ opacity: 0.8 }}
          mt={{ base: 1, md: 0 }}
          bg="transparent"
          border="none"
        >
          <Flex
            color="#d7f05d"
            align="center"
            fontSize="sm"
            fontWeight="bold"
            gap={1}
          >
            <Text display={{ base: "none", md: "block" }}>Volver arriba</Text>
            <Text display={{ base: "block", md: "none" }}>Subir</Text>
            <FaArrowUp />
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default Footer;
