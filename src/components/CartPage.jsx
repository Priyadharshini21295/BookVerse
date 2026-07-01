import { useContext, useState } from "react";
import { CartContext } from "./CartProvider";
import { MyContext } from "../App";
import axios from "axios";


export const CartPage = () => {

    const [order, setOrder] = useState({})
    const { loggedUser, setLoggedUser } = useContext(MyContext);

    const { cart, clearCart, increaseQty, decreaseQty, removeFromCart, totalPrice } = useContext(CartContext);

   async function placeOrder(){        
        
        const purchased = {
            "username" : loggedUser.username,
            "purchasedItems": cart
        }
        console.log(purchased);
        
        try {
        for (let item of cart) {
            const updatedBook = {
                ...item,
                stockCount: item.stockCount - item.qty
            };

            await axios.put(`http://localhost:5000/books/${item.id}`, updatedBook);
        }        

        const res = await axios.post('http://localhost:5000/orders', purchased)
        console.log(res.data);        

        clearCart()
        alert("Order placed successfully");

    } catch (error) {
        console.log(error);
    }
        
    }

    return <>
      <div className="w-75 container">
          <table className="table table-striped ">
            <thead>
                <tr>
                    <th>Sno</th>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Sub total</th>
                </tr>
            </thead>
            <tbody>
                {
                    cart.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index+1}</td>
                            <td>{item.bookName}</td>
                            <td>₹{item.price}</td>
                            <td>                                
                                <button onClick={() => decreaseQty(item.id)} className="mx-2">-</button>
                                {item.qty }
                                <button onClick={() => increaseQty(item.id)} className="mx-2">+</button>                                
                                <button onClick={() => removeFromCart(item.id)} className="mx-3">Remove</button>
                            </td>          
                            <td>{item.price * item.qty}</td>                  
                        </tr>
                    ))
                }
                </tbody>
                          
        </table>
        <h3 style={{textAlign:"right"}}>Total : ₹{totalPrice}</h3>
        {
            cart.length>0 && <button className="w-100 btn btn-info" onClick={placeOrder}>Place Order</button>
        }
      </div>
      
    </>    
}