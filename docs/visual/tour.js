// Each highlight is a second, tightly framed view of the same dashboard PNG.
function tourStep(index) {
  const [name,step,title,copy,alt,x,y,w,h]=[
    ['executive', t('Visão geral','Overview'),t('Quanto foi <em>investido?</em>','How much did we <em>spend?</em>'),
      t('Comece pelo ano inteiro. O painel reúne 24 campanhas em três canais.','Start with the year. The dashboard brings together 24 campaigns across three channels.'),
      t('Investimento anual de R$ 164,8 mil','Annual spend of R$164.8K'),236,268,298,161],
    ['filters',t('Filtros','Filters'),t('Qual era o <em>objetivo?</em>','What was the <em>goal?</em>'),
      t('Escolha Inscrições e aplique o filtro para comparar campanhas com o mesmo objetivo.','Select Registrations and apply the filter to compare campaigns with the same goal.'),
      t('Objetivo selecionado no painel de filtros','Selected objective in the filters panel'),244,369,399,89],
    ['results',t('Resultados','Results'),t('Quanto custa <em>cada lead?</em>','What does <em>one lead cost?</em>'),
      t('São 452 leads distintos. Com o investimento de R$ 65.599,13, cada um custou R$ 145,13.','The dashboard counts 452 distinct leads. Divide R$65,599.13 by 452 to get R$145.13 per lead.'),
      t('Leads distintos e custo por lead consolidado','Distinct leads and consolidated cost per lead'),826,309,298,196]
  ][index];
  const url='../../review/screenshots/'+name+(en?'-en':'')+'.png';
  const detail='<div class="magnify" style="aspect-ratio:'+w+'/'+h+'"><img src="'+url+'" alt="'+alt+'" style="width:'+144000/w+'%;left:-'+100*x/w+'%;top:-'+100*y/h+'%"></div>';
  return '<div class="walk"><div><div class="steps">'+[0,1,2].map(i=>'<i class="'+(i===index?'now':'')+'"></i>').join('')+
    '0'+(index+1)+' / 03</div>'+eyebrow(step)+'<h1>'+title+'</h1><p>'+copy+'</p></div>'+
    '<div class="snapshot"><img src="'+url+'" alt="'+step+'">'+detail+'</div></div>'+
    foot('<span>'+t('Sebrae Rio · Dashboard Gerencial','Sebrae Rio · Management Dashboard')+'</span><span>'+t('Dados fictícios · 2026','Simulated data · 2026')+'</span>');
}
