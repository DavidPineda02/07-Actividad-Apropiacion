export const ejercicio1 = () =>{
    const miPedido = {
        cliente: "David",
        producto: "Celular iPhone 17 Pro Max",
        cantidad: 2
    };

    const pedidoFinal = procesarPedido(miPedido, "2 TB Almacenamiento", "Color Dark Blue", "Envío Express");
    console.log(pedidoFinal);
};