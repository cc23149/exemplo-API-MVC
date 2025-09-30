const url = "http://localhost:8081/cursos";

// GET
async function getCursos() {
  try {
    const resposta = await fetch(url + "/todosCursos");
    if (!resposta.ok) throw new Error("Erro ao buscar cursos.");
    return await resposta.json();
  } catch (error) {
    console.error("Erro no GET:", error);
    alert("Erro ao buscar cursos.");
    return [];
  }
}

// POST
async function postCurso(curso) {
  try {
    const resposta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(curso)
    });
    if (!resposta.ok) throw new Error("Erro ao inserir curso.");
    alert("Curso cadastrado com sucesso!");
  } catch (error) {
    console.error("Erro no POST:", error);
    alert("Erro ao cadastrar curso.");
  }
}

// DELETE
async function deleteCurso(codCurso, idCurso) {
  try {
    let urlDelete = url;
    if (codCurso) urlDelete += `/${codCurso}`;
    else if (idCurso) urlDelete += `/${codCurso}?idCurso=${idCurso}`;
    const resposta = await fetch(urlDelete, { method: "DELETE" });
    if (!resposta.ok) throw new Error("Erro ao deletar curso.");
    alert("Curso deletado com sucesso!");
  } catch (error) {
    console.error("Erro no DELETE:", error);
    alert("Erro ao deletar curso.");
  }
}

// PATCH
async function patchCurso(codCurso, atualizacoes) {
  try {
    const resposta = await fetch(`${url}/${codCurso}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(atualizacoes)
    });
    if (!resposta.ok) throw new Error("Erro ao atualizar curso.");
    alert("Curso atualizado com sucesso!");
  } catch (error) {
    console.error("Erro no PATCH:", error);
    alert("Erro ao atualizar curso.");
  }
}

// ---------------- Botões ----------------
document.getElementById("btnListar").addEventListener("click", async () => {
  const cursos = await getCursos();
  const lista = document.getElementById("listaCursos");
  lista.value = "";
  cursos.forEach(c => {
    lista.value += `idCurso: ${c.idCurso} | codCurso: ${c.codCurso} | Nome: ${c.nomeCurso} | Período: ${c.periodo}\n`;
  });
});

document.getElementById("btnAdicionar").addEventListener("click", () => {
  const periodo = document.getElementById("periodo").value;
  const nomeCurso = document.getElementById("nomeCurso").value;
  const codCurso = parseInt(document.getElementById("codCurso").value);
  if (!periodo || !nomeCurso || isNaN(codCurso)) return alert("Preencha todos os campos.");
  postCurso({ periodo, nomeCurso, codCurso });
});

document.getElementById("btnAtualizar").addEventListener("click", () => {
  const codCurso = document.getElementById("codCurso").value;
  const nomeCurso = document.getElementById("nomeCurso").value;
  const periodo = document.getElementById("periodo").value;
  if (!codCurso) return alert("Informe o codCurso.");
  const atualizacoes = {};
  if (nomeCurso) atualizacoes.nomeCurso = nomeCurso;
  if (periodo) atualizacoes.periodo = periodo;
  patchCurso(codCurso, atualizacoes);
});

document.getElementById("btnDeletar").addEventListener("click", () => {
  const codCurso = document.getElementById("codCurso").value;
  const idCurso = document.getElementById("idCurso").value;
  if (!codCurso && !idCurso) return alert("Informe codCurso ou idCurso.");
  deleteCurso(codCurso, idCurso);
});

document.getElementById("btnPesquisar").addEventListener("click", async () => {
  const valor = document.getElementById("idCurso").value;
  const lista = document.getElementById("listaCursos");
  lista.value = "";
  if (!valor) return alert("Informe um código/ID.");
  const num = parseInt(valor);
  if (isNaN(num)) return alert("Digite um número válido.");
  const cursos = await getCursos();
  const filtrados = cursos.filter(c => c.idCurso === num || c.codCurso === num);
  lista.value = filtrados.length > 0 
    ? filtrados.map(c => `idCurso: ${c.idCurso} | codCurso: ${c.codCurso} | Nome: ${c.nomeCurso} | Período: ${c.periodo}`).join("\n")
    : "Nenhum curso encontrado.";
});
