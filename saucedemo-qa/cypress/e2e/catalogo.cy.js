import { campo, entrar, mochila, luz, adicionar, carrinho, iniciarCheckout, dados, centavos } from '../pages/loja';

describe('catalogo', () => {
  beforeEach(() => entrar());
  it('CT006 - Ordenação por menor preço', () => {
    campo('product-sort-container').select('lohi'); campo('inventory-item-price').should($p => { const v=[...$p].map(e=>centavos(e.innerText)); expect(v.length).to.be.greaterThan(1); expect(v).to.deep.equal([...v].sort((a,b)=>a-b)); });
  });
  it('CT007 - Ordenação por maior preço', () => {
    campo('product-sort-container').select('hilo'); campo('inventory-item-price').should($p => { const v=[...$p].map(e=>centavos(e.innerText)); expect(v.length).to.be.greaterThan(1); expect(v).to.deep.equal([...v].sort((a,b)=>b-a)); });
  });
  it('CT008 - Detalhe consistente', () => {
    cy.contains('[data-test=inventory-item]',mochila).within(()=>{ campo('inventory-item-price').invoke('text').as('preco'); cy.contains(mochila).click(); }); campo('inventory-item-name').should('have.text',mochila); cy.get('@preco').then(p=>campo('inventory-item-price').should('have.text',p));
  });
});
