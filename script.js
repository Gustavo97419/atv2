function calcularTroco() {
    const preco = parseFloat(document.getElementById('preco').value);
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const dinheiro = parseFloat(document.getElementById('dinheiro').value);
  
    const total = preco * quantidade;
    const troco = dinheiro - total;
  
    const divResultado = document.getElementById('resultado');
  
    if (troco >= 0) {
      divResultado.innerHTML = 'TROCO = ' + troco.toFixed(2);
    } else {
      divResultado.innerHTML = 'DINHEIRO INSUFICIENTE. FALTAM ' + Math.abs(troco).toFixed(2);
    }
  
    divResultado.classList.add('visivel');
  }