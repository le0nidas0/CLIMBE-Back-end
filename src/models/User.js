const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome_completo: { 
    type: DataTypes.STRING(255), // limite mais realista
    allowNull: false
  },
  cargo_id: { 
    type: DataTypes.INTEGER,
    allowNull: false
    // depois você pode criar associação com tabela "cargos"
  },
  cpf: {
    type: DataTypes.STRING(14), // CPF no formato 000.000.000-00
    allowNull: false,
    unique: true,
  },
  email: { 
    type: DataTypes.STRING(150), 
    allowNull: false, 
    unique: true 
  },
  contato: { 
    type: DataTypes.STRING(20), 
    allowNull: false 
  },
  situacao: { 
    type: DataTypes.ENUM("ativo", "inativo"), 
    defaultValue: "ativo" 
  },
  senha_hash: { 
    type: DataTypes.STRING(255), 
    allowNull: false 
  }
}, {
  tableName: "usuarios", 
  timestamps: false,      
  underscored: true       
});

module.exports = User;
