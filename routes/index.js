const express = require('express');
const router = express.Router();
const db = require('../db'); // Certifique-se de que o arquivo db.js está configurado corretamente

// Rota GET para listar os alunos
router.get('/', async function(req, res, next) {
  try {
    const resultado = await db.query('SELECT * FROM portaludi ORDER BY matricula DESC');
    res.render('index', { title: 'ALUNOS SENAI', chamados: resultado.rows });
  } catch (err) {
    console.error('Erro ao achar o estudante:', err);
    res.status(500).send("Erro ao achar o estudante");
  }
});

// Método POST para cadastrar aluno
router.post('/cadastrar', async function(req, res, next) {
  try {
    const { matricula, nome, curso, cpf, sexo } = req.body;

    // Validação dos dados de entrada
    if (!matricula || !nome || !curso || !cpf || !sexo) {
      return res.status(400).send('Todos os campos são obrigatórios');
    }

    if (typeof matricula !== 'string' || typeof nome !== 'string' || typeof curso !== 'string' || typeof cpf !== 'string' || typeof sexo !== 'string') {
      return res.status(400).send('Os campos devem ser do tipo string');
    }

    if (!/^\d+$/.test(matricula)) {
      return res.status(400).send('A matrícula deve conter apenas números');
    }

    if (!/^\d{11}$/.test(cpf)) {
      return res.status(400).send('O CPF deve conter exatamente 11 dígitos');
    }

    // Inserção no banco de dados
    await db.query(
      'INSERT INTO portaludi (matricula, nome, curso, cpf, sexo) VALUES ($1, $2, $3, $4, $5)',
      [matricula, nome, curso, cpf, sexo]
    );
    res.redirect('/');
  } catch (err) {
    console.error('Erro ao cadastrar aluno:', err);
    res.status(500).send('Erro ao cadastrar aluno');
  }
});

module.exports = router;