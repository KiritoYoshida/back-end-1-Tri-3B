const botao = document.getElementById
("carregar");
const tabelaProdutos = document.getElementById
("tabela__produtos");

botao.addEventListener('click', async () => {
    try{
        const resposta = await fetch('/api/produtos');
            const produtos = await resposta.json();
            produtos.forEach(produto => {
                const tr = document.createElement
                ('tr');
                tr.innerHTML = `
                    <td>${produto.nome}</td>
                    <td>${produto.preco.toFixed(2)}</td>
                    <td>${produto.estoque}</td>
                `;
                tabelaProdutos.appendChild(tr);
             });

             const LinhaQuantidade = document.createElement('tr');
             LinhaQuantidade.innerHTML = `
                    <td colspan=3>  
                        Quantidade de Produtos: ${produtos.length}
                     </td>   
            `;
            tabelaProdutos.appendChild(LinhaQuantidade);

    
    } catch (erro) {
        const linhaErro = document.createElement('tr');
        linhaErro.innerHTML =  `<td coldspan="3" style="color:red;
        text-align: center;">
            Não foi possível carregar os produtos,
            tente novamente mais tarde...
        </td>
    `;
        tabelaProdutos.appendChild(linhaErro);
            console.log("Deu Ruim!Erro:" + erro);
    }
})
