const express = require("express");
const router = express.Router();
const alunoController = require("../controllers/alunoController");

router.get("/", alunoController.listarAlunos);
router.post("/", alunoController.criarAluno);
router.delete("/:ra", alunoController.deletarAluno);
router.patch("/:ra", alunoController.atualizarAluno);

module.exports = router;
