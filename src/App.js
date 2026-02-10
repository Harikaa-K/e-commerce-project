// import {Component} from 'react'
// import {Route, Switch, Redirect} from 'react-router-dom'

// import LoginForm from './components/LoginForm'
// import Home from './components/Home'
// import Products from './components/Products'
// import ProductItemDetails from './components/ProductItemDetails'
// import Cart from './components/Cart'
// import NotFound from './components/NotFound'
// import ProtectedRoute from './components/ProtectedRoute'
// import CartContext from './context/CartContext'

// import './App.css'

// class App extends Component {
//   state = {
//     cartList: [],
//   }

//   //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item

//   addCartItem = product => {
//     this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
//     //   TODO: Update the code here to implement addCartItem
//   }

//   render() {
//     const {cartList} = this.state

//     return (
//       <CartContext.Provider
//         value={{
//           cartList,
//           addCartItem: this.addCartItem,
//           removeCartItem: this.removeCartItem,
//         }}
//       >
//         <Switch>
//           <Route exact path="/login" component={LoginForm} />
//           <ProtectedRoute exact path="/" component={Home} />
//           <ProtectedRoute exact path="/products" component={Products} />
//           <ProtectedRoute
//             exact
//             path="/products/:id"
//             component={ProductItemDetails}
//           />
//           <ProtectedRoute exact path="/cart" component={Cart} />
//           <Route path="/not-found" component={NotFound} />
//           <Redirect to="not-found" />
//         </Switch>
//       </CartContext.Provider>
//     )
//   }
// }

// export default App
import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  /* ======================
        REMOVE ALL ITEMS
     ====================== */
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  /* ======================
        REMOVE ONE ITEM
     ====================== */
  removeCartItem = id => {
    this.setState(prev => ({
      cartList: prev.cartList.filter(each => each.id !== id),
    }))
  }

  /* ======================
     INCREMENT QUANTITY
     ====================== */
  incrementCartItemQuantity = id => {
    this.setState(prev => ({
      cartList: prev.cartList.map(each =>
        each.id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    }))
  }

  /* ======================
     DECREMENT QUANTITY
     ====================== */
  decrementCartItemQuantity = id => {
    this.setState(prev => ({
      cartList: prev.cartList
        .map(each =>
          each.id === id ? {...each, quantity: each.quantity - 1} : each,
        )
        .filter(each => each.quantity > 0), // remove item if quantity becomes 0
    }))
  }

  /* ======================
          ADD ITEM
     ====================== */
  addCartItem = product => {
    this.setState(prevState => {
      const {cartList} = prevState
      const existingProduct = cartList.find(each => each.id === product.id)

      if (existingProduct) {
        // If product exists → increase quantity
        return {
          cartList: cartList.map(each =>
            each.id === product.id
              ? {...each, quantity: each.quantity + product.quantity}
              : each,
          ),
        }
      }

      // New product → add it
      return {cartList: [...cartList, product]}
    })
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
