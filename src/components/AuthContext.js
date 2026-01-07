import { useState,createContext } from "react";
export const AuthContext=createContext();
export const AuthProvider=({children})=>{
    const [valid,setValid]=useState(false);
    const[user,setUser]=useState("");
    const login=(name)=>{
        setUser(name);
        setValid(true);
    };
    const logout=()=>{
        setUser("");
        setValid(true);
    }
    return(
        <AuthContext.Provider value={{valid,user,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
};
export default AuthContext;