(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.MaeCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
var SCHEMA=[{"chave": "criancas", "titulo": "1. Crianças", "tituloCampo": "nome", "campos": [{"nome": "nome", "rotulo": "Nome", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "rotina", "rotulo": "Escola ou rotina anotada por você", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "notas", "rotulo": "Anotações de organização", "tipo": "textarea", "obrigatorio": false, "opcoes": []}], "ajuda": "Anote somente organização. Eu não peço dado de saúde de criança nenhuma.", "singular": false}, {"chave": "agenda", "titulo": "2. Agenda da família", "tituloCampo": "compromisso", "campos": [{"nome": "criancaId", "rotulo": "Criança", "tipo": "ref:criancas", "obrigatorio": true, "opcoes": []}, {"nome": "data", "rotulo": "Data", "tipo": "date", "obrigatorio": true, "opcoes": []}, {"nome": "hora", "rotulo": "Hora", "tipo": "time", "obrigatorio": false, "opcoes": []}, {"nome": "compromisso", "rotulo": "Compromisso", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "local", "rotulo": "Local", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "levar", "rotulo": "O que precisa levar", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "feito", "rotulo": "Já aconteceu", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}], "ajuda": "O campo do que levar existe porque é ele que salva a manhã corrida.", "singular": false}, {"chave": "recados", "titulo": "3. Recados e tarefas da família", "tituloCampo": "titulo", "campos": [{"nome": "titulo", "rotulo": "Recado ou tarefa", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "para", "rotulo": "Para quem", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "prazo", "rotulo": "Prazo", "tipo": "date", "obrigatorio": false, "opcoes": []}, {"nome": "feito", "rotulo": "Resolvido", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu conto no resumo o que está aberto e o que já passou do prazo.", "singular": false}, {"chave": "momentos", "titulo": "4. Momentos guardados", "tituloCampo": "titulo", "campos": [{"nome": "criancaId", "rotulo": "Criança", "tipo": "ref:criancas", "obrigatorio": true, "opcoes": []}, {"nome": "data", "rotulo": "Data", "tipo": "date", "obrigatorio": true, "opcoes": []}, {"nome": "titulo", "rotulo": "Título do momento", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "registro", "rotulo": "Como foi", "tipo": "textarea", "obrigatorio": false, "opcoes": []}], "ajuda": "Registro seu, com as suas palavras, sem marco de desenvolvimento e sem comparação.", "singular": false}];
var RESUMO=[["criancas", "Crianças", ""], ["proximosSete", "Compromissos em sete dias", ""], ["agendaAberta", "Agenda aberta", ""], ["recadosAbertos", "Recados abertos", ""], ["recadosVencidos", "Recados fora do prazo", ""], ["momentos", "Momentos guardados", ""]];
function texto(v){return String(v==null?"":v).trim();}
function numero(v){if(v===""||v==null)return NaN;var n=Number(String(v).replace(",","."));return Number.isFinite(n)?n:NaN;}
function arredondar(n){return Math.round((numero(n)||0)*100)/100;}
function lista(estado,chave){return estado&&Array.isArray(estado[chave])?estado[chave]:[];}
function soma(itens,campo){return (itens||[]).reduce(function(s,x){var n=numero(x[campo]);return s+(Number.isFinite(n)?n:0);},0);}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(texto(s)))return false;var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function diasEntre(a,b){if(!dataValida(a)||!dataValida(b))return 0;function ms(s){var p=s.split("-").map(Number);return Date.UTC(p[0],p[1]-1,p[2]);}return Math.round((ms(b)-ms(a))/86400000);}
function somarDias(s,n){var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function secao(chave){return SCHEMA.filter(function(c){return c.chave===chave;})[0];}
function regras(c,a,e){
 if((c==="agenda"||c==="momentos")&&!texto(a.criancaId))e.push("Escolha a criança antes de salvar.");
}
function resumo(estado,hoje){
 estado=estado||{};var limite=somarDias(hoje,7);
 var abertos=lista(estado,"recados").filter(function(x){return !x.feito;});
 return {criancas:lista(estado,"criancas").length,proximosSete:lista(estado,"agenda").filter(function(x){return !x.feito&&x.data>=hoje&&x.data<=limite;}).length,agendaAberta:lista(estado,"agenda").filter(function(x){return !x.feito;}).length,recadosAbertos:abertos.length,recadosVencidos:abertos.filter(function(x){return x.prazo&&x.prazo<hoje;}).length,momentos:lista(estado,"momentos").length};
}
function validar(chave,a){
 var e=[],c=secao(chave);a=a||{};if(!c)return ["Seção desconhecida."];
 c.campos.forEach(function(f){
  var v=a[f.nome];
  if(f.obrigatorio&&f.tipo!=="checkbox"&&(v==null||texto(v)===""))e.push("Informe o campo "+f.rotulo+".");
  if(f.tipo==="date"&&texto(v)&&!dataValida(v))e.push("Informe uma data válida no campo "+f.rotulo+".");
  if((f.tipo==="money"||f.tipo==="int")&&texto(v)!==""){var n=numero(v);if(!Number.isFinite(n)||n<0)e.push("O campo "+f.rotulo+" deve ser número igual ou maior que zero.");else if(f.tipo==="int"&&!Number.isInteger(n))e.push("O campo "+f.rotulo+" deve ser número inteiro.");}
 });
 regras(chave,a,e);return e;
}
function normalizar(chave,a){
 var c=secao(chave),saida={id:texto(a&&a.id)};if(!c)return saida;
 c.campos.forEach(function(f){var v=a[f.nome];
  if(f.tipo==="checkbox")saida[f.nome]=!!v;
  else if(f.tipo==="money"||f.tipo==="int")saida[f.nome]=texto(v)===""?0:numero(v);
  else saida[f.nome]=texto(v);});
 return saida;
}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gerarCSV(estado){
 var linhas=[["Seção","Registro","Campo","Valor"]];
 SCHEMA.forEach(function(c){lista(estado,c.chave).forEach(function(item){
  c.campos.forEach(function(f){var v=item[f.nome];linhas.push([c.titulo,item[c.tituloCampo]||"",f.rotulo,f.tipo==="checkbox"?(v?"Sim":"Não"):v]);});
 });});
 return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");
}
return {SCHEMA:SCHEMA,RESUMO:RESUMO,escapeHtml:escapeHtml,dataValida:dataValida,diasEntre:diasEntre,validar:validar,normalizar:normalizar,resumo:resumo,gerarCSV:gerarCSV,somarDias:somarDias,numero:numero};
});
