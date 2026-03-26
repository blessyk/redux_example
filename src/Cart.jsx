import { useSelector, useDispatch } from "react-redux"
import { removeFromCart } from "./cartSlice"

export default function Cart() {
    const items = useSelector(state=>state.cart.items)
    const dispatch = useDispatch()
  return (
    <div>
        <h2>Cart Items</h2>
        {items.length === 0 ?(
            <p>No items in cart</p>):
            (
                items.map(item=>(
                    <div key = {item.id}><p>{item.name}-{item.price}</p>
                    <button onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>
                    </div>
                ))
            )}
    </div>
  )
}
