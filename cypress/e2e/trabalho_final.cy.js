/// <reference types="cypress" />

import { cadastro } from '../modules/cadastro';
import { login } from '../modules/login';
import { produtos } from '../modules/produtos';
import { carrinho } from '../modules/carrinho';
import { rodape } from '../modules/rodape';

describe('Trabalho de Conclusao PGATS - Automation Exercise E2E', () => {
  let dados;

  before(() => {
    cy.fixture('users').then((fixture) => {
      dados = fixture;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  afterEach(() => {
    cy.get('body').then(($body) => {
      if ($body.find('a[href="/delete_account"]').length) {
        login.excluirConta();
      }
    });
  });

  const cadastrar = (nome, email, dadosFormulario = dados.cadastroPadrao) => {
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro(nome, email);
    cadastro.preencherFormularioCompleto({
      senha: dados.senhaPadrao,
      ...dadosFormulario
    });
    cadastro.validarContaCriada();
  };

  const fazerCompra = () => {
    produtos.navegarParaProdutos();
    carrinho.adicionarPrimeiroProdutoAoCarrinho();
    carrinho.prosseguirParaCheckout();
    carrinho.clicarPlaceOrder();
    carrinho.preencherDadosPagamento(dados.pagamento);
    carrinho.validarPedidoConcluidoComSucesso();
  };

  it('Caso 1: Cadastrar usuario com sucesso e excluir conta', () => {
    cy.uniqueEmail('aluna_pgats').then((email) => {
      cadastrar('Juliana Malveira', email);
      login.excluirConta();
    });
  });

  it('Caso 2: Login de usuario com e-mail e senha corretos', () => {
    cy.uniqueEmail('aluna_login').then((email) => {
      cadastrar('Juliana Login', email);
      login.efetuarLogout();

      cy.get('a[href="/login"]').click();
      login.preencherLogin(email, dados.senhaPadrao);
      login.validarUsuarioLogado('Juliana Login');
      login.excluirConta();
    });
  });

  it('Caso 3: Tentar login com e-mail e senha incorretos', () => {
    cy.get('a[href="/login"]').click();
    login.preencherLogin(dados.loginInvalido.email, dados.loginInvalido.senha);
    login.validarMensagemErroLogin('Your email or password is incorrect!');
  });

  it('Caso 4: Logout do usuario com sucesso', () => {
    cy.uniqueEmail('aluna_logout').then((email) => {
      cadastrar('Juliana Logout', email);
      login.efetuarLogout();
      cy.url().should('include', '/login');

      login.preencherLogin(email, dados.senhaPadrao);
      login.excluirConta();
    });
  });

  it('Caso 5: Tentar cadastrar usuario com e-mail ja existente', () => {
    cy.uniqueEmail('aluna_existente').then((email) => {
      cadastrar('Usuario Existente', email);
      login.efetuarLogout();

      cy.get('a[href="/login"]').click();
      cadastro.iniciarCadastro('Usuario Existente', email);
      cy.get('.signup-form form p')
        .should('be.visible')
        .and('contain', 'Email Address already exist!');

      login.preencherLogin(email, dados.senhaPadrao);
      login.excluirConta();
    });
  });

  it('Caso 8: Verificar todos os produtos e pagina de detalhes do produto', () => {
    produtos.navegarParaProdutos();
    produtos.validarListaProdutosVisivel();
    produtos.visualizarDetalhesPrimeiroProduto();
    produtos.validarInformacoesDetalhadaProduto();
  });

  it('Caso 9: Pesquisar produtos por nome', () => {
    produtos.navegarParaProdutos();
    produtos.pesquisarProduto('Dress');
    produtos.validarResultadoPesquisa('Dress');
  });

  it('Caso 10: Verificar inscricao na pagina inicial', () => {
    rodape.rolarAteRodape();
    cy.uniqueEmail('aluna_subscription').then((email) => {
      rodape.preencherInscricaoNewsletter(email);
      rodape.validarMensagemInscricaoSucesso();
    });
  });

  it('Caso 15: Fazer pedido: cadastrar antes do Checkout', () => {
    cy.uniqueEmail('aluna_checkout').then((email) => {
      cadastrar('Juliana Checkout', email);
      fazerCompra();
      login.excluirConta();
    });
  });

  it('Caso 16: Fazer pedido: fazer login antes do Checkout', () => {
    cy.uniqueEmail('aluna_login_checkout').then((email) => {
      cadastrar('Juliana LoginCheckout', email);
      login.efetuarLogout();

      cy.get('a[href="/login"]').click();
      login.preencherLogin(email, dados.senhaPadrao);
      fazerCompra();
      login.excluirConta();
    });
  });
});
