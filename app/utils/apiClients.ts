import axios from 'axios';
import { Catalogurl } from './constants';

console.log("Catalog URL:", Catalogurl); 
export const productapi = axios.create({
  baseURL: `${Catalogurl}/Product`,
   headers: {
    "Content-Type": "application/json"
  }
});