import { useSelector } from 'react-redux'

import Contato from '../../components/Contato'
import { RootState } from '../../store'
import * as S from './styles'

const ListaContatos = () => {
  const contatos = useSelector((state: RootState) => state.contatos.itens)

  if (contatos.length === 0) {
    return <S.Vazio>Nenhum contato cadastrado.</S.Vazio>
  }

  return (
    <S.Lista>
      {contatos.map((contato) => (
        <Contato key={contato.id} contato={contato} />
      ))}
    </S.Lista>
  )
}

export default ListaContatos
