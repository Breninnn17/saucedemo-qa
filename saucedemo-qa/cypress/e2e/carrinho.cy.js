import { campo, entrar, mochila, luz, adicionar, carrinho, iniciarCheckout, dados, centavos } from '../pages/loja';

describe('carrinho', () => {
  beforeEach(() => entrar());
  it('CT009 - Adicionar produto', () => {
    adicionar(); campo('shopping-cart-badge').should('have.text','1'); carrinho(); campo('inventory-item-name').should('have.text',mochila);
  });
  it('CT010 - Adicionar dois produtos', () => {
    adicionar(); campo('add-to-cart-sauce-labs-bike-light').click(); campo('shopping-cart-badge').should('have.text','2'); carrinho(); campo('inventory-item-name').should('have.length',2).and('contain',mochila).and('contain',luz);
  });
  it('CT011 - Remover produto', () => {
    adicionar(); campo('add-to-cart-sauce-labs-bike-light').click(); carrinho(); campo('remove-sauce-labs-backpack').click(); campo('inventory-item-name').should('have.length',1).and('have.text',luz); campo('shopping-cart-badge').should('have.text','1');
  });
  it('CT012 - Persistência na navegação', () => {
    adicionar(); carrinho(); campo('continue-shopping').click(); carrinho(); campo('inventory-item-name').should('have.text',mochila);
  });
});
