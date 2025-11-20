// router.js - Define os "templates" da SPA
const pages = {
  home: `
    <section>
      <h2>Bem-vindo!</h2>
      <p>Esta é a página inicial da sua aplicação interativa.</p>
      <button id="verProjetos">Ver Projetos</button>
    </section>
  `,
  projetos: `
    <section>
      <h2>Meus Projetos</h2>
      <ul>
        <li>🌐 Site responsivo em HTML e CSS</li>
        <li>💻 Aplicação JavaScript interativa</li>
        <li>📊 Dashboard com Power BI</li>
      </ul>
    </section>
  `,
  contato: `
    <section>
      <h2>Entre em Contato</h2>
      <form id="formContato">
        <input type="text" id="nome" placeholder="Nome">
        <input type="email" id="email" placeholder="E-mail">
        <textarea id="mensagemInput" placeholder="Mensagem"></textarea>
        <button type="submit">Enviar</button>
      </form>
      <div id="mensagem"></div>
    </section>
  `
};
