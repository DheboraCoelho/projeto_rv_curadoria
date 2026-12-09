# Curadoria Acessível – protótipo de RV

Arquivos: index.html (estrutura), styles.css (aparência), app.js (conteúdo, áudio espacial, cena 3D, modos de RV).

## Como abrir
- No computador: dê duplo clique em index.html (precisa de internet, pois o three.js vem de um CDN).
- No celular: o giroscópio e o WebXR só funcionam em HTTPS. Publique a pasta no GitHub Pages ou no Netlify e abra o endereço HTTPS.
- Não abra o index.html pelo gerenciador de arquivos do celular: o navegador não carrega os arquivos ao lado.

## Onde mudar o conteúdo
- Textos, idiomas e nomes dos elementos: objeto TXT no início de app.js.
- Posição e som de cada elemento: lista EL no início de app.js.
- Aparência: styles.css.

## Limitações
Não testado em giroscópio, headset, leitor de tela ou fones reais. A narração usa a voz do sistema e não é espacial; só os sinais sonoros são. Textos e traduções são de exemplo.
