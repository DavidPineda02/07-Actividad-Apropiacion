// export const procesarPedido = (pedido, ...extras) => {
//     return {
//         cliente: pedido.cliente,
//         producto: pedido.producto,
//         cantidad: pedido.cantidad,
//         extras: extras
//     }

//     const { cliente, producto, cantidad } = pedido;

//     return {
//         cliente,
//         producto,
//         cantidad,
//         extras
//     };

//     return {
//         ...pedido,
//         extras
//     }
// };

export const procesarPedido = (pedido, ...extras) => ({...pedido, extras});