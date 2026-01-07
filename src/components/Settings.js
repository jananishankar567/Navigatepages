import { useContext } from "react";
import AuthContext from "./AuthContext";
const Settings=()=>{
    const {user}=useContext(AuthContext);
    return(
        <div>
            <h3>Settings</h3>
            <p>Account settings for {user}</p>
        </div>
    );
};
export default Settings;
