import { useContext } from "react"
import AuthContext from "./AuthContext"
import { useNavigate } from "react-router-dom";
import { Button, Navbar } from "react-bootstrap";

const Logout=()=>{
    const{user,logout}=useContext(AuthContext);
    const navigate=useNavigate();

    const handleLogout=()=>{
        logout();
        navigate("/login");
    };

    return(
        <Navbar bg="dark" variant="dark" className="px-4">
            <Navbar.Brand>Dashboard</Navbar.Brand>
            <Navbar.Collapse className="justify-content-end">
                <Navbar.Text className="me-3">
                    Signed in as <strong> {user}</strong>
                </Navbar.Text>
                <Button variant="outline-danger" onClick={handleLogout}>
                    Logout
                </Button>
            </Navbar.Collapse>
        </Navbar>
    );
};
export default Logout;