const bcrypt = require("bcrypt");
const User = require("../models/User");

// Criar usuário
exports.createUser = async (req, res) => {
  try {
    const { nome_completo, cargo_id, cpf, email, contato, situacao, senha } = req.body;

    // Verifica duplicidade (CPF ou Email)
    const exists = await User.findOne({ where: { cpf } }) || await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ error: "Usuário já cadastrado com esse CPF ou e-mail" });
    }

    // Gera hash da senha
    const hashedPassword = await bcrypt.hash(senha, 10);

    // Cria o usuário
    const user = await User.create({
      nome_completo,
      cargo_id,
      cpf,
      email,
      contato,
      situacao,
      senha_hash: hashedPassword
    });

    // Remove senha do retorno
    const { senha_hash, ...userWithoutPassword } = user.toJSON();

    return res.status(201).json(userWithoutPassword);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// Listar todos os usuários
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["senha_hash"] } // não retorna senha
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Buscar usuário por ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["senha_hash"] }
    });
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Atualizar usuário
exports.updateUser = async (req, res) => {
  try {
    const { senha, ...rest } = req.body;

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

    if (senha) {
      const hashedPassword = await bcrypt.hash(senha, 10);
      rest.senha_hash = hashedPassword;
    }

    await user.update(rest);

    const { senha_hash, ...userWithoutPassword } = user.toJSON();
    res.json(userWithoutPassword);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Deletar usuário
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

    await user.destroy();
    res.json({ message: "Usuário deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
