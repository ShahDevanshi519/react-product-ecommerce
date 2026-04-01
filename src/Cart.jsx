import React,{useState,useEffect} from 'react';
function Cart(){
    const [data,setData] = useState([]);

    useEffect(() => {
        const fetchData = JSON.parse(localStorage.getItem("Cart")) || [];
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setData(fetchData);
    },[])

    const handleDelete = (id) => {
        const confirmation = window.confirm("Are You Sure You Want To Delete This Product?");

        if(!confirmation){
            return;
        }

        const alldata = data.filter((_,index) => index !== id);
        localStorage.setItem("Cart",JSON.stringify(alldata));
        setData(alldata);
    }

    return(<>
        <h1>Cart Page!</h1>
        <table border={1} className='product-table'>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
        {data.map((val,key) => {
            return(<tr key={key}>
                <td><img src={val.images[0]} width={100} height={100}/></td>
                <td>{val.title}</td>
                <td>{val.category}</td>
                <td>{val.price}</td>
                <td><button type="button" onClick={() => handleDelete(key)}>Delete</button></td>
            </tr>)
        })}
        </tbody>
        </table>
    </>)
}

export default Cart