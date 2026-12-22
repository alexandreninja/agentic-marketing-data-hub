// Discretionary breaks for offline browsers without a hyphenation dictionary.
// The words come from the notice, never from this list.
const breaks = new Map(`demons-tra-ção desen-vol-vida exclu-si-va-mente port-fó-lio pro-fis-sio-nal repro-du-ção
meto-do-lo-gia inves-ti-men-tos cam-pa-nhas indi-ca-do-res regis-tros con-ver-são
resul-ta-dos apre-sen-ta-dos sin-té-ti-cos repre-sen-tam desem-pe-nho arqui-te-tura
expe-ri-ên-cia demons-tra-das base-a-das pro-jeto desen-vol-vido ins-ti-tu-ci-o-nais
dis-po-ni-bi-li-za-dos sin-té-tica demons-trar ana-li-sar con-ver-sões fic-tí-cios
orga-ni-za-ção devel-oped pub-lic dem-on-stra-tion pro-fes-sional port-fo-lio illus-trate
repro-duce meth-od-ol-ogy spend-ing fig-ures cam-paigns met-rics con-ver-sion rec-ords
syn-thetic rep-re-sent per-for-mance archi-tec-ture expe-ri-ence orig-i-nal proj-ect
insti-tu-tional data-set dem-on-strate ana-lyze con-ver-sions fic-tional orga-ni-za-tion`.split(/\s+/).map(word=>[
  word.replaceAll('-',''),word.replaceAll('-','\u00ad')
]));

export function noticeText(copy) {
  return copy.replace(/\p{L}+/gu,word=>breaks.get(word) ?? word);
}
