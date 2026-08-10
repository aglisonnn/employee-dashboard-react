import { useState } from 'react';
import './App.css'

function TituloLogin({ texto }) {
  return (
    <h1>{texto}</h1>
  );
}
// o id conecta o label ao input, permitindo focar o campo ao clicar no rótulo.
function CampoLogin({ id, rotulo, tipo, valor, aoMudar }) {
  return (
    <div>
      <label htmlFor={id}>{rotulo}</label>
      <input
        type={tipo}
        id={id}
        name={id}
        value={valor}
        onChange={(event) => aoMudar(event.target.value)}
      />
    </div>
  );
}

function App() {

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState('')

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
  }

  return (
    <main>

      <TituloLogin texto="Login" />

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

export default App
