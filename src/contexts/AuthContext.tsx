import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface AuthContextType {
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
    loginAsGuest: () => void;
    userType: 'user' | 'guest' | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [userType, setUserType] = useState<'user' | 'guest' | null>(null);

    useEffect(() => {
        const storedAuth = localStorage.getItem("isAuthenticated");
        const storedUserType = localStorage.getItem("userType") as 'user' | 'guest' | null;

        if (storedAuth === "true") {
            setIsAuthenticated(true);
            setUserType(storedUserType);
        }
    }, []);

    const login = () => {
        setIsAuthenticated(true);
        setUserType('user');
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("userType", "user");
    };

    const loginAsGuest = () => {
        setIsAuthenticated(true);
        setUserType('guest');
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("userType", "guest");
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUserType(null);
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("userType");
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, loginAsGuest, userType }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
