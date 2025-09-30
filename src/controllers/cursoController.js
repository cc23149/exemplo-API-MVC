const Curso = require("../models/cursoModel");

exports.listarCursos = async (req, res) => {
  try {
    const cursos = await Curso.listarTodos();
    res.json(cursos);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar cursos." });
  }
};

exports.listarCursosDiurno = async (req, res) => {
  try {
    const cursos = await Curso.listarDiurno();
    res.json(cursos);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar cursos diurnos." });
  }
};

exports.criarCurso = async (req, res) => {
  try {
    const { periodo, nomeCurso, codCurso } = req.body;

    if (!periodo || !nomeCurso || !codCurso) {
      return res.status(400).json({ erro: "Preencha periodo, nomeCurso e codCurso." });
    }

    await Curso.criar({ periodo, nomeCurso, codCurso });
    res.status(201).json({ mensagem: "Curso inserido com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao inserir curso." });
  }
};

exports.deletarCurso = async (req, res) => {
  try {
    const codCurso = parseInt(req.params.codCurso, 10);
    const idCurso = req.query.idCurso ? parseInt(req.query.idCurso, 10) : null;

    if ((isNaN(codCurso) && !idCurso) || (idCurso && isNaN(idCurso))) {
      return res.status(400).json({ erro: "Informe um codCurso ou idCurso válido para deletar." });
    }

    let resultado;
    if (!isNaN(codCurso)) {
      resultado = await Curso.deletarPorCod(codCurso);
    } else if (idCurso) {
      resultado = await Curso.deletarPorId(idCurso);
    }

    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({ erro: "Curso não encontrado." });
    }

    res.json({ mensagem: "Curso deletado com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao deletar curso." });
  }
};

exports.atualizarCurso = async (req, res) => {
  try {
    const codCurso = parseInt(req.params.codCurso, 10);
    const { nomeCurso, periodo } = req.body;

    if (isNaN(codCurso)) {
      return res.status(400).json({ erro: "codCurso inválido." });
    }

    if (!nomeCurso && !periodo) {
      return res.status(400).json({ erro: "Envie ao menos nomeCurso ou periodo para atualizar." });
    }

    const resultado = await Curso.atualizar({ codCurso, nomeCurso, periodo });

    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({ erro: "Curso não encontrado." });
    }

    res.json({ mensagem: "Curso atualizado com sucesso." });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao atualizar curso." });
  }
};
