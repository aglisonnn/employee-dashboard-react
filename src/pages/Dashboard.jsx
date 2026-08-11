import { useEffect, useState } from "react"
import { buscarUsuarios } from "../services/api"
import '../Dashboard.css'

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
        <main className="dashboard">
            <h1>Dashboard</h1>
            <section className="resumo" aria-labelledby="resumo-titulo">
                <h2 id="resumo-titulo">Resumo dos usuários</h2>
                <div className="indicadores-grid">
                    <article className="indicador-card">
                        <span>Total de usuários</span>
                        <strong>{totalUsuarios}</strong>
                    </article>
                    <article className="indicador-card">
                        <span>Total de Homens</span>
                        <strong>{totalHomens}</strong>
                    </article>
                    <article className="indicador-card">
                        <span>Total de Mulheres</span>
                        <strong>{totalMulheres}</strong>
                    </article>
                    <article className="indicador-card">
                        <span>Média das idades</span>
                        <strong>{mediaIdades.toFixed(1)}</strong>
                    </article>
                    <article className="indicador-card">
                        <span>Mais velho</span>
                        {usuarioMaisVelho && (
                            <strong>
                                {usuarioMaisVelho.firstName} — {usuarioMaisVelho.age} anos
                            </strong>
                        )}
                    </article>

                    <article className="indicador-card">
                        <span>Mais jovem</span>
                        {usuarioMaisJovem && (
                            <strong>{usuarioMaisJovem.firstName} — {usuarioMaisJovem.age} anos</strong>
                        )}
                    </article>
                </div>
            </section>

            <section className="usuarios-section" aria-labelledby="usuarios-titulo">
                <div className="tabela-container">
                    <table className="tabela-usuarios">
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
                                    <td >{nomeCompleto}</td>
                                    <td >{usuario.username}</td>
                                    <td >{usuario.email}</td>
                                    <td >{usuario.phone}</td>
                                    <td >{usuario.company.name}</td>
                                    <td >{usuario.company.title}</td>
                                    <td >{usuario.address.city}</td>
                                    <td >{usuario.address.state}</td>
                                    <td >{usuario.gender}</td>
                                    <td >{usuario.age}</td>
                                </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    )
}

export default Dashboard