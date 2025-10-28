 function calcularMedia() {
    
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);

    /
    if (isNaN(nota1) || isNaN(nota2)) {
      document.getElementById("resultado").textContent = "Por favor, digite duas notas válidas!";
      return;
    }

   
    let media = (nota1 + nota2) / 2;

    
    document.getElementById("resultado").textContent = "A média é: " + media.toFixed(2);
  }