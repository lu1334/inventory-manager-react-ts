import type { Product } from "../types/inventory"

export const totalCalculator = (arr:Product[])=>{
      return arr.reduce((a,b)=>{ 
        const subTotal = b.price * b.quantity
        return a + subTotal

      },0)
    
}