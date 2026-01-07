import { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "./AuthContext";
 const ProtectedRoute=({children})=>{
    const{valid}=useContext(AuthContext);
    if(!valid){
        return <Navigate to="/login" replace />;
    }
    return children;
 }
 export default ProtectedRoute;