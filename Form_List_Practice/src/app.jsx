import {useState} from "react";
import "./style.css";

function Fruitlist()
{
    const [fruit,setfruit] = useState(["Apple","Banana","Pineapple"]);
    const [newfruit,setnewfruit] = useState("");

    function addfruit(e)
    {
        console.log(e.target.value);

        if(newfruit === "" || fruit.some(fruit=>fruit.toLowerCase() === newfruit.toLowerCase()))
           return;

        setfruit([...fruit,newfruit]);

    }
    return(
        <div className="fruit-container">
        <input className= "input-box"
           type="string"
           placeholder="Write Fruit Name"
           value={newfruit}
           onChange ={(e)=>setnewfruit(e.target.value)}
        />
        <button className="addfruit" onClick={addfruit}>
             Add
        </button>

        {fruit.map((fruit,index)=>(
            <p className="fruitlist" key={index}>{fruit}</p>
        ))}
        </div>
    );
}

function App()
{
    return(
        <div>
            <Fruitlist/>
        </div>
    );
}

export default App;