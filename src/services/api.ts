import axios from 'axios';

/* json-server --watch db.json */
export const api = axios.create({
    baseURL: 'http://localhost:3000'
})

/* 
clicar no item selecionado, e aparecer foto titulo descrição, preço e carrinho de compra
ao clicar para comprar, ele redireciona para o carrinho, e acrescenta o preço no total
useNavigate()
*/