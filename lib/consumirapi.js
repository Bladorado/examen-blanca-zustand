export async function ConsumirApi() {
  try {
    const res = await fetch("https://fakestoreapi.com/products",);
    const data = await res.json();
     return data

    } catch (error){
      console.error(error)
    }
 
}

