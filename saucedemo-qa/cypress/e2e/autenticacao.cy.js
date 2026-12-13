import { campo, entrar, mochila, luz, adicionar, carrinho, iniciarCheckout, dados, centavos } from '../pages/loja';

describe('autenticacao', () => {

  it('CT001 - Acesso válido', () => {
    entrar(); cy.location('pathname').should('eq','/inventory.html');
  });
  it('CT002 - Usuário bloqueado', () => {
    entrar('locked_out_user'); campo('error').should('contain','locked out');
  });
  it('CT003 - Senha inválida', () => {
    entrar('standard_user','invalida'); campo('error').should('contain','do not match');
  });
  it('CT004 - Acesso sem sessão', () => {
    cy.visit('/inventory.html'); campo('login-button').should('be.visible'); campo('error').should('contain','logged in');
  });
  it('CT005 - Logout', () => {
    entrar(); cy.get('#react-burger-menu-btn').click(); cy.get('#logout_sidebar_link').click(); campo('login-button').should('be.visible'); cy.visit('/inventory.html'); campo('error').should('contain','logged in');
  });
});
