import { useContext } from "react";
import { Container,Row,Col,Nav } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import AuthContext from "./AuthContext";
import { Link } from "react-router-dom";
import Logout from "./Logout";
const Dashboard=()=>{
    const {user}=useContext(AuthContext);
    return(
        <>
        <Logout />
        <Container fluid>
            <Row>
                <Col md={3} className="bg-light vh-100 p-3">
                <h4>Dashboard</h4>
                <p><strong>User: {user}</strong></p>
                <Nav className="flex-column">
                    <Nav.Link as={Link} to="/dashboard/profile">Profile</Nav.Link>
                    <Nav.Link as={Link} to="/dashboard/settings">Settings</Nav.Link>
                </Nav>
                </Col>

                <Col md={9} className="p-4">
                <Outlet />
                </Col>
            </Row>
        </Container>
        </>
    );
};
export default Dashboard;