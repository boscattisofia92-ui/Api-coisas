// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const coisasController = require('../controllers/coisasCotrollers');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// Cada rota chama uma função específica do Controller
// ============================================================

// IMPORTANTE: rotas mais específicas devem vir ANTES das genéricas!
// '/dtcoisa/:cat' deve vir antes de '/:id'

// GET /coisas - Listar todos os coisas
router.get('/', coisasController.listarTodos);

// GET /coisas/dtcoisa/:dtcoisa - Buscar por dtcoisa
router.get('/dtcoisa/:dtcoisa', coisasController.buscarPordtcoisa);

// GET /coisas/:id - Buscar coisas específico por ID
router.get('/:id', coisasController.buscarPorId);

// POST /coisas - Criar novo coisas
router.post('/', coisasController.criar);

// PUT /coisas/:id - Atualizar coisas completo
router.put('/:id', coisasController.atualizar);

// DELETE /coisas/:id - Deletar coisas
router.delete('/:id', coisasController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router
