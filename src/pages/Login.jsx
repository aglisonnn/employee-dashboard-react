import { useState } from 'react';
import CampoLogin from '../components/CampoLogin';
import { useNavigate } from 'react-router';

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
        <main>

            <h1>Login</h1>

            <form onSubmit={enviarFormulario}>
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

                {error && <p role="alert">{error}</p>}

                <button type="submit">Entrar</button>
            </form>
        </main>
    )
}

export default Login