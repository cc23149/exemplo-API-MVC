require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { conectaBD } = require("./src/config/db");

const app = express();
const porta = process.env.PORTA || 8081;

app.use(cors({ origin: "*" }));
app.use(express.json());

// conectar BD
conectaBD();

// rotas
const alunoRoutes = require("./src/routes/alunoRoutes");
app.use("/alunos", alunoRoutes);

const cursoRoutes = require("./src/routes/cursoRoutes");
app.use("/cursos", cursoRoutes);

// rota raiz
app.get("/", (req, res) => res.json({ mensagem: "Servidor em execução" }));

// iniciar servidor
app.listen(porta, () => console.log(`API rodando na porta ${porta}`));







// require("dotenv").config();
// const express = require('express');
// const mssql = require('mssql');
// const cors = require('cors');

// const app = express();
// const porta = process.env.PORTA || 8081;
// const stringSQL = process.env.CONNECTION_STRING;

// app.use(cors({ origin: '*' }));
// app.use(express.json());

                                
// // Conexão com o BD
// async function conectaBD() {
//   try {
//     await mssql.connect(stringSQL);
//     console.log("BD conectado com sucesso.");
//   } catch (error) {
//     console.log("Erro na conexão com o BD:", error);
//   }
// }
// conectaBD();



// //======================================== ROTAS ALUNOS============================================================================================

// // Rota GET - listar alunos
// app.get('/listarAlunos', async (req, res) => {
//   try {
//     const resultado = await mssql.query("SELECT * FROM Aluno");
//     res.json(resultado.recordset);
//   } catch (erro) {
//     console.log("Erro ao buscar alunos:", erro);
//     res.status(500).json({ erro: "Erro ao buscar alunos." });
//   }
// });

// // Rota POST - inserir aluno
// app.post('/alunos', async (req, res) => {
//   try {
//     const { ra, nome, codCurso } = req.body; 

//     await mssql.query`
//       INSERT INTO Aluno (ra, nome, codcurso)
//       VALUES (${ra}, ${nome}, ${codCurso})
//     `;

//     res.status(201).json({ mensagem: "Dados inseridos com sucesso." });
//   } catch (erro) {
//     console.log("Erro na inserção de dados:", erro);
//     res.status(500).json({ erro: "Falha ao inserir aluno." });
//   }
// });




// // Rota DELETE - deletar aluno
// app.delete('/alunos/:ra', async (req, res) => {
//   try {
//     const ra = parseInt(req.params.ra, 10);

//     if (isNaN(ra)) {
//       return res.status(400).json({ erro: "RA inválido." });
//     }

//     const request = new mssql.Request();
//     request.input("ra", mssql.Int, ra);

//     const resultado = await request.query(`
//       DELETE FROM Aluno WHERE ra = @ra
//     `);

//     if (resultado.rowsAffected[0] === 0) {
//       return res.status(404).json({ erro: "Aluno não encontrado." });
//     }

//     res.json({ mensagem: "Aluno deletado com sucesso." });
//   } catch (erro) {
//     console.error("Erro ao deletar aluno:", erro);
//     res.status(500).json({ erro: "Falha ao deletar aluno." });
//   }
// });





// // Rota PATCH - atualizar aluno
// app.patch('/alunos/:ra', async (req, res) => {
//   try {
//     const ra = parseInt(req.params.ra, 10);
//     const { nome, codCurso } = req.body;

//     if (isNaN(ra)) {
//       return res.status(400).json({ erro: "RA inválido." });
//     }

//     if (!nome || !codCurso) {
//       return res.status(400).json({ erro: "É necessário enviar nome e codCurso." });
//     }

//     const request = new mssql.Request();
//     request.input("ra", mssql.Int, ra);
//     request.input("nome", mssql.VarChar, nome);
//     request.input("codCurso", mssql.Int, parseInt(codCurso, 10));

//     const resultado = await request.query(`
//       UPDATE Aluno
//       SET nome = @nome, codcurso = @codCurso
//       WHERE ra = @ra
//     `);

//     if (resultado.rowsAffected[0] === 0) {
//       return res.status(404).json({ erro: "Aluno não encontrado." });
//     }

//     res.json({ mensagem: "Aluno atualizado com sucesso." });
//   } catch (erro) {
//     console.error("Erro ao atualizar aluno:", erro);
//     res.status(500).json({ erro: "Falha ao atualizar aluno." });
//   }
// });



// //======================================== ROTAS CURSOS============================================================================================
// // Rota GET - listar cursos
// app.get('/todosCursos', async (req, res) => {
//   try {
//     const resultado = await mssql.query("SELECT * FROM Curso");
//     res.json(resultado.recordset);
//   } catch (erro) {
//     console.log("Erro ao buscar curso:", erro);
//     res.status(500).json({ erro: "Erro ao buscar curso." });
//   }
// });

// app.get('/cursosDiurno', async (req, res) => {
//   try {
//     const resultado = await mssql.query("SELECT * FROM Curso where periodo = 'D'");
//     res.json(resultado.recordset);
//   } catch (erro) {
//     console.log("Erro ao buscar curso:", erro);
//     res.status(500).json({ erro: "Erro ao buscar curso." });
//   }
// });



// // Rota POST - inserir curso
// app.post('/cursos', async (req, res) => {
//   try {
//     const { periodo, nomeCurso, codCurso } = req.body; 

//     if (!periodo || !nomeCurso || !codCurso) {
//       return res.status(400).json({ erro: "Preencha periodo, nomeCurso e codCurso." });
//     }

//     await mssql.query`
//       INSERT INTO Curso (periodo, nomeCurso, codCurso)
//       VALUES (${periodo}, ${nomeCurso}, ${codCurso})
//     `;

//     res.status(201).json({ mensagem: "Curso inserido com sucesso." });
//   } catch (erro) {
//     console.log("Erro na inserção de curso:", erro);
//     res.status(500).json({ erro: "Falha ao inserir curso." });
//   }
// });




// // Rota DELETE - deletar curso por codCurso ou idCurso
// app.delete('/cursos/:codCurso', async (req, res) => {
//   try {
//     const codCurso = parseInt(req.params.codCurso, 10);        // obrigatório via rota
//     const idCurso = req.query.idCurso ? parseInt(req.query.idCurso, 10) : null; // opcional via query

//     // validação
//     if ((isNaN(codCurso) && !idCurso) || (idCurso && isNaN(idCurso))) {
//       return res.status(400).json({ erro: "Informe um codCurso ou idCurso válido para deletar." });
//     }

//     const request = new mssql.Request();
//     let resultado;

//     if (!isNaN(codCurso)) {
//       request.input("codCurso", mssql.Int, codCurso);
//       resultado = await request.query(`DELETE FROM Curso WHERE codCurso = @codCurso`);
//     } else if (idCurso) {
//       request.input("idCurso", mssql.Int, idCurso);
//       resultado = await request.query(`DELETE FROM Curso WHERE idCurso = @idCurso`);
//     }

//     if (resultado.rowsAffected[0] === 0) {
//       return res.status(404).json({ erro: "Curso não encontrado." });
//     }

//     res.json({ mensagem: "Curso deletado com sucesso." });
//   } catch (erro) {
//     console.error("Erro ao deletar curso:", erro);
//     res.status(500).json({ erro: "Falha ao deletar curso." });
//   }
// });




// // http://localhost:8081/cursos/


// // Rota PATCH - atualizar curso
// app.patch('/cursos/:codCurso', async (req, res) => {
//   try {
//     const codCurso = parseInt(req.params.codCurso, 10);
//     const { nomeCurso, periodo } = req.body;

//     if (isNaN(codCurso)) {
//       return res.status(400).json({ erro: "codCurso inválido." });
//     }

//     if (!nomeCurso && !periodo) {
//       return res.status(400).json({ erro: "Envie ao menos nomeCurso ou periodo para atualizar." });
//     }

//     const request = new mssql.Request();
//     request.input("codCurso", mssql.Int, codCurso);
//     if (nomeCurso) request.input("nomeCurso", mssql.VarChar, nomeCurso);
//     if (periodo) request.input("periodo", mssql.Char, periodo);

//     const resultado = await request.query(`
//       UPDATE Curso
//       SET 
//         ${nomeCurso ? "nomeCurso = @nomeCurso" : ""}
//         ${nomeCurso && periodo ? "," : ""}
//         ${periodo ? "periodo = @periodo" : ""}
//       WHERE codCurso = @codCurso
//     `);

//     if (resultado.rowsAffected[0] === 0) {
//       return res.status(404).json({ erro: "Curso não encontrado." });
//     }

//     res.json({ mensagem: "Curso atualizado com sucesso." });
//   } catch (erro) {
//     console.error("Erro ao atualizar curso:", erro);
//     res.status(500).json({ erro: "Falha ao atualizar curso." });
//   }
// });


// // Rota principal
// app.get('/', (req, res) => res.json({ mensagem: 'Servidor em execução' }));

// // Iniciar servidor
// app.listen(porta, () => console.log(`API funcionando na porta ${porta}`));
