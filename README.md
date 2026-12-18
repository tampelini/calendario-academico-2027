# Calendário Acadêmico 2027 · Faculdade Donaduzzi

Site de consulta do Calendário Acadêmico e do Calendário de Eventos 2027 da Faculdade Donaduzzi, com visão do ano, visão por mês, lista, busca e filtros por categoria.

Site: https://tampelini.github.io/calendario-academico-2027/

Fonte: Anexo I da Resolução CSU nº 11/2026, de 23/10/2026. [Documento original](https://drive.google.com/file/d/1ztZlyFBUG73HuztzG3hHO5P6tEKgQPNk/view?usp=sharing).

Para atualizar um evento, edite a lista `RAW` em `index.html`. Cada linha segue o formato `[início, fim, categoria, título, observação, fonte]`.

Depois de alterar eventos, rode `node gerar-ics.js` para atualizar o arquivo `calendario-academico-2027.ics`, que é o endereço assinado pelas agendas (Outlook, Google, Apple).
