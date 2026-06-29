export type DadosForm = {
    valido: boolean,
    dados: {
        title: string,
        valor: number,
        categoria: string
    }
}

export type Categoria = 'alimento' | 'transporte' | 'lazer' | 'saude' | 'outros'

export type Despesa = {
    title: string,
    valor: number,
    categoria: Categoria
}
