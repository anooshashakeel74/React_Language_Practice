import {useState} from "react";
import "./style.css";

function Message()
{
    const [message,setmessage] = useState(false);

    return(
        <div className="message-container">

        { message && <h1 className="show-message"> This message is visible</h1>}

        <button className="message" onClick ={()=>setmessage(!message)}>
         {
             message ? "Hide Message":"Show Message"
         }
        </button>
        </div>
    );
}

function App()
{
    return(
        <div>
            <Message/>
        </div>
    );
}

export default App;