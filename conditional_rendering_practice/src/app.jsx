import {useState} from "react";
import "./style.css";

function Login()
{
    const [loggedin,setloggedin] = useState(false);

    return(
        <div className="login-container">
        {loggedin ? <h1 className="welcome-text">Welcome</h1>:<h1 className="welcome-text">Please Login</h1>}

        <button className="login-button" onClick ={()=>setloggedin(!loggedin)}>
         {
             loggedin ? "Logout":"Login"
         }
        </button>
        </div>
    );
}

function App()
{
    return(
        <div>
            <Login/>
        </div>
    );
}

export default App;