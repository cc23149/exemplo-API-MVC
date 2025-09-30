const url = "http://localhost:8081/alunos";

// Função GET (listar alunos)
async function getAlunos() {
  try {
    const resposta = await fetch("http://localhost:8081/listarAlunos");
    if (!resposta.ok) throw new Error("Erro ao buscar alunos.");
    return await resposta.json();
  } catch (error) {
    console.error("Erro na requisição GET:", error);
    alert("Erro ao buscar alunos.");
    return [];
  }
}

// Função POST (inserir aluno)
async function postAluno(aluno) {
  try {
    const resposta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aluno)
    });
    if (!resposta.ok) throw new Error("Erro ao inserir aluno.");
    alert("Aluno cadastrado com sucesso!");
  } catch (error) {
    console.error("Erro no POST:", error);
    alert("Erro ao cadastrar aluno.");
  }
}

// Função DELETE
async function deleteAluno(ra) {
  try {
    const resposta = await fetch(`${url}/${ra}`, { method: "DELETE" });
    if (!resposta.ok) throw new Error("Erro ao deletar aluno.");
    alert("Aluno deletado com sucesso!");
  } catch (error) {
    console.error("Erro no DELETE:", error);
    alert("Erro ao deletar aluno.");
  }
}

// Função PATCH
async function patchAluno(ra, atualizacoes) {
  try {
    const resposta = await fetch(`${url}/${ra}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(atualizacoes)
    });
    if (!resposta.ok) throw new Error("Erro ao atualizar aluno.");
    alert("Aluno atualizado com sucesso!");
  } catch (error) {
    console.error("Erro no PATCH:", error);
    alert("Erro ao atualizar aluno.");
  }
}

// ---------------- Botões ----------------
document.getElementById("btnListar").addEventListener("click", async () => {
  const alunos = await getAlunos();
  const lista = document.getElementById("ListaAlunos"); // ⚠️ usar mesmo ID do HTML
  lista.value = "";
  alunos.forEach(a => {
    lista.value += `RA: ${a.ra} | Nome: ${a.nome} | CodCurso: ${a.codCurso}\n`;
  });
});

document.getElementById("btnAdicionar").addEventListener("click", () => {
  const ra = document.getElementById("ra").value;
  const nome = document.getElementById("nome").value;
  const codCurso = document.getElementById("codCurso").value;
  if (!ra || !nome || !codCurso) return alert("Preencha todos os campos.");
  postAluno({ ra, nome, codCurso });
});

document.getElementById("btnAtualizar").addEventListener("click", () => {
  const ra = document.getElementById("ra").value;
  const nome = document.getElementById("nome").value;
  const codCurso = document.getElementById("codCurso").value;
  if (!ra) return alert("Informe o RA do aluno.");
  const atualizacoes = {};
  if (nome) atualizacoes.nome = nome;
  if (codCurso) atualizacoes.codCurso = parseInt(codCurso);
  patchAluno(ra, atualizacoes);
});

document.getElementById("btnDeletar").addEventListener("click", () => {
  const ra = document.getElementById("ra").value;
  if (!ra) return alert("Informe o RA para deletar.");
  deleteAluno(ra);
});
