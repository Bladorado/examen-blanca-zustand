

export default function Producto({ prodData }) {

    
    return (
        <div className="border flex flex-col justify-center p-2">
            <h1 className="font-bold text-2xl">Producto Especial</h1>
            <img
                src={prodData.image}
                alt={prodData.title}
                className="w-full h-40 object-contain p-2"
            />

            <h1 className="font-bold mb-3">{prodData.title}</h1>
            <p className="">{prodData.description}</p>

            <button className="p-2 border hover:bg-blue-200">Ver Detalles</button>

        </div>


    )
}