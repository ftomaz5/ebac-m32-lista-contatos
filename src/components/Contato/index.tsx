import { useState } from 'react'
import { useDispatch } from 'react-redux'

import { Contato as ContatoType } from '../../models/Contato'
import { editar, remover } from '../../store/reducers/contatos'
import { Botao, Campo } from '../../styles'
import * as S from './styles'

type Props = {
  contato: ContatoType
}

const Contato = ({ contato }: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState(contato.nome)
  const [email, setEmail] = useState(contato.email)
  const [telefone, setTelefone] = useState(contato.telefone)

  const salvar = () => {
    dispatch(editar({ id: contato.id, nome, email, telefone }))
    setEstaEditando(false)
  }

  const cancelar = () => {
    setNome(contato.nome)
    setEmail(contato.email)
    setTelefone(contato.telefone)
    setEstaEditando(false)
  }

  return (
    <S.Card>
      {estaEditando ? (
        <S.Info>
          <Campo value={nome} onChange={(e) => setNome(e.target.value)} />
          <Campo
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Campo
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </S.Info>
      ) : (
        <S.Info>
          <S.Nome>{contato.nome}</S.Nome>
          <S.Detalhe>{contato.email}</S.Detalhe>
          <S.Detalhe>{contato.telefone}</S.Detalhe>
        </S.Info>
      )}

      <S.Acoes>
        {estaEditando ? (
          <>
            <Botao $variante="sucesso" onClick={salvar}>
              Salvar
            </Botao>
            <Botao $variante="perigo" onClick={cancelar}>
              Cancelar
            </Botao>
          </>
        ) : (
          <>
            <Botao onClick={() => setEstaEditando(true)}>Editar</Botao>
            <Botao
              $variante="perigo"
              onClick={() => dispatch(remover(contato.id))}
            >
              Remover
            </Botao>
          </>
        )}
      </S.Acoes>
    </S.Card>
  )
}

export default Contato
