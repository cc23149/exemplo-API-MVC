const Aluno = require("../models/alunoModel");

exports.listarAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.listar();
    res.json(alunos);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar alunos." });
  }
};

exports.criarAluno = async (req, res) => {
  try {
    const { ra, nome, codCurso } = req.body;
    await Aluno.criar({ ra, nome, codCurso });
    res.status(201).json({ mensagem: "Aluno inserido com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao inserir aluno." });
  }
};

exports.deletarAluno = async (req, res) => {
  try {
    const ra = parseInt(req.params.ra, 10);
    const resultado = await Aluno.deletar(ra);

    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({ erro: "Aluno não encontrado." });
    }

    res.json({ mensagem: "Aluno deletado com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao deletar aluno." });
  }
};

exports.atualizarAluno = async (req, res) => {
  try {
    const ra = parseInt(req.params.ra, 10);
    const { nome, codCurso } = req.body;
    const resultado = await Aluno.atualizar({ ra, nome, codCurso });

    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({ erro: "Aluno não encontrado." });
    }

    res.json({ mensagem: "Aluno atualizado com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao atualizar aluno." });
  }
};
