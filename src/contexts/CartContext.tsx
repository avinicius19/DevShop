import { createContext, useState, type ReactNode } from "react";
import type { PropsProducts } from '../pages/home'

interface CartContextProps {
    cart: CartProps[];
    cartAmount: number;
    addToCart: (newItem: PropsProducts) => void;
    removeItemCart: (product: CartProps) => void;
    total: string;
}

interface CartProps {
    id: number;
    title: string;
    description: string;
    price: number;
    cover: string;
    amount: number;
    total: number;
}

interface CartProviderData {
    children: ReactNode
}

export const CartContext = createContext({} as CartContextProps)

export const CartProvider = ({ children }: CartProviderData) => {

    const [cart, setCart] = useState<CartProps[]>([]);
    const [total, setTotal] = useState('');

    const addToCart = (newItem: PropsProducts) => {
        /* procura se o produto já existe no carrinho */
        const sameIndex = cart.findIndex(item => item.id === newItem.id)

        /* se encontrou, aumenta quantidade (-1 não existe, ou seja [0,1,2,3]) */
        if (sameIndex !== -1) {
            let cartList = cart;

            /* incrementa a quantidade ao clicar mais de uma vez */
            cartList[sameIndex].amount = cartList[sameIndex].amount + 1;
            /* multiplica quantidade x preço para gerar o total */
            cartList[sameIndex].total = cartList[sameIndex].amount * cartList[sameIndex].price;
            setCart(cartList)
            totalResultCart(cartList)
            return;
        }

        /* se não encontrou, cria um novo item */
        let data = {
            ...newItem,
            amount: 1,
            total: newItem.price
        }
        /* pega todos os itens que estão no carrinho e adiciona o data junto */
        setCart(products => [...products, data])
        totalResultCart([...cart, data])
    }

    const removeItemCart = (product: CartProps) => {
        const indexItem = cart.findIndex(item => item.id === product.id);
        /* remover apenas uma unidade */
        if (cart[indexItem]?.amount > 1) {

            let cartList = cart;
            cartList[indexItem].amount = cartList[indexItem].amount - 1;
            cartList[indexItem].total = cartList[indexItem].total - cartList[indexItem].price;
            setCart(cartList);
            totalResultCart(cartList)
            return;
        }
        
        /* filtra os itens diferentes do que foi clicado */
        const removeItem = cart.filter((item) => item.id !== product.id);
        setCart(removeItem);

        totalResultCart(removeItem)
        
    }

    /* calcula o total de dos preços */

    const totalResultCart = (items: CartProps[]) => {
        let myCart = items;

        let result = myCart.reduce((acc, item) => {
            return acc + item.total
        }, 0)

        const format = result.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
        setTotal(format);
    }

    return (
        <CartContext.Provider value={{ cart, cartAmount: cart.length, addToCart, removeItemCart, total }}> {/*usado para exportar para outros lugares*/}
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider;

