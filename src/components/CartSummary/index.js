import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalCost = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )

      const itemsCount = cartList.reduce((acc, item) => acc + item.quantity, 0)

      return (
        <div className="cart-summary">
          <h1 className="order-total">Order Total</h1>
          <p className="total-amount">Rs {totalCost}/-</p>

          {/* IMPORTANT FIX — NOT JUST "3" */}
          <p className="total-items">{itemsCount} Items in cart</p>

          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
