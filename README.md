# Bloco no Quintal

Landing page estática com o Kit Essencial de R$ 10 e o Kit Completo de R$ 29,90.

- `index.html`: página da oferta, amostras, preços e pop-up do Essencial.
- `kit-completo.html`: página de upgrade com as duas opções de compra.
- `landing.css`: estilos compartilhados.
- `checkout.js`: navegação para os links de pagamento.
- `assets/`: fotos de referência com créditos na landing page.

Abra `index.html` no navegador ou sirva a pasta com um servidor estático. O site não exige build.

A landing usa fontes do sistema, imagens WebP com alternativa JPEG e carregamento adiado para a foto fora do topo. O botão Essencial tem link direto para a página de upgrade quando o navegador não oferece suporte ao pop-up.

Antes de abrir as vendas, preencha os campos `essencial` e `completo` em `checkout.js` com os respectivos links públicos de pagamento em HTTPS. Enquanto um link estiver vazio, o botão correspondente informa que o checkout ainda está indisponível.
