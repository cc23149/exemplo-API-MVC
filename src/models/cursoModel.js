const { mssql } = require("../config/db");

class Curso {
  static async listarTodos() {
    const resultado = await mssql.query("SELECT * FROM Curso");
    return resultado.recordset;
  }

  static async listarDiurno() {
    const resultado = await mssql.query("SELECT * FROM Curso WHERE periodo = 'D'");
    return resultado.recordset;
  }

  static async criar({ periodo, nomeCurso, codCurso }) {
    await mssql.query`
      INSERT INTO Curso (periodo, nomeCurso, codCurso)
      VALUES (${periodo}, ${nomeCurso}, ${codCurso})
    `;
  }

  static async deletarPorCod(codCurso) {
    const request = new mssql.Request();
    request.input("codCurso", mssql.Int, codCurso);
    return request.query("DELETE FROM Curso WHERE codCurso = @codCurso");
  }

  static async deletarPorId(idCurso) {
    const request = new mssql.Request();
    request.input("idCurso", mssql.Int, idCurso);
    return request.query("DELETE FROM Curso WHERE idCurso = @idCurso");
  }

  static async atualizar({ codCurso, nomeCurso, periodo }) {
    const request = new mssql.Request();
    request.input("codCurso", mssql.Int, codCurso);
    if (nomeCurso) request.input("nomeCurso", mssql.VarChar, nomeCurso);
    if (periodo) request.input("periodo", mssql.Char, periodo);

    return request.query(`
      UPDATE Curso
      SET 
        ${nomeCurso ? "nomeCurso = @nomeCurso" : ""}
        ${nomeCurso && periodo ? "," : ""}
        ${periodo ? "periodo = @periodo" : ""}
      WHERE codCurso = @codCurso
    `);
  }
}

module.exports = Curso;
