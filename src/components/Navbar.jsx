import React from "react";
import "../styles/Dashboard.css";

function Navbar(){

    return(
        <div className="navbar">
            <h2>
                International Payments Portal
            </h2>

            <button onClick={()=>{
                localStorage.clear();
                window.location="/";
            }}
            >
                Logout
            </button>
        </div>
    )
}
export default Navbar;