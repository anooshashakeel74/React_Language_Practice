import {useState} from "react";
import {NavLink} from "react-router-dom";
import "./style.css";

function Header()
{
    const [productsubmenu,setproductsubmenu] = useState(false);
    const [servicessubmenu,setservicessubmenu] = useState(false);

    return(
        <div className="headerclass">
            <NavLink to="/">Home</NavLink>
            <div className="menu-item-wrapper">
                <button className="button" onClick={()=>setproductsubmenu(!productsubmenu)}>
                    Products
                </button>
                { productsubmenu && (
                    <div className="dropdown-menu">
                        <NavLink to="/laptop">Laptop</NavLink>
                        <NavLink to="/charger">Charger</NavLink>
                        <NavLink to="/phone">Phone</NavLink>
                        <NavLink to="/airpods">Airpods</NavLink>
                    </div>
                )}
            </div>
            <div className="menu-item-wrapper">
                <button className="button" onClick={()=>setservicessubmenu(!servicessubmenu)}>
                    Services
                </button>
                { servicessubmenu && (
                    <div className="dropdown-menu">
                        <NavLink to="/techsupport">Tech Support</NavLink>
                        <NavLink to="/warrantyprotection">Warranty Protection</NavLink>
                        <NavLink to="/returnpolicy">Return Policy</NavLink>
                    </div>
                )}
            </div>
            <NavLink to="about">About Us</NavLink>
        </div>
    );
}

function App()
{
    return(
        <div>
            <Header/>
        </div>
    );
}

export default App;