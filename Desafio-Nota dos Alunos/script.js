 let alunos = [];

    function cadastrarAluno() {
      let nome = document.getElementById("nome").value;
      let nota = parseFloat(document.getElementById("nota").value);

      if (nome === "" || isNaN(nota)) {
        alert("Preencha corretamente os campos!");
        return;
      }

      alunos.push({ nome: nome, nota: nota });

      document.getElementById("nome").value = "";
      document.getElementById("nota").value = "";

      mostrarTodos();
    }

    function mostrarTodos() {
      exibirLista(alunos);
    }

    function filtrarAprovados() {
      let aprovados = alunos.filter(aluno => aluno.nota >= 7);
      exibirLista(aprovados);
    }

    function exibirLista(lista) {
      let ul = document.getElementById("listaAlunos");
      ul.innerHTML = "";

      lista.forEach(aluno => {
        let li = document.createElement("li");
        li.textContent = `${aluno.nome} - Nota: ${aluno.nota}`;
        li.classList.add(aluno.nota >= 7 ? "aprovado" : "reprovado");
        ul.appendChild(li);
      });
    }