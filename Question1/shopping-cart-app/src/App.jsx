import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem } from './cartSlice'

function App() {
  const dispatch = useDispatch()
  const { items, total } = useSelector(state => state.cart)

  const products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Phone', price: 20000 },
    { id: 3, name: 'Headphones', price: 2000 }
  ]

  return (
    <div style={{ padding: 20 }}>
      <h1>Shopping Cart</h1>

      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id} style={{ marginBottom: 10 }}>
          {product.name} - ₹{product.price}
          <button
            style={{ marginLeft: 10 }}
            onClick={() => dispatch(addItem(product))}
          >
            Add to Cart
          </button>
        </div>
      ))}

      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              {item.name} - ₹{item.price}
              <button
                style={{ marginLeft: 10 }}
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>Total: ₹{total}</h3>
    </div>
  )
}

export default App
