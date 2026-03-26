import {useDispatch} from "react-redux"
import { addToCart} from "./cartSlice"

function Product (){
    const dispatch = useDispatch()

    const product = {
        id : 1, 
        name : "Bike",
        price : 50000
    }

    return(
        <div>
            <h2>{product.name}</h2>
            <p key={product.id}>{product.price}</p>
            <button onClick={()=>dispatch(addToCart(product))}>Add to cart</button>
        </div>
    )
}

export default Product