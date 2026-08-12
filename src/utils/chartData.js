const ROTULOS_GENERO = {
    female: 'Mulheres',
    male: 'Homens',
}

function traduzirGenero(genero) {
    return ROTULOS_GENERO[genero] ?? genero
}

export function criarDadosPorGenero(usuarios) {
    const contagem = usuarios.reduce((resultado, usuario) => {
        const genero = usuario.gender
        resultado[genero] = (resultado[genero] ?? 0) + 1

        return resultado
    }, {})

    return Object.entries(contagem).map(([genero, quantidade]) => ({
        nome: traduzirGenero(genero),
        quantidade,
    }))
}

export function criarDadosPorEmpresa(usuarios) {
    const contagem = usuarios.reduce((resultado, usuario) => {
        const empresa = usuario.company.name
        resultado[empresa] = (resultado[empresa] ?? 0) + 1

        return resultado
    }, {})

    return Object.entries(contagem)
        .map(([empresa, quantidade]) => ({ empresa, quantidade }))
        .sort((empresaA, empresaB) => {
            return empresaB.quantidade - empresaA.quantidade ||
                empresaA.empresa.localeCompare(empresaB.empresa)
        })
}

export function criarMediaIdadePorGenero(usuarios) {
    const totais = usuarios.reduce((resultado, usuario) => {
        const genero = usuario.gender

        if (!resultado[genero]) {
            resultado[genero] = { soma: 0, quantidade: 0 }
        }

        resultado[genero].soma += usuario.age
        resultado[genero].quantidade += 1

        return resultado
    }, {})

    return Object.entries(totais).map(([genero, valores]) => ({
        nome: traduzirGenero(genero),
        media: Number((valores.soma / valores.quantidade).toFixed(1)),
    }))
}
