import axios from 'axios';
import { Catalogurl,Carturl} from './constants';

console.log("Catalog URL:", Catalogurl); 
console.log("Cart URL:", Carturl); 

export const productapi = axios.create({
  baseURL: `${Catalogurl}/Product`,
   headers: {
    "Content-Type": "application/json"
  }
});

export const cartapi = axios.create({
  baseURL: `${Carturl}/Cart`,
  withCredentials: true,
   headers: {
    "Content-Type": "application/json"
  }
});