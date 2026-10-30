const seletores = {
  botaoAdicionarAoCarrinho: '.add-to-cart',
  modalSucessoAdicao: '#cartModal',
  linkVerCarrinhoModal: '#cartModal u',
  botaoProceedToCheckout: '.btn.btn-default.check_out',
  botaoPlaceOrder: 'a[href="/payment"]',
  nomeCartao: '[data-qa="name-on-card"]',
  numeroCartao: '[data-qa="card-number"]',
  cvcCartao: '[data-qa="cvc"]',
  mesExpiracao: '[data-qa="expiry-month"]',
  anoExpiracao: '[data-qa="expiry-year"]',
  botaoPagarEConfirmar: '[data-qa="pay-button"]',
  mensagemSucessoPedido: '[data-qa="order-placed"]'
};

export const carrinho = {
  adicionarPrimeiroProdutoAoCarrinho() {
    cy.get(seletores.botaoAdicionarAoCarrinho).first().click();
    cy.get(seletores.modalSucessoAdicao).should('be.visible');
    cy.get(seletores.linkVerCarrinhoModal).click();
  },

  prosseguirParaCheckout() {
    cy.get(seletores.botaoProceedToCheckout).click();
  },

  clicarPlaceOrder() {
    cy.get(seletores.botaoPlaceOrder).click();
  },

  preencherDadosPagamento(dados) {
    cy.get(seletores.nomeCartao).type(dados.nome);
    cy.get(seletores.numeroCartao).type(dados.numero);
    cy.get(seletores.cvcCartao).type(dados.cvc);
    cy.get(seletores.mesExpiracao).type(dados.mes);
    cy.get(seletores.anoExpiracao).type(dados.ano);
    cy.get(seletores.botaoPagarEConfirmar).click();
  },

  validarPedidoConcluidoComSucesso() {
    cy.get(seletores.mensagemSucessoPedido)
      .should('be.visible')
      .and('contains.text', 'Order Placed');
  },

  realizarPedido(dadosPagamento) {
    carrinho.adicionarPrimeiroProdutoAoCarrinho();
    carrinho.prosseguirParaCheckout();
    carrinho.clicarPlaceOrder();
    carrinho.preencherDadosPagamento(dadosPagamento);
    carrinho.validarPedidoConcluidoComSucesso();
  }
};
