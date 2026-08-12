export function esconderCartao(numero) {
    const ultimosQuatro = String(numero).slice(-4)

    return `**** **** **** ${ultimosQuatro}`
}