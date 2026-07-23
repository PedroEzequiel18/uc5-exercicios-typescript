interface Produto {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  idCategoria: number;
}

const produtos: Produto[] = [
  { id: 1, nome: "Água Mineral 500ml", preco: 2.5, quantidade: 100, idCategoria: 1 },
  { id: 2, nome: "Detergente Neutro", preco: 3.2, quantidade: 50, idCategoria: 2 },
  { id: 3, nome: "Arroz Branco 5kg", preco: 24.9, quantidade: 30, idCategoria: 3 },
];

function agruparProdutosPorCategoria(lista: Produto[]): Record<number, Produto[]> {
  return lista.reduce((grupos, produto) => {
    if (!grupos[produto.idCategoria]) {
      grupos[produto.idCategoria] = [];
    }

    grupos[produto.idCategoria].push(produto);

    return grupos;
  }, {} as Record<number, Produto[]>);
}

console.log(agruparProdutosPorCategoria(produtos));

export {};