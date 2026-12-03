/* ÚNICO FICHEIRO A EDITAR PARA LIGAR O FUNIL. Aceita só URLs https válidos.
 * A ausência de URLs abre uma mensagem de pré-visualização, nunca uma compra.
 * Não coloque dados pessoais, tokens ou segredos neste ficheiro público.
 */
window.BARTENDER_CONFIG = Object.freeze({
  checkoutUrl: 'https://pay.hotmart.com/G108606870U?off=vqw63qc0&checkoutMode=10', // [LINK_CHECKOUT_BARTENDER_RENTAVEL]
  downsellUrl: 'https://mapasabores-mbway-pt.vercel.app/', // [LINK_PAGINA_MAPA_DOS_SABORES]
  // Página apresentada após compra confirmada e envio do e-mail, conforme o fluxo indicado.
});
