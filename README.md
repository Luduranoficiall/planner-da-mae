# Planner da Mãe

Eu sou Lucas Duran, fundador da Luduranoficiall. Eu criei este planner para a mãe tirar a rotina da cabeça: crianças, agenda da família, o que precisa levar, recados e momentos guardados, sem misturar um filho com o outro.

## Preço

* Português: a partir de R$ 47.
* Inglês: from US$ 10.
* Espanhol: desde 8 €.

## O que eu entrego

* Crianças cadastradas com escola ou rotina anotada por você.
* Agenda ligada à criança, com data, hora, local e o que precisa levar.
* Compromissos dos próximos sete dias no resumo.
* Recados e tarefas da família com para quem é e prazo.
* Momentos guardados por criança, com data e registro.
* Nenhum campo de vacina, remédio, diagnóstico ou medida de saúde.
* Edição, exclusão, CSV e impressão ou PDF pelo navegador.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Este produto é somente um organizador pessoal da rotina. Eu não faço diagnóstico, não dou orientação médica, pediátrica ou nutricional, não monto calendário de vacina e não prometo saúde nem desenvolvimento. Para qualquer dúvida de saúde da criança ou sua, procure um profissional de saúde.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado, sem criptografia. Não há conta, servidor de dados, rastreador ou sincronização. Quem abrir o mesmo navegador no mesmo aparelho vê os registros, por isso eu peço para você não guardar senha nem documento aqui. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, datas, validações próprias deste nicho, resumo calculado e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
