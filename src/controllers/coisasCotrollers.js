const coisasModel = require('../models/coisasModels');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /coisas
// DESCRIÇÃO: Lista todos os coisas do banco de dados
// ============================================================
// A palavra 'async' antes da função permite usar 'await' dentro dela
async function listarTodos(req, res) {
  try {
    // 'await' pausa a execução até a Promise do Model resolver
    // É como "esperar" o banco de dados responder
    const coisas = await coisasModel.listarTodos();
    
    // Depois que os dados chegam, enviar a resposta
    res.status(200).json(coisas);
  } catch (erro) {
    // Se der qualquer erro, cai aqui
    res.status(500).json({ 
      mensagem: 'Erro ao listar coisas', 
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /coisas/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    // Validar o ID antes de consultar o banco
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    // Aguardar a busca no banco
    const coisas = await coisasModel.buscarPorId(id);
    
    if (coisas) {
      res.status(200).json(coisas);
    } else {
      res.status(404).json({ 
        mensagem: `coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisas',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /coisas
// ============================================================
async function criar(req, res) {
  try {
    const { nomecc, tipoc, valor, dtcoisa, qtd } = req.body;
    
    // Validações ANTES de tentar inserir no banco
    if (!nomecc || !tipoc || !valor || !dtcoisa || !qtd) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    if (parseFloat(valor) <= 0) {
      return res.status(400).json({ 
        mensagem: 'O valor deve ser maior que zero' 
      });
    }
    
    if (parseInt(qtd) < 0) {
      return res.status(400).json({ 
        mensagem: 'A quantidade não pode ser negativa' 
      });
    }
    
    // Aguardar a inserção no banco
    const novocoisas = await coisasModel.criar({ 
      nomecc, 
      tipoc, 
      valor, 
      dtcoisa, 
      qtd
    });
    
    // Retornar o coisas criado com status 201
    res.status(201).json(novocoisas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar coisas',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /coisas/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomecc, tipoc, valor, dtcoisa , qtd} = req.body;
    
    // Validações
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!nomec || !tipoc || !valor || !dtcoisa  || !qtd) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    // Aguardar a atualização no banco
    const coisasAtualizado = await coisasModel.atualizar(id, { 
      nomec, 
      tipoc, 
      valor, 
      dtcoisa,  
      qtd
    });
    
    if (coisasAtualizado) {
      res.status(200).json(coisasAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar coisas',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /coisas/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    // Aguardar a deleção no banco
    const deletado = await coisasModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `coisas ${id} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `coisas ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar coisas',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPordtcoisa (ASSÍNCRONA)
// ROTA: GET /coisas/dtcoisa/:dtcoisa
// ============================================================
async function buscarPordtcoisa(req, res) {
  try {
    const { dtcoisa } = req.params;
    
    // Aguardar a busca no banco
    const coisas = await coisasModel.buscarPordtcoisa(dtcoisa);
    
    res.status(200).json(coisas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisas por dtcoisa',
      erro: erro.message 
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPordtcoisa
};
