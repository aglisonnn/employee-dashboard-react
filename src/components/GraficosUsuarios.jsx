import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import {
    criarDadosPorEmpresa,
    criarDadosPorGenero,
    criarMediaIdadePorGenero,
} from '../utils/chartData'

const CORES_GENERO = ['#ec4899', '#2563eb', '#8b5cf6']

function GraficosUsuarios({ usuarios }) {
    const dadosGenero = criarDadosPorGenero(usuarios)
    const dadosEmpresa = criarDadosPorEmpresa(usuarios)
    const dadosMediaIdade = criarMediaIdadePorGenero(usuarios)
    const larguraGraficoEmpresa = Math.max(900, dadosEmpresa.length * 70)

    return (
        <section className="graficos" aria-labelledby="graficos-titulo">
            <h2 id="graficos-titulo">Gráficos</h2>

            <div className="graficos-grid">
                <article className="grafico-card">
                    <h3>Usuários por gênero</h3>
                    <div className="grafico-conteudo">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dadosGenero}
                                    dataKey="quantidade"
                                    nameKey="nome"
                                    outerRadius={90}
                                    label
                                >
                                    {dadosGenero.map((item, indice) => (
                                        <Cell
                                            key={item.nome}
                                            fill={CORES_GENERO[indice % CORES_GENERO.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </article>

                <article className="grafico-card">
                    <h3>Média de idade por gênero</h3>
                    <div className="grafico-conteudo">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dadosMediaIdade}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="nome" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="media"
                                    name="Média de idade"
                                >
                                    {dadosMediaIdade.map((item) => (
                                        <Cell
                                            key={item.nome}
                                            fill={item.nome === 'Homens' ? '#2563eb' : '#ec4899'}
                                        />
                                    ))} 
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </article>

                <article className="grafico-card grafico-card-largo">
                    <h3>Usuários por empresa</h3>
                    <div
                        className="grafico-scroll"
                        tabIndex={0}
                        aria-label="Gráfico de usuários por empresa com rolagem horizontal"
                    >
                        <div
                            className="grafico-empresa"
                            style={{ width: larguraGraficoEmpresa }}
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={dadosEmpresa} margin={{ bottom: 70 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        dataKey="empresa"
                                        angle={-35}
                                        height={90}
                                        interval={0}
                                        textAnchor="end"
                                    />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar
                                        dataKey="quantidade"
                                        name="Usuários"
                                        fill="#2563eb"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}

export default GraficosUsuarios
