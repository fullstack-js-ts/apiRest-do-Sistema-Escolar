class HomeController {
  async index(req, res) {
    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>API Escola | Magno V. Gomes</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background-color: #0d1117;
            color: #c9d1d9;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
          }
          .container {
            max-width: 720px;
            width: 100%;
            background: #161b22;
            border: 1px solid #30363d;
            border-radius: 12px;
            padding: 32px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.4);
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #30363d;
            padding-bottom: 16px;
            margin-bottom: 20px;
          }
          h1 { font-size: 1.5rem; color: #f0f6fc; }
          .badge {
            background: rgba(46, 160, 67, 0.15);
            color: #3fb950;
            border: 1px solid rgba(46, 160, 67, 0.4);
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
          }
          p { line-height: 1.6; color: #8b949e; margin-bottom: 24px; }
          h2 { font-size: 1.1rem; color: #f0f6fc; margin-bottom: 12px; }
          .endpoint {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #0d1117;
            border: 1px solid #30363d;
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 10px;
            font-family: monospace;
            font-size: 0.9rem;
          }
          .method {
            font-weight: bold;
            padding: 3px 8px;
            border-radius: 4px;
            margin-right: 12px;
            font-size: 0.8rem;
          }
          .get { background: rgba(56, 139, 253, 0.15); color: #58a6ff; }
          .post { background: rgba(46, 160, 67, 0.15); color: #3fb950; }
          .put { background: rgba(210, 153, 34, 0.15); color: #d29922; }
          .delete { background: rgba(248, 81, 73, 0.15); color: #f85149; }
          .route { color: #e6edf3; flex: 1; }
          .desc { color: #8b949e; font-family: sans-serif; font-size: 0.85rem; }
          a.try-btn {
            color: #58a6ff;
            text-decoration: none;
            font-family: sans-serif;
            font-size: 0.85rem;
            margin-left: 12px;
          }
          a.try-btn:hover { text-decoration: underline; }
          .footer {
            margin-top: 24px;
            padding-top: 16px;
            border-top: 1px solid #30363d;
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
            color: #8b949e;
          }
          .footer a { color: #58a6ff; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>API REST — Sistema Escolar</h1>
            <span class="badge">● Online</span>
          </div>
          <p>
            Backend desenvolvido em Node.js, Express, Sequelize e MariaDB para gerenciamento de alunos, usuários, autenticação JWT e upload de imagens.
          </p>

          <h2>Principais Endpoints</h2>

          <div class="endpoint">
            <div><span class="method get">GET</span><span class="route">/alunos</span></div>
            <div>
              <span class="desc">Lista alunos e fotos</span>
              <a href="/alunos" class="try-btn" target="_blank">Testar ↗</a>
            </div>
          </div>

          <div class="endpoint">
            <div><span class="method post">POST</span><span class="route">/tokens</span></div>
            <span class="desc">Autenticação (gera JWT)</span>
          </div>

          <div class="endpoint">
            <div><span class="method post">POST</span><span class="route">/users</span></div>
            <span class="desc">Cadastro de usuário</span>
          </div>

          <div class="endpoint">
            <div><span class="method post">POST</span><span class="route">/alunos</span></div>
            <span class="desc">Criação de aluno (Auth)</span>
          </div>

          <div class="endpoint">
            <div><span class="method put">PUT</span><span class="route">/alunos/:id</span></div>
            <span class="desc">Atualização de dados (Auth)</span>
          </div>

          <div class="endpoint">
            <div><span class="method delete">DELETE</span><span class="route">/alunos/:id</span></div>
            <span class="desc">Remoção de aluno (Auth)</span>
          </div>

          <div class="endpoint">
            <div><span class="method post">POST</span><span class="route">/fotos</span></div>
            <span class="desc">Upload de foto do aluno (Auth)</span>
          </div>

          <div class="footer">
            <span>Desenvolvido por Magno V. Gomes</span>
            <div>
              <a href="https://escola.magnovgomes.me" target="_blank">Front-end</a> •
              <a href="https://magnovgomes.me" target="_blank">Portfólio</a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    return res.status(200).send(html);
  }
}

export default new HomeController();
