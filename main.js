
let carrinho = [];

function adicionarAoCarrinho(nome, preco, imagem) {
 
  
    let produto = {
 

        nome: nome,
 
        preco: preco,
 
        imagem: imagem
    };
 

    carrinho.push(produto);
 
    
    salvarCarrinho();
 
    
    alert("Produto adicionado ao carrinho 🛒");
 
    
    atualizarCarrinho();
}
 
 

function salvarCarrinho() {
 
   
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}
 
 

function atualizarCarrinho() {
 
    
    let lista = document.getElementById("listaCarrinho");
 
    let total = document.getElementById("total");

 
   
    lista.innerHTML = "";
 
   
    carrinho.forEach(function (item, index) {
 
      
        let div = document.createElement("div");
 
        div.classList.add("item-carrinho");
 
        
        div.innerHTML = `
 
            
            <img src="${item.imagem}" width="80">
 
          
            <p>${item.nome}</p>
 
         
            <p>R$ ${item.preco.toFixed(2)}</p>
 
          
            <button onclick="removerItem(${index})">Remover</button>
        `;
 
        
        lista.appendChild(div);
    });
 
    let soma = carrinho.reduce(function (acc, item) {
 
     
        return acc + item.preco;
 
    }, 0);
 
    
    total.innerHTML = "Total: R$ " + soma.toFixed(2);
}
 
 

function removerItem(index) {
 
    carrinho.splice(index, 1);
 

    salvarCarrinho();
 
  
    atualizarCarrinho();
}
 
 
