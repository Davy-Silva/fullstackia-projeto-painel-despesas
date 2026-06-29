import './style.css'
import type { DadosForm, Categoria, Despesa } from './types'

const form = document.querySelector('#add-form') as HTMLFormElement
const inputTitle = document.querySelector('#input-titulo') as HTMLInputElement
const inputValor = document.querySelector('#input-valor') as HTMLInputElement
const select = document.querySelector('#select-categoria') as HTMLSelectElement
const categoriasValidas: Categoria[] = ['alimento', 'transporte', 'lazer', 'saude', 'outros']
const listaDespesas = document.querySelector('#despesas-list') as HTMLUListElement
const messageDespesas = document.querySelector('#message-despesas') as HTMLParagraphElement
const painelOutput = document.querySelector('#painel-output-total') as HTMLOutputElement
const painelOutputAlimento = document.querySelector('#painel-output-alimento') as HTMLOutputElement
const painelOutputTransporte = document.querySelector('#painel-output-transporte') as HTMLOutputElement
const painelOutputLazer = document.querySelector('#painel-output-lazer') as HTMLOutputElement
const painelOutputSaude = document.querySelector('#painel-output-saude') as HTMLOutputElement
const painelOutputOutros = document.querySelector('#painel-output-outros') as HTMLOutputElement

const despesas: Despesa[] = []

form.addEventListener('submit', (event) => {
    event.preventDefault()

    // pegar dados e validar form no validarForm()
    const result = validarForm()
    if (!result.valido) return

    // enviar dados para adicionarDespesa()
    adicionarDespesa(result.dados as Despesa)
    atualizarPainel()

    // limparForm()
})

function validarForm(): DadosForm {

    const dadosValidados: DadosForm = {
        valido: false,
        dados: {
            title: '',
            valor: 0,
            categoria: ''
        }
    }

    const titleValidado = inputTitle.value.trim()
    const valorValidado = inputValor.valueAsNumber
    const categoriaValidada = select.value.trim()

    if (titleValidado === '') {
        return dadosValidados
    }

    if (valorValidado < 0.01 || Number.isNaN(valorValidado)) {
        return dadosValidados
    }

    if (!isCategoria(categoriaValidada)) {
        return dadosValidados
    }

    dadosValidados.valido = true
    dadosValidados.dados.title = titleValidado
    dadosValidados.dados.valor = valorValidado
    dadosValidados.dados.categoria = categoriaValidada

    return dadosValidados
}

function isCategoria(valor: string): valor is Categoria {
    return categoriasValidas.includes(valor as Categoria)
}

function adicionarDespesa(dados: Despesa) {

    const { title, valor, categoria } = dados

    const despesa = {
        title,
        valor,
        categoria
    }

    despesas.push(despesa)

    messageDespesas.style.display = 'none'
    criarElementos(dados)
}

function criarElementos(dados: Despesa) {

    const { title, valor, categoria } = dados

    const item = document.createElement('li')
    item.classList.add('despesas-item')

    const titleEl = document.createElement('p')
    titleEl.classList.add('despesas-item-title')
    titleEl.textContent = title
    item.appendChild(titleEl)

    const divEl = document.createElement('div')
    divEl.classList.add('despesas-container-output')
    item.appendChild(divEl)

    const valorEl = document.createElement('output')
    valorEl.classList.add('despesas-item-valor')
    valorEl.textContent = mostrarValor(valor)
    divEl.appendChild(valorEl)

    const categoriaEl = document.createElement('span')
    categoriaEl.classList.add('despesas-item-categoria')
    categoriaEl.textContent = categoria
    divEl.appendChild(categoriaEl)

    listaDespesas.appendChild(item)
}

function atualizarPainel() {

    const total = despesas.reduce((acc, item) => {
        return acc + item.valor
    }, 0)

    painelOutput.textContent = mostrarValor(total)

    const totalCategorias = {
        alimento: 0,
        transporte: 0,
        lazer: 0,
        saude: 0,
        outros: 0
    }

    despesas.forEach(item => {
        const cat = item.categoria
        const val = item.valor

        if (cat === 'alimento') totalCategorias.alimento += val
        else if (cat === 'transporte') totalCategorias.transporte += val
        else if (cat === 'lazer') totalCategorias.lazer += val
        else if (cat === 'saude') totalCategorias.saude += val
        else totalCategorias.outros += val
    })

    const { alimento, transporte, lazer, saude, outros } = totalCategorias

    painelOutputAlimento.textContent = mostrarValor(alimento)
    painelOutputTransporte.textContent = mostrarValor(transporte)
    painelOutputLazer.textContent = mostrarValor(lazer)
    painelOutputSaude.textContent = mostrarValor(saude)
    painelOutputOutros.textContent = mostrarValor(outros)
}

function mostrarValor(valor: number) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
}