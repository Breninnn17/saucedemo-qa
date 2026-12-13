import { campo, entrar, mochila, luz, adicionar, carrinho, iniciarCheckout, dados, centavos } from '../pages/loja';

describe('checkout', () => {
  beforeEach(() => entrar());
  it('CT013 - Nome obrigatório', () => {
    iniciarCheckout(); dados(''); campo('error').should('contain','First Name is required');
  });
  it('CT014 - Sobrenome obrigatório', () => {
    iniciarCheckout(); dados('Breno',''); campo('error').should('contain','Last Name is required');
  });
  it('CT015 - CEP obrigatório', () => {
    iniciarCheckout(); dados('Breno','Teste',''); campo('error').should('contain','Postal Code is required');
  });
  it('CT016 - Cancelamento', () => {
    iniciarCheckout(); campo('cancel').click(); cy.location('pathname').should('eq','/cart.html'); campo('inventory-item-name').should('have.text',mochila);
  });
  it('CT017 - Consistência do pedido', () => {
    const esperados={}; [mochila,luz].forEach(nome=>cy.contains('[data-test=inventory-item]',nome).within(()=>campo('inventory-item-price').invoke('text').then(t=>{esperados[nome]=centavos(t);}))); adicionar(); campo('add-to-cart-sauce-labs-bike-light').click(); carrinho(); campo('checkout').click(); dados(); campo('inventory-item').should($itens=>{expect($itens).to.have.length(2); const obtidos={}; [...$itens].forEach(e=>{obtidos[e.querySelector('[data-test=inventory-item-name]').innerText]=centavos(e.querySelector('[data-test=inventory-item-price]').innerText);}); expect(obtidos).to.deep.equal(esperados);}); campo('subtotal-label').invoke('text').then(s=>{const subtotal=centavos(s); expect(subtotal).to.eq(Object.values(esperados).reduce((a,b)=>a+b,0)); campo('tax-label').invoke('text').then(t=>campo('total-label').invoke('text').then(total=>expect(centavos(total)).to.eq(subtotal+centavos(t))));});
  });
  it('CT018 - Compra completa', () => {
    iniciarCheckout(); dados(); campo('finish').click(); cy.location('pathname').should('eq','/checkout-complete.html'); campo('complete-header').should('contain','Thank you for your order');
  });
});
