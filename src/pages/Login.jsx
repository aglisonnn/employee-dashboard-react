import { useState } from 'react';
import CampoLogin from '../components/CampoLogin';
import { useNavigate } from 'react-router';
import '../Login.css';

function Login() {

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()


    function enviarFormulario(event) {
        event.preventDefault()

        const emailVazio = email.trim().length === 0
        const senhaVazia = senha.trim().length === 0

        if (emailVazio && senhaVazia) {
            setError('Preencha os campos de email e senha')
            return
        }
        if (emailVazio) {
            setError('Preencha o campo de email')
            return
        }
        if (senhaVazia) {
            setError('Preencha o campo de senha')
            return
        }

        setError('')
        
        navigate('/dashboard');
    }

    return (
        <main className="login-page">
            <section className="login-card" aria-labelledby="login-titulo">
                <header className="login-header">
                    <h1 id="login-titulo">Login</h1>
                    <p>Acesse o painel de usuários</p>
                </header>

                <form className="login-form" onSubmit={enviarFormulario}>
                    <CampoLogin
                        id="email"
                        tipo="email"
                        rotulo="Email"
                        valor={email}
                        aoMudar={setEmail}
                    />
                    <CampoLogin
                        id="senha"
                        tipo="password"
                        rotulo="Senha"
                        valor={senha}
                        aoMudar={setSenha}
                    />

                    {error && <p className="login-error" role="alert">{error}</p>}

                    <button type="submit">Entrar</button>
                </form>
            </section>
        </main>
    )
}

export default Login
