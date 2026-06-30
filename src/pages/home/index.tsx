import { useContext, useEffect, useState } from "react"
import { api } from "../../services/api"
import { BsCartPlus } from "react-icons/bs"
import { CartContext } from "../../contexts/CartContext"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"



/* todos os objetos armazenados dentro do array products devem possuir as propriedades e os tipos definidos pela interface PropProducts */
export interface PropsProducts {
    id: number,
    title: string,
    description: string,
    price: number,
    cover: string
}

const Home = () => {

    const { addToCart } = useContext(CartContext)

    /* products é um array de objetos do tipo PropProducts */
    const [products, setProducts] = useState<PropsProducts[]>([]);

    useEffect(() => {
        async function getData() {
            const response = await api.get('/products');
            setProducts(response.data)
        }
        getData();
    }, [])

    /* o product contem as propriedades do PropsProducts */
    const getProduct = (product: PropsProducts) => {
        toast.success('Produto adicionado no carrinho!')
        addToCart(product);
        /* console.log(product) */
    }

    const navigate = useNavigate()

    return (
        <div>
            <main className="w-full max-w-7xl px-4 mx-auto">
                <h1 className="font-bold text-2xl mb-4 mt-10 text-center">Produtos em alta</h1>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">

                    {products.map((product) => (
                        <section className="w-full" key={product.id}>
                            <img onClick={() => navigate(`/item/:${product.id}`, {
                                state: product
                            })} src={product.cover} alt={product.title} className="w-full rounded max-h-70 mb-2" />
                            <p className="font-medium mt-1 mb-2" >{product.title}</p>
                            <div className="flex gap-3  items-center" >
                                <strong className="text-zinc-700/90" >{product.price.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}</strong>
                                <button className="bg-zinc-900 p-1 rounded" onClick={() => getProduct(product)}><BsCartPlus size={20} color="#FFF" /></button>
                            </div>
                        </section>
                    ))}

                </div>
            </main>
        </div>
    )
}

export default Home