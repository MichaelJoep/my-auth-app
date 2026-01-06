import React, {createContext, useContext, useState} from "react";


interface AuthContextType {
    user: string | null;
    login: (email: string, password: string) => boolean;
    signup: (fullName: string, email: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    const [user, setUser] = useState<string | null>(null);

    const login = (email: string, password: string) => {
        if(email === "test@example.com" && password === "Password123!") {
            setUser(email);
            return true;
        }
        return false;
    };

    const signup = (fullName: string, email: string, password: string) => {
        setUser(email);
        return true;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{user, login, signup, logout}}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if(!ctx) throw new Error("Authcontext missing");
    return ctx;
}