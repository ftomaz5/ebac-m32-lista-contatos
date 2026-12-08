import styled from 'styled-components'

export const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px;
  background-color: #fff;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`
