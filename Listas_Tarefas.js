// Programa: Gerenciador de Tarefas com Array e Loops

let tarefas = [];
let opcao;

do {
  opcao = prompt(
    "=== GERENCIADOR DE TAREFAS ===\n" +
    "1 - Adicionar tarefa\n" +
    "2 - Listar tarefas\n" +
    "3 - Remover tarefa\n" +
    "4 - Concluir tarefa\n" +
    "5 - Sair\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1": // Adicionar
      let novaTarefa = prompt("Digite o nome da nova tarefa:");
      if (novaTarefa) {
        tarefas.push({ nome: novaTarefa, concluida: false });
        alert(`✅ '${novaTarefa}' adicionada à lista!`);
      } else {
        alert("⚠️ Nenhuma tarefa foi adicionada.");
      }
      break;

    case "2": // Listar
      if (tarefas.length === 0) {
        alert("🗒️ Nenhuma tarefa cadastrada!");
      } else {
        let lista = "📋 Suas tarefas:\n\n";
        for (let i = 0; i < tarefas.length; i++) {
          const status = tarefas[i].concluida ? "✅ Concluída" : "⏳ Pendente";
          lista += `${i} - ${tarefas[i].nome} [${status}]\n`;
        }
        alert(lista);
      }
      break;

    case "3": // Remover
      if (tarefas.length === 0) {
        alert("A lista está vazia!");
        break;
      }

      let indiceRemover = prompt(
        "Digite o índice da tarefa que deseja remover:\n" + listarTarefas()
      );

      indiceRemover = parseInt(indiceRemover);
      if (!isNaN(indiceRemover) && tarefas[indiceRemover] !== undefined) {
        let removida = tarefas.splice(indiceRemover, 1);
        alert(`❌ Tarefa '${removida[0].nome}' removida.`);
      } else {
        alert("⚠️ Índice inválido!");
      }
      break;

    case "4": // Concluir
      if (tarefas.length === 0) {
        alert("A lista está vazia!");
        break;
      }

      let indiceConcluir = prompt(
        "Digite o índice da tarefa concluída:\n" + listarTarefas()
      );

      indiceConcluir = parseInt(indiceConcluir);
      if (!isNaN(indiceConcluir) && tarefas[indiceConcluir] !== undefined) {
        tarefas[indiceConcluir].concluida = true;
        alert(`🎯 Tarefa '${tarefas[indiceConcluir].nome}' marcada como concluída!`);
      } else {
        alert("⚠️ Índice inválido!");
      }
      break;

    case "5":
      alert("👋 Saindo do gerenciador...");
      break;

    default:
      alert("⚠️ Opção inválida! Escolha entre 1 e 5.");
  }
} while (opcao !== "5");

// Função auxiliar para listar as tarefas com índices
function listarTarefas() {
  let texto = "";
  for (let i = 0; i < tarefas.length; i++) {
    const status = tarefas[i].concluida ? "✅" : "⏳";
    texto += `${i} - ${tarefas[i].nome} ${status}\n`;
  }
  return texto;
}
