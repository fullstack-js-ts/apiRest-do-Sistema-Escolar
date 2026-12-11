import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export default async (req, res, next) => {
  const secret = process.env.TOKEN_SECURITY;

  if (!secret) {
    return res.status(500).json({
      errors: ['Configuração de segurança não encontrada.'],
    });
  }

  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      errors: ['É necessário fazer login.'],
    });
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    return res.status(401).json({
      errors: ['Token não informado.'],
    });
  }

  try {
    const dados = jwt.verify(token, secret, {
      algorithms: ['HS256'],
    });

    if (!dados || typeof dados !== 'object' || !dados.id || !dados.email) {
      return res.status(401).json({
        errors: ['Token inválido.'],
      });
    }

    const user = await User.findOne({
      where: {
        id: dados.id,
        email: dados.email,
      },
    });

    if (!user) {
      return res.status(401).json({
        errors: ['Usuário inválido.'],
      });
    }

    req.userId = user.id;
    req.userEmail = user.email;

    return next();
  } catch (e) {
    return res.status(401).json({
      errors: ['Token inválido ou expirado.'],
    });
  }
};
