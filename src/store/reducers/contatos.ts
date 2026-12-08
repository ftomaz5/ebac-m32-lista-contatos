import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Contato } from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    {
      id: 1,
      nome: 'Ana Souza',
      email: 'ana.souza@email.com',
      telefone: '(43) 99999-1111'
    },
    {
      id: 2,
      nome: 'Bruno Lima',
      email: 'bruno.lima@email.com',
      telefone: '(43) 98888-2222'
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const ultimoId = state.itens.length
        ? Math.max(...state.itens.map((c) => c.id))
        : 0

      state.itens.push({ id: ultimoId + 1, ...action.payload })
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((c) => c.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indice = state.itens.findIndex((c) => c.id === action.payload.id)

      if (indice >= 0) {
        state.itens[indice] = action.payload
      }
    }
  }
})

export const { adicionar, remover, editar } = contatosSlice.actions

export default contatosSlice.reducer
