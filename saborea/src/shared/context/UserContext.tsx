import {
  createContext,
  useEffect,
  useState,
  useContext,
  type ReactNode,
} from "react";

interface User {
  username: string;
}

interface AuthContextType {
  user: User | null;
  login: (
    username: string,
    password: string,
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Revisa si hay sesión guardada al cargar la página
  useEffect(() => {
    const sesionGuardada = localStorage.getItem("SesionSaborea");
    if (sesionGuardada) {
      setUser(JSON.parse(sesionGuardada));
    }
  }, []);

  const login = async (username: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      if (username === "admin1" && password === "adminpass") {
        const sesion = { username: "admin1" };
        localStorage.setItem("SesionSaborea", JSON.stringify(sesion));
        setUser(sesion);
        return { success: true };
      } else {
        return {
          success: false,
          message: "Usuario o contraseña incorrectos (Demo)",
        };
      }
    } catch (error) {
      return { success: false, message: "Error al iniciar sesión" };
    }
  };

  const logout = () => {
    localStorage.removeItem("SesionSaborea");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
};
