import jwt from 'jsonwebtoken';
import User from '../models/User.js';

class TokenController {
  async store(req, res) {
    try {
      const { email = '', password = '' } = req.body;

      if (!email || !password) {
        return res.status(401).json({
          errors: ['Credenciais inválidas'],
        });
      }

      const secret = process.env.TOKEN_SECURITY;

      if (!secret) {
        return res.status(500).json({
          errors: ['Configuração de segurança não encontrada.'],
        });
      }

      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(401).json({
          errors: ['Usuário não existe'],
        });
      }

      if (!(await user.passwordIsValid(password))) {
        return res.status(401).json({
          errors: ['Senha inválida.'],
        });
      }

      const { id } = user;

      const token = jwt.sign({ id, email: user.email }, secret, {
        expiresIn: process.env.TOKEN_VALIDADE || '7d',
        algorithm: 'HS256',
      });

      return res.json({
        token,
        user: {
          id: user.id,
          nome: user.nome,
          email: user.email,
        },
      });
    } catch (e) {
      console.error('Erro interno no TokenController:', e);

      return res.status(500).json({
        errors: ['Erro interno no servidor ao gerar o token.'],
      });
    }
  }
}

export default new TokenController();
