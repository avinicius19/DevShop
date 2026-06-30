import { Link, useLocation } from "react-router-dom"
import { BsCartPlus } from "react-icons/bs"
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";
import type { PropsProducts } from "../home";
import toast from "react-hot-toast"


const Details = () => {
  const { state: product } = useLocation();

  const { addToCart } = useContext(CartContext)

  const handleProduct = (product: PropsProducts) => {
    toast.success('Produto adicionado no carrinho!')
    addToCart(product);
  }

  return (
    <main className="w-full max-w-7xl px-4 mx-auto my-6 flex flex-col lg:flex-row">
      <img className="flex-1 w-full max-h-72 object-contain" src={product.cover} alt={product.title} />
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
        <p>{product.description}</p>
        <div className="flex gap-3  items-center mt-3">
          <strong className="text-zinc-700/90" >{product.price.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}</strong>
          <Link to='/cart'><button onClick={() => handleProduct(product)} className="bg-zinc-900 p-1 rounded" ><BsCartPlus size={20} color="#FFF" /></button></Link>
        </div>
      </div>
    </main>
  )
}

export default Details