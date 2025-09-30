const express = require("express");
const router = express.Router();
const cursoController = require("../controllers/cursoController");

// Mantendo as rotas iguais às originais
router.get("/todosCursos", cursoController.listarCursos);
router.get("/cursosDiurno", cursoController.listarCursosDiurno);
router.post("/cursos", cursoController.criarCurso);
router.delete("/cursos/:codCurso", cursoController.deletarCurso);
router.patch("/cursos/:codCurso", cursoController.atualizarCurso);

module.exports = router;
