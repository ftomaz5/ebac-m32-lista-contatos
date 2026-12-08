import styled from 'styled-components'

import { cores } from '../../styles'

export const Card = styled.li`
  list-style: none;
  background-color: #fff;
  border: 1px solid ${cores.borda};
  border-radius: 12px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`

export const Nome = styled.strong`
  font-size: 18px;
`

export const Detalhe = styled.span`
  color: #4b5563;
`

export const Acoes = styled.div`
  display: flex;
  gap: 8px;
`
