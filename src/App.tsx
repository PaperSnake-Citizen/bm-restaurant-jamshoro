import Menu from "./components/Menu"
import DealsGrid from "./components/DealsGrid"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Review from "./components/Review"
import Footer from "./components/Footer"
import CartDrawer from "./components/CartDrawer"
import { CartProvider } from "./components/CartContext"


function App() {

  return (
    <CartProvider>
      <main>
        <Header />
        <Hero />
        <DealsGrid />
        <Menu />
        <Review />
        <Footer />
        <CartDrawer />
      </main>
    </CartProvider>
  )
}

export default App
