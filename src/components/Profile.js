import { useContext } from "react";
import AuthContext from "./AuthContext";
const Profile=()=>{
    const {user}=useContext(AuthContext);
    return(
        <div>
            <h3>Profile</h3>
            <p>Welcome , {user}</p>
        </div>
    );
};
export default Profile;