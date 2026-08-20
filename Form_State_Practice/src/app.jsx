import {useState} from "react";
import "./style.css";

function Productform()
{
    const [product,setproduct] = useState("");
    const [price,setprice] = useState("");
    const [category,setcategory] = useState("");
    const [result,setresult] = useState([]);

    function handlesubmit(e)
    {
        e.preventDefault();
        console.log(e.target.value);

        if(product === "" || price === "" || category === "" )
        {
            return;
        }
        setresult([...result,{
            product:product,
            price:price,
            category:category}
        ])

        setproduct("");
        setprice("");
        setcategory("");
    }
    return(
        <div className ="container">
            <div className ="form-section">
                <form onSubmit={handlesubmit}>
                <input
                type="string"
                placeholder="Enter Product Name"
                value={product}
                onChange={(e)=>setproduct(e.target.value)}
                />
                <input
                type="float"
                placeholder="Enter Price"
                value={price}
                onChange={(e)=>setprice(e.target.value)}
                />
                <input
                type="string"
                placeholder="Enter Category"
                value={category}
                onChange={(e)=>setcategory(e.target.value)}
                />
                <button type="submit"> Submit </button>
                </form>
            </div>

            <div className="result-section">
                {result.map((item,index)=>(
                    <div className="product-Class" key= {index}>
                        <p> Product  : {item.product}</p>
                        <p> Price    : {item.price}</p>
                        <p> Category : {item.category}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function App()
{
    return(
        <div>
            <Productform/>
        </div>
    );
}

export default App;