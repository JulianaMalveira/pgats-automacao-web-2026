/// <reference types="cypress" />

// Importação dos 5 módulos com os seletores e funções de interação encapsuladas
import { cadastro } from '../modules/cadastro';
import { login } from '../modules/login';
import { produtos } from '../modules/produtos';
import { carrinho } from '../modules/carrinho';
import { rodape } from '../modules/rodape';

describe('Trabalho de Conclusão PGATS - Automation Exercise E2E', () => {

  // Executado automaticamente antes de cada caso de teste da suíte
  beforeEach(() => {
    // Acessa a página inicial definida no parâmetro 'baseUrl' do cypress.config.js
    cy.visit('/');
  });

  // =========================================================================
  // Módulo de Autenticação e Gestão de Conta (Casos 1 ao 5)
  // =========================================================================

  it('Caso 1: Cadastrar usuário com sucesso e excluir conta', () => {
    // Gera um e-mail único utilizando o timestamp do sistema para evitar duplicidade no banco
    const emailDinamico = `aluna_pgats_${Date.now()}@teste.com`;

    // Clica no link do menu superior para navegar até a tela de Login/Cadastro
    cy.get('a[href="/login"]').click();

    // Preenche o nome e o e-mail dinâmico no formulário inicial de Signup
    cadastro.iniciarCadastro('Juliana Malveira', emailDinamico);

    // Preenche todos os campos obrigatórios do formulário detalhado de registro
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '10',
      mes: 'May',
      ano: '1995',
      nome: 'Juliana',
      sobrenome: 'Malveira',
      endereco: 'Rua das Automações, 100',
      pais: 'United States',
      estado: 'California',
      cidade: 'Los Angeles',
      zipcode: '90001',
      celular: '11999999999'
    });

    // Valida a exibição do texto "Account Created!" e clica no botão Continuar
    cadastro.validarContaCriada();

    // Clica no link de exclusão de conta no cabeçalho e confirma a mensagem "ACCOUNT DELETED!"
    login.excluirConta();
  });

  it('Caso 2: Login de usuário com e-mail e senha corretos', () => {
    // Gera um identificador único de e-mail exclusivo para este teste
    const emailDinamico = `aluna_login_${Date.now()}@teste.com`;

    // ETAPA DE PRÉ-REQUISITO: Cadastra o usuário primeiro para garantir que a conta exista
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Juliana Login', emailDinamico);
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '15', mes: 'June', ano: '1992',
      nome: 'Juliana', sobrenome: 'Login',
      endereco: 'Av Testes, 200', pais: 'Canada',
      estado: 'Ontario', cidade: 'Toronto',
      zipcode: 'M5V 2T6', celular: '11888888888'
    });
    cadastro.validarContaCriada();

    // Desloga para permitir o teste do fluxo de Login
    login.efetuarLogout();

    // EXECUÇÃO DO TESTE DE LOGIN: Abre a tela de login e digita as credenciais válidas
    cy.get('a[href="/login"]').click();
    login.preencherLogin(emailDinamico, 'SenhaSegura123');

    // Valida se o texto "Logged in as Juliana Login" aparece visível no cabeçalho
    login.validarUsuarioLogado('Juliana Login');

    // Apaga a conta ao final para manter a independência entre as execuções dos testes
    login.excluirConta();
  });

  it('Caso 3: Tentar login com e-mail e senha incorretos', () => {
    // Navega até a página de login
    cy.get('a[href="/login"]').click();

    // Tenta autenticar utilizando e-mail e senha sabidamente incorretos/inexistentes
    login.preencherLogin('email_invalido_pgats@naoexiste.com', 'SenhaIncorreta999');

    // Valida se a mensagem de erro "Your email or password is incorrect!" é exibida em vermelho
    login.validarMensagemErroLogin('Your email or password is incorrect!');
  });

  it('Caso 4: Logout do usuário com sucesso', () => {
    // Gera e-mail único para a conta do teste de logout
    const emailDinamico = `aluna_logout_${Date.now()}@teste.com`;

    // Cria a conta prévia para garantir uma sessão ativa na aplicação
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Juliana Logout', emailDinamico);
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '1', mes: 'January', ano: '1990',
      nome: 'Juliana', sobrenome: 'Logout',
      endereco: 'Rua Logout, 300', pais: 'Australia',
      estado: 'Sydney', cidade: 'Sydney',
      zipcode: '2000', celular: '11777777777'
    });
    cadastro.validarContaCriada();

    // Clica no link 'Logout' localizado no cabeçalho superior
    login.efetuarLogout();

    // Valida se a URL do navegador mudou e agora inclui a rota '/login'
    cy.url().should('include', '/login');

    // Remove os dados criados pelo cenário para não acumular contas de teste
    login.preencherLogin(emailDinamico, 'SenhaSegura123');
    login.excluirConta();
  });

  it('Caso 5: Tentar cadastrar usuário com e-mail já existente', () => {
    // E-mail exclusivo gerado para forçar o cadastro duplicado dentro da própria execução
    const emailExistente = `aluna_existente_${Date.now()}@teste.com`;

    // 1. Cadastra o usuário pela primeira vez para garantir a existência no banco do site
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Usuario Existente', emailExistente);
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '1', mes: 'January', ano: '2000',
      nome: 'Usuario', sobrenome: 'Existente',
      endereco: 'Rua Teste, 1', pais: 'United States',
      estado: 'CA', cidade: 'Los Angeles',
      zipcode: '90001', celular: '11999999999'
    });
    cadastro.validarContaCriada();
    login.efetuarLogout();

    // 2. Tenta iniciar o cadastro novamente com o mesmo e-mail já registrado
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Usuario Existente', emailExistente);

    // Valida se a mensagem de alerta "Email Address already exist!" é exibida no formulário
    cy.get('.signup-form form p')
      .should('be.visible')
      .and('contain', 'Email Address already exist!');

    // 3. Efetua o login com a conta criada para poder realizar a exclusão ao final
    login.preencherLogin(emailExistente, 'SenhaSegura123');
    login.excluirConta();
  });

  // =========================================================================
  // Módulo de Produtos e Pesquisa (Casos 8 e 9)
  // =========================================================================

  it('Caso 8: Verificar todos os produtos e página de detalhes do produto', () => {
    // Clica no link 'Products' do menu superior
    produtos.navegarParaProdutos();

    // Valida se o contêiner com a lista de produtos está visível na tela
    produtos.validarListaProdutosVisivel();

    // Clica no botão 'View Product' do primeiro item exibido na vitrine
    produtos.visualizarDetalhesPrimeiroProduto();

    // Valida se as informações (nome, categoria, preço, estoque, condição e marca) estão visíveis
    produtos.validarInformacoesDetalhadaProduto();
  });

  it('Caso 9: Pesquisar produtos por nome', () => {
    // Acessa a página de produtos
    produtos.navegarParaProdutos();

    // Digita 'Dress' na barra de pesquisa e clica no botão com ícone de lupa
    produtos.pesquisarProduto('Dress');

    // Valida se o título "Searched Products" aparece e se o produto filtrado é exibido
    produtos.validarResultadoPesquisa('Dress');
  });

  // =========================================================================
  // Módulo de Rodapé e Newsletter (Caso 10)
  // =========================================================================

  it('Caso 10: Verificar inscrição na página inicial (Subscription)', () => {
    // Rola a página até o rodapé e verifica se o título 'Subscription' está visível
    rodape.rolarAteRodape();

    // Usa um e-mail único para manter o cenário independente entre execuções
    const emailDinamico = `aluna_subscription_${Date.now()}@teste.com`;

    // Preenche um e-mail no campo de newsletter e clica na seta de envio
    rodape.preencherInscricaoNewsletter(emailDinamico);

    // Valida se a mensagem de confirmação "You have been successfully subscribed!" é exibida
    rodape.validarMensagemInscricaoSucesso();
  });

  // =========================================================================
  // Módulo de Carrinho, Checkout e Compra (Casos 15 e 16)
  // =========================================================================

  it('Caso 15: Fazer pedido: Cadastrar antes do Checkout', () => {
    // E-mail exclusivo para o fluxo de compra do caso 15
    const emailDinamico = `aluna_checkout_${Date.now()}@teste.com`;

    // 1. Efetua o cadastro prévio do usuário completo
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Juliana Checkout', emailDinamico);
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '20', mes: 'March', ano: '1994',
      nome: 'Juliana', sobrenome: 'Checkout',
      endereco: 'Rua do Checkout, 500', pais: 'United States',
      estado: 'NY', cidade: 'New York',
      zipcode: '10001', celular: '11666666666'
    });
    cadastro.validarContaCriada();

    // 2. Navega para os produtos, adiciona um item e abre a tela do carrinho
    produtos.navegarParaProdutos();
    carrinho.adicionarPrimeiroProdutoAoCarrinho();

    // 3. Prossegue para o Checkout e clica em 'Place Order' para ir à tela de pagamento (/payment)
    carrinho.prosseguirParaCheckout();
    carrinho.clicarPlaceOrder();

    // 4. Preenche os dados do cartão de crédito fictício e confirma o pagamento
    carrinho.preencherDadosPagamento('Juliana Checkout', '4111111111111111', '311', '12', '2028');

    // 5. Valida a exibição da mensagem de pedido concluído "ORDER PLACED!"
    carrinho.validarPedidoConcluidoComSucesso();

    // 6. Exclui a conta criada ao final da execução
    login.excluirConta();
  });

  it('Caso 16: Fazer pedido: Fazer login antes do Checkout', () => {
    // E-mail exclusivo para o fluxo de compra do caso 16
    const emailDinamico = `aluna_login_checkout_${Date.now()}@teste.com`;

    // 1. Cria a conta prévia e faz logout em seguida
    cy.get('a[href="/login"]').click();
    cadastro.iniciarCadastro('Juliana LoginCheckout', emailDinamico);
    cadastro.preencherFormularioCompleto({
      senha: 'SenhaSegura123',
      dia: '5', mes: 'July', ano: '1991', // Valor '5' sem zero à esquerda para casar com o <select>
      nome: 'Juliana', sobrenome: 'LoginCheckout',
      endereco: 'Rua Comercio, 800', pais: 'United States',
      estado: 'FL', cidade: 'Miami',
      zipcode: '33101', celular: '11555555555'
    });
    cadastro.validarContaCriada();
    login.efetuarLogout();

    // 2. Realiza o login com a conta criada antes de iniciar as compras
    cy.get('a[href="/login"]').click();
    login.preencherLogin(emailDinamico, 'SenhaSegura123');

    // 3. Adiciona produto ao carrinho, avança para checkout, clica em 'Place Order' e paga
    produtos.navegarParaProdutos();
    carrinho.adicionarPrimeiroProdutoAoCarrinho();
    carrinho.prosseguirParaCheckout();
    carrinho.clicarPlaceOrder();
    carrinho.preencherDadosPagamento('Juliana LoginCheckout', '4111111111111111', '311', '12', '2028');

    // 4. Valida a mensagem de confirmação do pedido
    carrinho.validarPedidoConcluidoComSucesso();

    // 5. Apaga a conta para manter o banco limpo
    login.excluirConta();
  });

});