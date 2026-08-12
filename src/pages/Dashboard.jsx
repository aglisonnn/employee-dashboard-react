import { useEffect, useState } from "react"
import { buscarUsuarios } from "../services/api"
import { Link, useNavigate } from "react-router"
import GraficosUsuarios from "../components/GraficosUsuarios"
import '../Dashboard.css'

function Dashboard() {

    const [usuarios, setUsuarios] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [error, setError] = useState('')
    const [busca, setBusca] = useState('')
    const [genero, setGenero] = useState('')
    const [idadeMinima, setIdadeMinima] = useState('')
    const [idadeMaxima, setIdadeMaxima] = useState('')
    const [empresaSelecionada, setEmpresaSelecionada] = useState('')
    const [estadoSelecionado, setEstadoSelecionado] = useState('')
    const [campoOrdenacao, setCampoOrdenacao] = useState('nome')
    const [direcaoOrdenacao, setDirecaoOrdenacao] = useState('asc')
    const [paginaAtual, setPaginaAtual] = useState(1)
    const navigate = useNavigate()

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
        return (
            <main
                className="carregamento-pagina"
                aria-live="polite"
                aria-busy="true"
            >
                <section className="carregamento-card">
                    <span
                        className="carregamento-spinner"
                        aria-hidden="true"
                    />
                    <h1>Carregando usuários</h1>
                    <p>Aguarde enquanto buscamos os dados do dashboard.</p>
                </section>
            </main>
        )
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

    const itensPorPagina = 10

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

    const empresas = [
        ...new Set(usuarios.map((usuario) => usuario.company.name)),
    ].sort((empresaA, empresaB) => empresaA.localeCompare(empresaB))

    const estados = [
        ...new Set(usuarios.map((usuario) => usuario.address.state)),
    ].sort((estadoA, estadoB) => estadoA.localeCompare(estadoB))

    const termoBusca = busca.trim().toLowerCase()

    const usuariosFiltrados = usuarios.filter((usuario) => {

        const nomeCompleto =
            `${usuario.firstName} ${usuario.lastName}`.toLowerCase()

        const email = usuario.email.toLowerCase()

        const empresa = usuario.company.name.toLowerCase()

        const correspondeBusca =
            nomeCompleto.includes(termoBusca) ||
            email.includes(termoBusca) ||
            empresa.includes(termoBusca)

        const correspondeGenero =
            genero === '' || usuario.gender === genero

        const correspondeMinima =
            idadeMinima === '' || usuario.age >= Number(idadeMinima)

        const correspondeMaxima =
            idadeMaxima === '' || usuario.age <= Number(idadeMaxima)

        const correspondeEmpresa =
            empresaSelecionada === '' ||
            usuario.company.name === empresaSelecionada

        const correspondeEstado =
            estadoSelecionado === '' ||
            usuario.address.state === estadoSelecionado

        return (
            correspondeBusca &&
            correspondeGenero &&
            correspondeMinima &&
            correspondeMaxima &&
            correspondeEmpresa &&
            correspondeEstado
        )
    })

    const usuariosOrdenados = [...usuariosFiltrados].sort(
        (usuarioA, usuarioB) => {
            let valorA
            let valorB

            if (campoOrdenacao === 'nome') {
                valorA = `${usuarioA.firstName} ${usuarioA.lastName}`
                valorB = `${usuarioB.firstName} ${usuarioB.lastName}`
            } else if (campoOrdenacao === 'idade') {
                valorA = usuarioA.age
                valorB = usuarioB.age
            } else if (campoOrdenacao === 'empresa') {
                valorA = usuarioA.company.name
                valorB = usuarioB.company.name
            } else {
                valorA = usuarioA.address.city
                valorB = usuarioB.address.city
            }

            let comparacao

            if (typeof valorA === 'string') {
                comparacao = valorA.localeCompare(valorB)
            } else {
                comparacao = valorA - valorB
            }

            return direcaoOrdenacao === 'asc'
                ? comparacao
                : -comparacao
        }
    )

    const totalPaginas = Math.max(
        1,
        Math.ceil(usuariosOrdenados.length / itensPorPagina)
    )

    const indiceInicial = (paginaAtual - 1) * itensPorPagina
    const indiceFinal = indiceInicial + itensPorPagina

    const usuariosPaginados = usuariosOrdenados.slice(
        indiceInicial,
        indiceFinal
    )

    return (
        <main className="dashboard">
            <header className="dashboard-cabecalho">
                <h1>Dashboard</h1>
                <Link className="dashboard-voltar" to="/">
                    ← Voltar ao login
                </Link>
            </header>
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

            <GraficosUsuarios usuarios={usuarios} />

            <section className="controles" aria-labelledby="controles-titulo">
                <h2 id="controles-titulo">Pesquisar e filtrar</h2>

                <div className="controles-grid">
                    <div className="controle-campo controle-busca">
                        <label htmlFor="busca">Pesquisar usuários</label>
                        <input
                            id="busca"
                            type="search"
                            value={busca}
                            onChange={(event) => {
                                setBusca(event.target.value)
                                setPaginaAtual(1)
                            }}
                            placeholder="Nome, e-mail ou empresa"
                        />
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="genero">Gênero</label>
                        <select
                            id="genero"
                            value={genero}
                            onChange={(event) => {
                                setGenero(event.target.value)
                                setPaginaAtual(1)
                            }}
                        >
                            <option value="">Todos</option>
                            <option value="male">Homens</option>
                            <option value="female">Mulheres</option>
                        </select>
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="idade-minima">Idade mínima</label>
                        <input
                            id="idade-minima"
                            type="number"
                            min="0"
                            value={idadeMinima}
                            onChange={(event) => {
                                setIdadeMinima(event.target.value)
                                setPaginaAtual(1)
                            }}
                        />
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="idade-maxima">Idade máxima</label>
                        <input
                            id="idade-maxima"
                            type="number"
                            min="0"
                            value={idadeMaxima}
                            onChange={(event) => {
                                setIdadeMaxima(event.target.value)
                                setPaginaAtual(1)
                            }}
                        />
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="empresa">Empresa</label>
                        <select
                            id="empresa"
                            value={empresaSelecionada}
                            onChange={(event) => {
                                setEmpresaSelecionada(event.target.value)
                                setPaginaAtual(1)
                            }}
                        >
                            <option value="">Todas</option>
                            {empresas.map((empresa) => (
                                <option key={empresa} value={empresa}>
                                    {empresa}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="estado">Estado</label>
                        <select
                            id="estado"
                            value={estadoSelecionado}
                            onChange={(event) => {
                                setEstadoSelecionado(event.target.value)
                                setPaginaAtual(1)
                            }}
                        >
                            <option value="">Todos</option>
                            {estados.map((estado) => (
                                <option key={estado} value={estado}>
                                    {estado}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="ordenar-por">Ordenar por</label>
                        <select
                            id="ordenar-por"
                            value={campoOrdenacao}
                            onChange={(event) => {
                                setCampoOrdenacao(event.target.value)
                                setPaginaAtual(1)
                            }}
                        >
                            <option value="nome">Nome</option>
                            <option value="idade">Idade</option>
                            <option value="empresa">Empresa</option>
                            <option value="cidade">Cidade</option>
                        </select>
                    </div>

                    <div className="controle-campo">
                        <label htmlFor="direcao">Direção</label>
                        <select
                            id="direcao"
                            value={direcaoOrdenacao}
                            onChange={(event) => {
                                setDirecaoOrdenacao(event.target.value)
                                setPaginaAtual(1)
                            }}
                        >
                            <option value="asc">Crescente</option>
                            <option value="desc">Decrescente</option>
                        </select>
                    </div>
                </div>
            </section>

            <section className="usuarios-section" aria-labelledby="usuarios-titulo">
                <h2 id="usuarios-titulo">
                    Usuários encontrados: {usuariosOrdenados.length}
                </h2>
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
                            {usuariosPaginados.length === 0 ? (
                                <tr>
                                    <td className="sem-resultados" colSpan={colunas.length}>
                                        Nenhum usuário encontrado.
                                    </td>
                                </tr>
                            ) : (
                                usuariosPaginados.map((usuario) => {

                                    const nomeCompleto = `${usuario.firstName} ${usuario.lastName}`

                                    return (<tr
                                        key={usuario.id}
                                        className="usuario-linha"
                                        tabIndex={0}
                                        role="link"
                                        aria-label={`Ver detalhes de ${nomeCompleto}`}
                                        onClick={() => navigate(`/users/${usuario.id}`)}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Enter') {
                                                navigate(`/users/${usuario.id}`)
                                            }
                                        }}
                                    >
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
                                })
                            )}
                        </tbody>
                    </table>
                    <nav className="paginacao" aria-label="Paginação dos usuários">
                        <button
                            type="button"
                            disabled={paginaAtual === 1}
                            onClick={() => setPaginaAtual((pagina) => pagina - 1)}
                        >
                            Anterior
                        </button>

                        <span>
                            Página {paginaAtual} de {totalPaginas}
                        </span>

                        <button
                            type="button"
                            disabled={paginaAtual === totalPaginas}
                            onClick={() => setPaginaAtual((pagina) => pagina + 1)}
                        >
                            Próxima
                        </button>
                    </nav>
                </div>
            </section>
        </main>
    )
}

export default Dashboard
