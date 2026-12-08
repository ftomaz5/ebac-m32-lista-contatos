import styled, { createGlobalStyle } from 'styled-components'

export const cores = {
  primaria: '#2d6cdf',
  fundo: '#f4f6fb',
  texto: '#1f2937',
  borda: '#d6dbe6',
  perigo: '#e5484d',
  sucesso: '#2e9e5b'
}

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
  }

  body {
    background-color: ${cores.fundo};
    color: ${cores.texto};
  }
`

export const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 0 16px;
`

export const Titulo = styled.h1`
  color: ${cores.primaria};
  margin-bottom: 24px;
`

export const Campo = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${cores.borda};
  border-radius: 8px;
  font-size: 15px;
`

export const Botao = styled.button<{ $variante?: 'perigo' | 'sucesso' }>`
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  color: #fff;
  cursor: pointer;
  background-color: ${({ $variante }) =>
    $variante === 'perigo'
      ? cores.perigo
      : $variante === 'sucesso'
      ? cores.sucesso
      : cores.primaria};

  &:hover {
    opacity: 0.9;
  }
`

export default EstiloGlobal
