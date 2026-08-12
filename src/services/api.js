export async function buscarUsuarios() {
    const url = 'https://dummyjson.com/users?limit=0'

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`Status da resposta: ${response.status}`)
    }

    const result = await response.json()

    return result.users

}

export async function buscarUsuarioPorId(id) {
    const url = `https://dummyjson.com/users/${id}`

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`Status da resposta: ${response.status}`)
    }

    return response.json()
}