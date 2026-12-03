import React from "react";
import { useNavigate } from "react-router-dom";

function Admin() {

    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    }

    return (
        <div style={{
            textAlign: "center",
            padding: "50px"
        }}>

            <h1>Welcome to Admin Dashboard</h1>

            <p>You are successfully logged in!</p>

            <h3>Admin Panel</h3>

            <div>
                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>

        </div>
    );
}

export default Admin;