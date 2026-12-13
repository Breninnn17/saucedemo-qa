export const campo = nome => cy.get(`[data-test="${nome}"]`);
export const entrar = (usuario = 'standard_user', senha = 'secret_sauce') => {
  cy.visit('/');
  if (usuario) campo('username').type(usuario);
  if (senha) campo('password').type(senha);
  campo('login-button').click();
};
export const mochila = 'Sauce Labs Backpack';
export const luz = 'Sauce Labs Bike Light';
export const adicionar = () => campo('add-to-cart-sauce-labs-backpack').click();
export const carrinho = () => campo('shopping-cart-link').click();
export const iniciarCheckout = () => { adicionar(); carrinho(); campo('checkout').click(); };
export const dados = (nome='Breno', sobrenome='Teste', cep='12345') => {
  if(nome) campo('firstName').type(nome);
  if(sobrenome) campo('lastName').type(sobrenome);
  if(cep) campo('postalCode').type(cep);
  campo('continue').click();
};
export const centavos = texto => Math.round(Number(texto.match(/\$([\d.]+)/)[1])*100);
