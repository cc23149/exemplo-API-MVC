const { mssql } = require("../config/db");

class Aluno {
  static async listar() {
    const resultado = await mssql.query("SELECT * FROM Aluno");
    return resultado.recordset;
  }

  
  
  static async criar({ ra, nome, codCurso }) {
    await mssql.query`
      INSERT INTO Aluno (ra, nome, codCurso)
      VALUES (${ra}, ${nome}, ${codCurso})
    `;
  }

  static async deletar(ra) {
    const request = new mssql.Request();
    request.input("ra", mssql.Int, ra);
    return request.query("DELETE FROM Aluno WHERE ra = @ra");
  }

  static async atualizar({ ra, nome, codCurso }) {
    const request = new mssql.Request();
    request.input("ra", mssql.Int, ra);
    request.input("nome", mssql.VarChar, nome);
    request.input("codCurso", mssql.Int, codCurso);

    return request.query(`
      UPDATE Aluno
      SET nome = @nome, codCurso = @codCurso
      WHERE ra = @ra
    `);
  }
}

module.exports = Aluno;
