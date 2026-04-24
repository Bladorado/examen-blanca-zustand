import { ConsumirApi } from "@/lib/consumirapi"
import Producto from "./Producto"




export default async function ListProductos() {

  const productos = await ConsumirApi()
  console.log(productos)

    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full px-2">

            {
                productos.map(p => <Producto key={p.id} prodData={p} />)
            }
        </section>
    )
}