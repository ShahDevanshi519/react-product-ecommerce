import React,{useState,useEffect} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Product(){
    const [data,setData] = useState([]);
    const [search,setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("https://dummyjson.com/products")
        .then((res) => {
            console.log(res.data.products);
            setData(res.data.products);
        }).catch(() => console.log("error"))
    },[])

    const handleCart = (val) => {
        const fetchData = JSON.parse(localStorage.getItem("Cart")) || [];

        const updateData = [...fetchData,val];

        localStorage.setItem("Cart",JSON.stringify(updateData));
        alert("Product Addedd Successfully!");
        navigate('/cart');
    }

     const filteredData = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return(<>
        <div className='container'>
        <h1>Product Page!</h1>
        <input type="search" placeholder='search here...' value={search} onChange={(e) => setSearch(e.target.value)}></input><br/><br/>
        <div className='productgrid'>
        {filteredData.map((val,key) => {
            return(<div className='card' key={key}>
                <img src={val.images[0]} height={200} width={200}></img>
                <h3>{val.title}</h3>
                <h5>{val.category}</h5>
                <p>{val.price}</p>
                <button type="button" onClick={() => handleCart(val)}>Add To Cart</button>
            </div>)
        })}
        </div>
        </div>
    </>)
}

export default Product