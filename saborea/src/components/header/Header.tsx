import {
  Link as RouterLink,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Box, Button, Flex, HStack, Image } from "@chakra-ui/react";
import { Paths } from "../../router/path";
import LogoIso from "../../assets/saborea-isologo.svg";
import LogoCompleto from "../../assets/saborea-logo.svg";
import { useAuth } from "../../shared/context/UserContext";
import { useFavorites } from "../../shared/context/FavoritesContext";
import { LuUser } from "react-icons/lu";

const Header = () => {
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";

  const handleRecetasClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (isHomePage) {
      const seccion = document.getElementById("recetas");

      seccion?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/", {
        state: { scrollToRecipes: true },
      });
    }
  };

  return (
    <Box
      as="header"
      borderBottom="1px solid"
      borderColor="line"
      pb={4}
      pt={4}
      mx={{ base: 6, md: 12, lg: 20 }}
    >
      <Flex align="center" justify="space-between">
        <RouterLink to="/">
          <Image
            src={LogoIso}
            alt="Saborea"
            h="40px"
            objectFit="contain"
            display={{ base: "block", md: "none" }}
          />
          <Image
            src={LogoCompleto}
            alt="Saborea - Comer bien empieza por aquí"
            h="50px"
            objectFit="contain"
            display={{ base: "none", md: "block" }}
          />
        </RouterLink>

        <HStack gap={{ base: 3, md: 6 }}>
          <Box
            as="button"
            onClick={handleRecetasClick}
            bg="transparent"
            border="none"
            cursor="pointer"
            p={0}
            fontSize="0.875rem"
            fontWeight={500}
            color={isHomePage ? "#171c1a" : "#4A5568"}
            borderBottom="2px solid transparent"
            transition="all 0.2s ease"
            _hover={{
              color: "#171c1a",
              borderColor: "orangered",
            }}
          >
            Recetas
          </Box>
          <Box
            asChild
            fontSize="0.875rem"
            fontWeight={500}
            color="#4A5568"
            display="flex"
            alignItems="center"
            pb="2px"
            borderBottom="2px solid transparent"
            textDecoration="none"
            transition="all 0.2s ease"
            _hover={{
              color: "#171c1a",
              borderColor: "orangered",
            }}
            css={{
              "&.active": {
                color: "#171c1a",
                borderColor: "orangered",
              },
            }}
          >
            <NavLink to={Paths.favorites}>
              Favoritos
              {favorites.length > 0 && (
                <span
                  style={{
                    color: "orangered",
                    fontSize: "0.75rem",
                    marginLeft: "4px",
                  }}
                >
                  {favorites.length}
                </span>
              )}
            </NavLink>
          </Box>
        </HStack>

        {user ? (
          <Button
            bg="#171c1a"
            color="white"
            borderRadius="full"
            w={{ base: "32px", md: "40px" }}
            h={{ base: "32px", md: "40px" }}
            fontSize={{ base: "xs", md: "sm" }}
          >
            {user.username.charAt(0).toUpperCase()}
          </Button>
        ) : (
          <RouterLink
            to="/login"
            style={{
              backgroundColor: "#171c1a",
              color: "white",
              padding: "0.8rem",
              borderRadius: "100px",
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            <Box
              display={{ base: "none", md: "block" }}
              marginRight="8px"
              fontSize="0.875rem"
            >
              Login
            </Box>
            <LuUser />
          </RouterLink>
        )}
      </Flex>
    </Box>
  );
};

export default Header;
