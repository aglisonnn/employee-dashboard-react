import { useEffect, useState } from "react"
import { buscarUsuarios } from "../services/api"

function Dashboard() {

    const [usuarios, setUsuarios] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function carregarUsuarios() {
            try {
                const resultado = await buscarUsuarios()
                setUsuarios(resultado)
            } catch (error) {
                setError('Não foi possível carregar os usuários.')
                console.error('Erro ao buscar os dados:', error)
            } finally {
                setCarregando(false)
            }
        }

        carregarUsuarios()
    }, [])

    if (carregando) {
        return <p>Carregando usuários...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    const totalUsuarios = usuarios.length

    const totalHomens = usuarios.filter((usuario) => {
        return usuario.gender === 'male'
    }).length

    const totalMulheres = usuarios.filter((usuario) => {
        return usuario.gender === 'female'
    }).length

    const somaIdades = usuarios.reduce((soma, usuario) => {
        return soma + usuario.age
    }, 0)

    const mediaIdades = usuarios.length > 0 ? somaIdades / usuarios.length : 0

    const usuarioMaisVelho = usuarios.reduce((maisVelho, usuarioAtual) => {
        if (!maisVelho || usuarioAtual.age > maisVelho.age) {
            return usuarioAtual
        }

        return maisVelho
    }, null)

    const usuarioMaisJovem = usuarios.reduce((maisJovem, usuarioAtual) => {
        if (!maisJovem || usuarioAtual.age < maisJovem.age) {
            return usuarioAtual
        }

        return maisJovem
    }, null)

    const colunas = [
    'Foto',
    'Nome Completo',
    'Username',
    'Email',
    'Telefone',
    'Empresa',
    'Cargo',
    'Cidade',
    'Estado',
    'Sexo',
    'Idade',
]

    return (
        <main>
            <h1>Dashboard</h1>
            <section><p>Total de usuários: {totalUsuarios}</p></section>
            <section><p>Total de homens: {totalHomens}</p></section>
            <section><p>Total de Mulheres: {totalMulheres}</p></section>
            <section><p>Média das idades: {mediaIdades.toFixed(1)}</p></section>
            <section>{usuarioMaisVelho && (
                <p>
                    Mais velho: {usuarioMaisVelho.firstName} — {usuarioMaisVelho.age} anos
                </p>
            )}
            </section>
            <section>{usuarioMaisJovem && (
                <p>
                    Mais jovem: {usuarioMaisJovem.firstName} — {usuarioMaisJovem.age} anos
                </p>
            )}
            </section>
            <table>
                <thead>
                    <tr>
                        {colunas.map((coluna) => (
                            <th key={coluna} scope="col">
                                {coluna}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {usuarios.map((usuario) => {

                        const nomeCompleto = `${usuario.firstName} ${usuario.lastName}`

                        return (<tr key={usuario.id}>
                            <td>
                                <img
                                    src={usuario.image}
                                    alt={`Foto de ${usuario.firstName} ${usuario.lastName}`}
                                    width="50"
                                    height="50"
                                />
                            </td>
                            <td>{nomeCompleto}</td>
                            <td>{usuario.username}</td>
                            <td>{usuario.email}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.phone}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.company.name}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.company.title}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.address.city}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.address.state}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.gender}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>{usuario.age}</td>
                        </tr>
                        )
                    })}
                </tbody>
            </table>
        </main>
    )
}

export default Dashboard