import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { buscarUsuarioPorId } from '../services/api'
import { esconderCartao } from '../utils/formatters'
import '../UserDetail.css'

function UserDetail() {
    const { id } = useParams()

    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function carregarUsuario() {
            try {
                const resultado = await buscarUsuarioPorId(id)
                setUsuario(resultado)
            } catch (error) {
                setError('Não foi possível carregar o usuário.')
                console.error('Erro ao buscar usuário:', error)
            } finally {
                setCarregando(false)
            }
        }

        carregarUsuario()
    }, [id])

    if (carregando) {
        return <p>Carregando usuário...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    const nomeCompleto = `${usuario.firstName} ${usuario.lastName}`

    return (
        <main className="user-detail">
            <Link to="/dashboard">← Voltar ao Dashboard</Link>

            <header>
                <img
                    src={usuario.image}
                    alt={`Foto de ${nomeCompleto}`}
                    width="120"
                    height="120"
                />

                <h1>{nomeCompleto}</h1>
                <p>@{usuario.username}</p>
            </header>

            <section>
                <h2>Dados pessoais</h2>
                <p>Maiden name: {usuario.maidenName}</p>
                <p>Idade: {usuario.age}</p>
                <p>Data de nascimento: {usuario.birthDate}</p>
                <p>Gênero: {usuario.gender}</p>
                <p>Tipo sanguíneo: {usuario.bloodGroup}</p>
                <p>Altura: {usuario.height} cm</p>
                <p>Peso: {usuario.weight} kg</p>
                <p>Cor dos olhos: {usuario.eyeColor}</p>
                <p>Universidade: {usuario.university}</p>
            </section>

            <section>
                <h2>Contato</h2>
                <p>E-mail: {usuario.email}</p>
                <p>Telefone: {usuario.phone}</p>
            </section>

            <section>
                <h2>Endereço</h2>
                <p>Endereço: {usuario.address.address}</p>
                <p>Cidade: {usuario.address.city}</p>
                <p>Estado: {usuario.address.state}</p>
                <p>CEP: {usuario.address.postalCode}</p>
                <p>País: {usuario.address.country}</p>
            </section>

            <section>
                <h2>Empresa</h2>
                <p>Nome: {usuario.company.name}</p>
                <p>Departamento: {usuario.company.department}</p>
                <p>Cargo: {usuario.company.title}</p>
                <p>Endereço: {usuario.company.address.address}</p>
                <p>Cidade: {usuario.company.address.city}</p>
                <p>Estado: {usuario.company.address.state}</p>
            </section>

            <section>
                <h2>Dados bancários</h2>
                <p>Tipo do cartão: {usuario.bank.cardType}</p>
                <p>Número: {esconderCartao(usuario.bank.cardNumber)}</p>
                <p>Validade: {usuario.bank.cardExpire}</p>
                <p>Moeda: {usuario.bank.currency}</p>
                <p>IBAN: {usuario.bank.iban}</p>
            </section>
        </main>
    )
}

export default UserDetail
