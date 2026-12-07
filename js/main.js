import { Carro3D, iconeRoda } from './carro3d.js';
import { ZONAS, ZONA_POR_ID, zonaDoGrupo, traduz, videoUrl, VEICULO_BASE, REGIOES, FILTROS, FILTRO_POR_ID, LEMBRETES_PADRAO } from './zonas.js';
import * as D from './dados.js';
import * as Anexos from './anexos.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICO = {
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  busca: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  voltar: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  mais: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  menos: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 15v5h-5M5 15a8 8 0 0 0 14 2M19 9A8 8 0 0 0 5 7"/></svg>',
  pdf: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  play: '<svg viewBox="0 0 24 24" class="yt"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',
  livro: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  chave: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.8-.8-.8-2.8z"/></svg>',
  carro: '<svg viewBox="0 0 24 24"><path d="M5 16h14M3 13l2-5h14l2 5v4H3z"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg>',
  relogio: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  lista: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  caixa: '<svg viewBox="0 0 24 24"><path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M12 4v12M6 10l6 6 6-6M4 20h16"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 20V8M6 14l6-6 6 6M4 4h16"/></svg>',
  dinheiro: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
  sino: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.4 1.6-2 3-2s2.4.6 3 2M14 9.5h4M14 12.5h4M14 15.5h2.5"/></svg>',
  hodometro: '<svg viewBox="0 0 24 24"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><path d="M7 21h10"/></svg>',
  seta: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
  lapis: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  lixo: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
  olho: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  ok: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/></svg>',
  bomba: '<svg viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M3 21h13M6.5 7h6v4h-6z"/><path d="M15 9h1.5a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8.5L18.5 5.5"/></svg>',
  carteira: '<svg viewBox="0 0 24 24"><path d="M3 7.5h15.5A2.5 2.5 0 0 1 21 10v8a2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 18z"/><path d="M3 7.5l11.5-4 1.5 4"/><path d="M21 12.5h-4a1.75 1.75 0 0 0 0 3.5h4"/></svg>',
  cadeado: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
  aerofolio: '<svg viewBox="0 0 24 24"><path d="M2.5 9.5h19l-2 2.5h-15z"/><path d="M7 12v4M17 12v4M4 18h16"/></svg>',
  roda: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/><path d="M12 7v3.7M12 13.3V17M7 12h3.7M13.3 12H17"/></svg>',
};
// Ícone de documento (troca do visual da ficha: branco = CRLV novo, verde = antigo)
const iconeDoc = cor => `<svg viewBox="0 0 24 24" class="doc-ico"><path d="M6 2.5h8.5L19 7v14.5H6z" fill="${cor}"/><path d="M14.5 2.5V7H19M8.8 11h7.4M8.8 14h7.4M8.8 17h4.6"/></svg>`;
const trocaDoc = atual => `<div class="doc-troca" role="radiogroup" aria-label="Visual do documento">${[['branco', '#ffffff', 'Documento branco (CRLV novo)'], ['verde', '#bfe2c4', 'Documento verde (antigo)']].map(([k, cor, t]) =>
  `<button role="radio" aria-checked="${atual === k}" data-cfg="documento:${k}" class="${atual === k ? 'ativo' : ''}" title="${t}" aria-label="${t}">${iconeDoc(cor)}</button>`).join('')}</div>`;
// Combustíveis = bicos da bomba (cor do bico)
const COMBUSTIVEIS = [['etanol', 'Etanol', '#1f9d55'], ['gasolina', 'Gasolina comum', '#f2c200'], ['premium', 'Gasolina premium', '#d62828']];
const COMB_POR_ID = Object.fromEntries(COMBUSTIVEIS.map(([k, n, c]) => [k, { nome: n, cor: c }]));
// Cor da bomba do painel: estimativa de quanto do tanque já foi usado desde o último abastecimento
// (depois será trocada pela leitura OBD2 do nível de combustível, ver PENDENCIAS L02)
const TANQUE_L = 59;   // tanque do Lancer 2.0 (CY4A)
const KML_PADRAO = { etanol: 7, gasolina: 10, premium: 10.5 };   // sem consumo medido ainda
const CORES_RODAS = [[null, 'Original (prata)', '#a3a9b0'], ['#4a4e54', 'Grafite'], ['#141518', 'Preto'], ['#7a5a32', 'Bronze'], ['#e9eaec', 'Branco'], ['#b8962e', 'Dourado']];
// números digitados com vírgula ("5,89") ou ponto ("5.89")
const numero = s => { s = String(s ?? '').trim(); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s) || 0; };
const fmt = (v, casas) => (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
// Campo de dinheiro preenchido da direita para a esquerda (como maquininha): 5 → 0,05 · 50 → 0,50 · 5000 → 50,00.
// A vírgula se posiciona sozinha; apagar tira o último algarismo. casas = 2 (reais) ou 'litro' (preço do litro).
// v10.5: preço do litro com 2 casas (6-1-9 → 6,19); com 4 algarismos que dariam R$ 20/L ou mais, vira 3 casas (6-1-9-9 → 6,199).
const casasLitro = d => (d.length >= 4 && +d / 100 >= 20 ? 3 : 2);
const fmtLitro = p => fmt(p, Math.round(+p * 1000) % 10 ? 3 : 2);   // preço do litro: 3 casas só se a terceira existir
function mascaraMoeda(el, casas) {
  const litro = casas === 'litro', cs = d => (litro ? casasLitro(d) : casas);
  const vis = d => (d ? fmt(+d / 10 ** cs(d), cs(d)) : '');
  const aplicar = d => {
    d = d.replace(/^0+/, '').slice(0, litro ? 4 : 9);
    el.dataset.d = d;
    el.value = vis(d);
    requestAnimationFrame(() => { try { el.setSelectionRange(el.value.length, el.value.length); } catch {} });
    el.dispatchEvent(new Event('input', { bubbles: true }));   // avisa quem calcula (ex.: litros na bomba)
  };
  el.setAttribute('inputmode', 'numeric');
  const v0 = numero(el.value);
  aplicar(!el.value ? '' : litro ? String(Math.round(v0 * 1000) % 10 ? Math.round(v0 * 1000) : Math.round(v0 * 100)) : String(Math.round(v0 * 10 ** casas)));
  el.addEventListener('beforeinput', e => {
    const t = e.inputType, d = el.dataset.d || '';
    if (t === 'insertText' || t === 'insertReplacementText' || t === 'insertFromPaste') {
      e.preventDefault(); aplicar(d + String(e.data ?? e.dataTransfer?.getData('text') ?? '').replace(/\D/g, ''));
    } else if (t.startsWith('delete')) { e.preventDefault(); aplicar(d.slice(0, -1)); }
  });
  // teclados que não mandam "beforeinput" (alguns Android): refaz a partir do que ficou no campo
  el.addEventListener('input', e => {
    if (e.isTrusted && el.value !== vis(el.dataset.d || '')) {
      let d = el.value.replace(/\D/g, '').replace(/^0+/, '');
      if (e.inputType?.startsWith('delete') && d === el.dataset.d) d = d.slice(0, -1);
      aplicar(d);
    }
  }, true);
  el.addEventListener('focus', () => requestAnimationFrame(() => { try { el.setSelectionRange(el.value.length, el.value.length); } catch {} }));
}
ICO.nuvem = '<svg viewBox="0 0 24 24"><path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.6A3.8 3.8 0 0 1 17.5 18.5z"/><path d="M12 16v-5.5M9.5 12.5L12 10l2.5 2.5"/></svg>';
ICO.placa = '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10" rx="1.5"/><path d="M2.5 9.5h19M6 13.5h3M11 13.5h7"/></svg>';
ICO.camera = '<svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
// v10: galeria de fotos, calibragem (luz de pressão dos pneus, como a do painel) e pneu visto de lado
ICO.galeria = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="M3.5 17.5l5-5 4 4 2.5-2.5 5.5 5"/></svg>';
ICO.calib = '<svg viewBox="0 0 24 24"><path d="M6.2 6.5C4.8 8.2 4 10.4 4 12.8c0 2.4.8 4.6 2.2 6.2h11.6c1.4-1.6 2.2-3.8 2.2-6.2 0-2.4-.8-4.6-2.2-6.3"/><path d="M5.5 19h1.6M9 19h1.6M13.4 19H15M16.9 19h1.6"/><path d="M12 8.2v5.3M12 16.2v.1"/></svg>';
ICO.pneu = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg>';
ICO.pdfDoc = '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/></svg>';
// v8: arquivo PDF (faixa vermelha), planilha, carimbo com "+", ajustes, localização, informação, filtro e ordenar
ICO.pdfArq = '<svg viewBox="0 0 24 24" class="ico-pdf"><path d="M15 3H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M15 3v5h5"/><rect x="2.5" y="11.5" width="14" height="7" rx="1.5" fill="#d62828" stroke="none"/><text x="9.5" y="16.9" text-anchor="middle" fill="#fff" stroke="none" font-size="5.6" font-weight="800" font-family="Inter, sans-serif">PDF</text></svg>';
ICO.planilha = '<svg viewBox="0 0 24 24" class="ico-planilha"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9h17M3.5 14.5h17M9.5 3.5v17"/><path d="M3.5 5.5a2 2 0 0 1 2-2h15V9h-17z" fill="#1f8a52" stroke="none" opacity=".85"/></svg>';
ICO.carimboMais = '<svg viewBox="0 0 24 24" class="ico-carimbo"><ellipse cx="10" cy="4.2" rx="3.2" ry="1.9"/><path d="M8.8 6v4.5M11.2 6v4.5"/><path d="M3.5 10.5h13v3.5h-13z"/><path d="M4.5 14v2.2h11V14"/><path d="M3 20h4M9 20h2M13 20h4" stroke-width="2.4"/><path d="M20 2.5v5M17.5 5h5"/></svg>';
ICO.ajustes = '<svg viewBox="0 0 24 24"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></svg>';
ICO.local = '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
ICO.info = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>';
ICO.funil = '<svg viewBox="0 0 24 24"><path d="M3.5 5h17l-6.5 8v6l-4-2v-4z"/></svg>';
ICO.ordenar = '<svg viewBox="0 0 24 24"><path d="M7 4v16M3.5 7.5L7 4l3.5 3.5M17 20V4M13.5 16.5L17 20l3.5-3.5"/></svg>';
ICO.estetica = '<svg viewBox="0 0 24 24"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 15.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z"/></svg>';
// v9: pincel (personalizar), confirmar e documentos pagos (despesas)
// v10.1.1: personalizar = lata de tinta + chave de boca (como os menus de oficina dos jogos de corrida)
ICO.pincel = '<svg viewBox="0 0 24 24" class="ico-perso"><ellipse cx="7" cy="11.2" rx="4.5" ry="1.6"/><path d="M2.5 11.2v8.1c0 .9 2 1.7 4.5 1.7s4.5-.8 4.5-1.7v-8.1"/><path d="M2.9 10.7c.4-3.5 7.8-3.5 8.2 0"/><path d="M9.6 12.7v2.6"/><path d="M14.2 20.05L18.5 8.9A3.4 3.4 0 0 0 20.59 3.08L19.7 5.32 17.47 4.43 18.35 2.2A3.4 3.4 0 0 0 15.9 7.9L11.4 18.95A1.5 1.5 0 0 0 14.2 20.05z"/></svg>';
ICO.paleta = '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.6 1.7-1.6h2A4.6 4.6 0 0 0 21 11c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11.5" r="1.2"/><circle cx="10" cy="7.5" r="1.2"/><circle cx="14.5" cy="7.5" r="1.2"/></svg>';
ICO.placaSem = '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10" rx="1.5"/><path d="M4 18.5L20 5.5"/></svg>';
ICO.placaLado = '<svg viewBox="0 0 24 24"><path d="M2.5 9h19v8h-19z" opacity=".35"/><rect x="3.5" y="11" width="8" height="4.5" rx="1"/></svg>';
ICO.placaCentro = '<svg viewBox="0 0 24 24"><path d="M2.5 9h19v8h-19z" opacity=".35"/><rect x="8" y="11" width="8" height="4.5" rx="1"/></svg>';
ICO.placaFundo = '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10" rx="1.5"/><path d="M2.5 10h19M6 14l3-2 3 2 3-2 3 2"/></svg>';
ICO.check = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
ICO.recibo = '<svg viewBox="0 0 24 24"><path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11h6M9 14.5h3.5"/></svg>';
// Documentos com vencimento: [id, nome, ícone, campo extra]
// dispensa = documento opcional: [texto da opção, carimbo, explicação] (IPVA pode ter isenção; seguro é escolha do dono)
const DOCS = [
  ['ipva', 'IPVA', '<svg viewBox="0 0 24 24"><path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M14.5 7.5c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4.1 0 1.1-1.1 1.9-2.5 1.9-1.2 0-2.1-.5-2.6-1.3M12 5v1.3M12 14.2v1.3"/></svg>', 'valor',
    ['Veículo isento de IPVA', 'Isento', 'A isenção depende da UF (em vários estados, por idade do veículo; também há isenção para PcD, táxi etc.). Confira a regra do seu estado.']],
  ['licenciamento', 'Licenciamento', '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M7 9.5h6M7 13h4"/><path d="M14.5 14.5l1.8 1.8 3.2-3.6"/></svg>', null, null],
  ['seguro', 'Seguro', '<svg viewBox="0 0 24 24"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.4 2.4 4.6-4.9"/></svg>', 'seguradora',
    ['Não tenho seguro', 'Sem seguro', 'O seguro é opcional. Marcado assim, ele não gera alertas.']],
  ['cnh', 'CNH', '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.3 16c.6-1.5 1.7-2.2 3.2-2.2s2.6.7 3.2 2.2M14.5 9.5h4M14.5 12.5h4"/></svg>', null, null],
];
const DOCS_POR_ID = Object.fromEntries(DOCS.map(([k, nome, ico, extra, dispensa]) => [k, { nome, ico, extra, dispensa }]));
// documentos com pagamento (entram em Despesas na data em que foram pagos); a CNH só tem vencimento
const DOCS_PAGOS = ['ipva', 'licenciamento', 'seguro'];
// Versões do Lancer de 10ª geração vendidas no Brasil (o 3D de cada uma virá depois; hoje o modelo é o mesmo)
const VERSOES = ['MT', 'HL', 'HL-T', 'HL-E', 'GT', 'GT AWD'];
const nomeVersao = (v = D.getEstado().veiculo) => `MITSUBISHI/LANCER ${v.versao || 'GT'} 2.0`;
// a placa no 3D muda sozinha: Mercosul, antiga cinza (com UF/município) ou preta (30+ anos de fabricação)
const atualizarPlaca = () => { const v = D.getEstado().veiculo; carro.setPlaca(v.placa, { anoFab: v.anoFab, uf: v.uf, municipio: v.municipio }); };
const UFS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
// Ícones dos filtros de camadas (simples e característicos de cada sistema)
const FICO = {
  geral: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5" opacity=".5"/></svg>',
  carroceria: '<svg viewBox="0 0 24 24"><path d="M2.5 16v-3.2l2.6-.9 3.1-3.6h6.9l3.6 3.6 2.8.9V16"/><path d="M2.5 16h2.3M9.2 16h5.6M19.2 16h2.3"/><circle cx="7" cy="16" r="2.2"/><circle cx="17" cy="16" r="2.2"/></svg>',
  vidros: '<svg viewBox="0 0 24 24"><path d="M10 5.5a6.5 6.5 0 0 0 0 13z"/><path d="M14 8h7M14 12h7M14 16h7"/></svg>',
  mecanica: ICO.chave,
  motor: '<svg viewBox="0 0 24 24"><path d="M7 9h9l2 2h2.5v6H18l-2 2H8.5L6 16.5H4V11h3z"/><path d="M9.5 9V6.5h5V9M12 6.5V4.5M2 13.5h2"/></svg>',
  transmissao: '<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="1.8"/><circle cx="12" cy="5" r="1.8"/><circle cx="18" cy="5" r="1.8"/><circle cx="6" cy="19" r="1.8"/><circle cx="12" cy="19" r="1.8"/><path d="M6 6.8v10.4M12 6.8v10.4M18 6.8V12H6"/></svg>',
  suspensao: '<svg viewBox="0 0 24 24"><path d="M6 3h12M6 21h12"/><path d="M8 5.5l8 1.7-8 1.7 8 1.7-8 1.7 8 1.7-8 1.7 8 1.7-8 1.7"/></svg>',
  freios: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="13.5" r="7.5"/><circle cx="10.5" cy="13.5" r="2.2"/><path d="M14.5 3.3a10 10 0 0 1 6.2 6.4"/><path d="M15 7.5l2.4-2.4"/></svg>',
  direcao: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.3 10.5l6.6 1M20.7 10.5l-6.6 1M12 14.2v6.6"/></svg>',
  eletrica: '<svg viewBox="0 0 24 24"><path d="M13.5 2.5L4.5 14h7l-1 7.5 9-11.5h-7z"/></svg>',
  interior: '<svg viewBox="0 0 24 24"><path d="M7.5 3.5h4a1 1 0 0 1 1 1.1L11.7 13H18a1 1 0 0 1 1 1.2l-.7 3.3H8L6.4 14z"/><path d="M9 17.5l-1 3.5M17 17.5l1 3.5"/></svg>',
};
// Ícones dos itens de manutenção programada (cartões do livro)
const SICO = {
  oleo: '<svg viewBox="0 0 24 24"><path d="M3.5 10h8.5l2 2h3.5l3-2v1.2L16 17H3.5z"/><path d="M6.5 10V7.5h3V10"/><path d="M20 15.5s1.2 1.5 1.2 2.3a1.2 1.2 0 0 1-2.4 0c0-.8 1.2-2.3 1.2-2.3z"/></svg>',
  fluido_freio: '<svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  arrefecimento: '<svg viewBox="0 0 24 24"><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7.5M17 6h3M17 9.5h2"/></svg>',
  direcao: FICO.direcao,
  cambio: FICO.transmissao,
  velas: '<svg viewBox="0 0 24 24"><path d="M10 2.5h4V5h-4zM8.5 5h7v4h-7zM10 9h4v6h-4z"/><path d="M12 15v3.5M10 18.5h2.5l-1 2.5"/></svg>',
  filtro_ar: '<svg viewBox="0 0 24 24"><path d="M3 8.5h10.5a3 3 0 1 0-3-3"/><path d="M3 12.5h15a3 3 0 1 1-3 3"/><path d="M3 16.5h6.5"/></svg>',
  filtro_cabine: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M12 10c-.8-3.8 1-6.6 3.8-5.6 2.4.9.9 4.6-1.8 6M14 12c3.8-.8 6.6 1 5.6 3.8-.9 2.4-4.6.9-6-1.8M12 14c.8 3.8-1 6.6-3.8 5.6-2.4-.9-.9-4.6 1.8-6M10 12c-3.8.8-6.6-1-5.6-3.8.9-2.4 4.6-.9 6 1.8"/></svg>',
  rodizio: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5"/></svg>',
};
// O manual (320 págs) foi dividido em partes de 80 páginas para caber no limite de 25 MB por arquivo do GitHub
// (ferramentas/dividir-manual.html). Converte a página do PDF original para a parte certa.
const PAGINAS_POR_PARTE = 80;
const urlManual = pagina => {
  const parte = Math.ceil(pagina / PAGINAS_POR_PARTE);
  return `docs/manual-${parte}.pdf#page=${pagina - (parte - 1) * PAGINAS_POR_PARTE}`;
};
// Novidades de cada versão (a primeira da lista é a atual). Aparece em Configurações → Novidades e abre
// sozinha na primeira vez que o app é aberto numa versão nova. Para publicar uma versão: acrescente no topo.
const NOVIDADES = [
  { versao: '10.16', data: '04/12/2026', titulo: 'Rodas esportivas com diâmetro à escolha', itens: [
    'Quatro rodas novas em Personalizar → Rodas: OZ Superturismo, Enkei NT03, Sport 5 e Rotiform BLQ, no mesmo acabamento das de fábrica.',
    'Nelas você escolhe o diâmetro (16″ a 18″ ou 17″ a 19″) e o pneu muda junto para a medida certa daquele aro, sem mudar a altura do carro.',
    'As rodas de fábrica continuam no tamanho original, indicado com um cadeado.',
    'A lista de rodas rola para o lado, com setas mostrando que há mais opções; com o celular deitado, o painel também rola para baixo.',
    'Os créditos dos autores das rodas estão em Configurações → Sobre.',
  ] },
  // (as 10.12 a 10.14, com as rodas desenhadas por código, não chegaram a ser publicadas: o que ficou delas está aqui)
  { versao: '10.15', data: '02/12/2026', titulo: 'Rodas em 3D de verdade', itens: [
    'As rodas 18″ versão 2 (2016 em diante) e 16″ HL/HLE agora são modelos 3D completos, com o formato real dos raios, do cubo e da borda.',
    'Elas encaixam no pneu e no freio como a roda original, com as porcas nos furos e a calota com o losango; o modelo é baixado só na primeira vez que você escolhe a roda.',
    'As miniaturas em Personalizar → Rodas são fotos do próprio modelo, na cor escolhida.',
    'Os modelos de 18″ agora se chamam 18″ versão 1 (2011–2015) e 18″ versão 2 (2016 em diante), e a versão 2 vem prata de fábrica.',
  ] },
  { versao: '10.11', data: '02/12/2026', titulo: 'Novas rodas no Personalizar', itens: [
    'Personalizar → Rodas agora tem o modelo: 18″ versão 1 (2011–2015, a original), 18″ versão 2 (2016 em diante, raios em Y) e 16″ HL/HLE (5 pares de raios).',
    'Cada modelo vem na cor de fábrica e aceita as mesmas cores de antes.',
    'Escolhendo o aro 16″, os pneus passam para 205/60 R16 (mesmo diâmetro do original); disco e pinça de freio acompanham o aro menor.',
  ] },
  { versao: '10.10', data: '02/12/2026', titulo: 'Lanternas traseiras com detalhe', itens: [
    'Lanternas traseiras com a lente translúcida, como a real: aparecem os refletores redondos cromados que ficam atrás dela (antes era um vermelho chapado).',
  ] },
  { versao: '10.9', data: '01/12/2026', titulo: 'Telas mais enxutas e IPVA parcelado', itens: [
    'IPVA em cota única ou parcelado: informe o 1º vencimento, o valor total e o nº de parcelas; cada parcela tem o botão Pagar e o alerta segue a próxima em aberto.',
    'Registrar serviço: tipo em botões com ícone, data e km lado a lado e serviços feitos em grade.',
    'Configurações numa tela só: uma linha por opção, com ícone.',
    'Revisões: barra do intervalo usado e carimbo menor; toque abre os detalhes.',
    'Alertas: o que nunca foi registrado vira etiqueta no fim.',
    'Veículo: vencimentos no alto; campos vazios ficam escondidos (“+ completar”).',
    'Ícones no catálogo, no histórico e na aba Ganhos; lançar ganhos com o valor no visor.',
  ] },
  { versao: '10.8', data: '01/12/2026', titulo: 'Menu mais discreto e Personalizar mais espaçoso', itens: [
    'O menu de regiões e a barra de partes ficam discretos depois de alguns segundos sem uso; um toque traz de volta (e já vale).',
    'Tocar numa peça fora da região mostrada leva o menu de regiões para a região dela.',
    'Personalizar deitado: o painel ocupa a altura toda; com uma opção aberta, a lista vira só ícones e a escolha ganha espaço.',
    'O título do Personalizar mostra a opção aberta (Cor, Pneus…); a cor personalizada ficou sem cabeçalho e cabe inteira.',
    'Pneus: Todos, Diant. e Tras.',
  ] },
  { versao: '10.7', data: '01/12/2026', titulo: 'Barra nova, Personalizar e enquadramento', itens: [
    'Barra (em pé) e trilho (deitado) iguais: Livro de bordo, Alertas, + no centro, Personalizar e Mais.',
    '“Mais” reúne catálogo, manual, despesas, relatório em PDF, planilha, backup, disposição da tela e configurações.',
    'Personalizar em pé: todas as opções à vista; se a tela for estreita, uma seta indica que há mais para o lado.',
    'Personalizar deitado: lista vertical à esquerda e a escolha aberta ao lado.',
    'O carro inteiro aparece maior, enquadrado pela silhueta real.',
    '“Voltar à vista da zona” não afasta mais a câmera a cada toque.',
  ] },
  { versao: '10.6', data: '01/12/2026', titulo: 'Subitens com ícones e abastecimento na tela deitada', itens: [
    'As partes de cada região (portas, para-lamas, retrovisores…) viraram uma barra de botões com ícone e nome curto, sem abreviar e sem cortar.',
    'Tela deitada: o abastecimento mostra os campos em duas colunas e cabe sem rolar.',
    'Tela deitada: o carro se enquadra fora dos botões de câmera e do filtro.',
  ] },
  { versao: '10.5', data: '01/12/2026', titulo: 'Abastecimento mais rápido e relatório com postos', itens: [
    'Abastecimento compacto: cabe na tela sem rolar, e Cancelar/Salvar ficam sempre à vista.',
    'Ordem nova no visor: valor pago, preço do litro e os litros calculados sozinhos.',
    'Preço do litro com 2 casas (6,19); para 3 casas, digite os 4 números (6199 → 6,199).',
    'Bicos em pílulas, com o bico colorido em miniatura.',
    '“Completei o tanque” começa desmarcado e marca sozinho quando os litros cobrem o que faltava no tanque (você pode mudar).',
    'Relatório em PDF: tabela de abastecimentos (com link do mapa) e quadro dos postos usados. Planilha com colunas de litros, preço, combustível, tanque cheio e localização.',
  ] },
  { versao: '10.4', data: '01/12/2026', titulo: 'Resumo com o último serviço e filtro ao lado do carro', itens: [
    'Tela deitada: o resumo mostra o último serviço (o que foi feito, km, valor e oficina) ao lado do último abastecimento. Os avisos continuam nas luzes do painel e no contador do trilho.',
    'Cada cartão do resumo tem um ícone antes do título (bomba = abastecimento, chave = serviço).',
    'Tela deitada: a lista do filtro (Geral, Carroceria, Mecânica…) abre em duas colunas na área da esquerda e não cobre mais o carro.',
  ] },
  { versao: '10.3', data: '01/12/2026', titulo: 'Resumo e Livro de bordo na tela deitada', itens: [
    'Tela deitada: com nada aberto, a área da esquerda mostra os próximos cuidados e o último abastecimento (toque para abrir).',
    'Livro de bordo abre na área da esquerda, com o carro à vista no palco; em Despesas, a pizza fica ao lado da legenda.',
    'Nome da peça num balão acima do ponto, sempre dentro do palco (não passa mais por baixo dos botões de câmera).',
  ] },
  { versao: '10.2', data: '01/12/2026', titulo: 'Tela deitada em colunas', itens: [
    'Tela deitada (tablet, multimídia, PC): o carro fica num palco à direita (40% da tela) e os menus abrem à esquerda, entre o trilho e o carro.',
    'O painel da zona (peças, histórico, reparos) abre na área da esquerda: o carro continua à vista, com a peça destacada.',
    'Painel de instrumentos de ponta a ponta e mais baixo.',
    'Trilho com atalhos: Alertas (com contador), Personalizar e Despesas.',
    'Botão + em leque: as opções abrem num arco acima e ao lado do botão; o carro fica à vista.',
    'Disposição da tela: automática, sempre em pé ou sempre deitada (botão “Tela” no trilho ou em Configurações).',
    'Formulários abrem na área da esquerda em tablets e multimídias.',
  ] },
  { versao: '10.1.1', data: '17/11/2026', titulo: 'Personalizar com mais opções', itens: [
    'Personalizar → Cor: roda de cores, brilho, RGB e código html, num balão que não cobre o carro (só no 3D; a cor de fábrica fica em Veículo).',
    'Aerofólio num menu logo acima da opção: sem, GT, Duckbill e Evolution (os dois últimos em breve).',
    'Placa: centro, lado, sem placa e fundo personalizado (em breve).',
    'A câmera vai para o que está sendo personalizado e volta ao carro inteiro ao fechar; personalizar começa sem filtro.',
    'Novo ícone de personalizar: lata de tinta e chave de boca.',
    'Subitens do menu em fileira: arraste para os lados (dedo ou mouse) para ver os escondidos.',
    'Setas duplas no menu de regiões e botão para voltar à vista da zona (acima do “carro inteiro”).',
  ] },
  { versao: '10.1', data: '17/11/2026', titulo: 'Ajustes nos pneus', itens: [
    'Pneus com desenho da banda de rodagem em qualquer medida e sempre encaixados no aro.',
    'Pneus na frente e atrás, só na frente ou só atrás.',
    'Qualquer combinação de largura, perfil e aro; fora de ±3% do original aparece um aviso para confirmar.',
    'Painel de alertas: só acendem as luzes em alerta ou vencidas.',
    'Histórico da zona mostra também os serviços programados dela anotados em outra zona (ex.: óleo + rodízio aparece em Rodas).',
  ] },
  { versao: '10', data: '17/11/2026', titulo: 'Pneus e menu novo', itens: [
    'Aviso de calibragem dos pneus no painel (âmbar 2 dias antes, vermelho depois): toque na luz para ver a tabela do manual e marcar como calibrado.',
    'Personalizar → Pneus: largura, perfil e aro só com medidas que servem no Lancer; o 3D muda o pneu e o aro na hora.',
    'Menu de regiões no visual da barra inferior, com fonte de menu de jogo e títulos sem cortes (“…”).',
    'Subitens numa fileira com rolagem (em pé) ou numa lista à esquerda (deitado), sem cobrir o carro.',
    'Zoom de cada região na peça escolhida, aproveitando a tela em pé e deitada.',
    'Anotar serviço: “Tirar foto” abre a câmera; a zona do carro acompanha os serviços programados marcados.',
    'Livro de bordo ao lado do botão + e painel de alertas do tamanho dos avisos nas telas deitadas.',
  ] },
  { versao: '9.1', data: '10/11/2026', titulo: 'Ajustes de tela', itens: [
    'Telas largas (tablet, multimídia, PC): menu vertical à esquerda com o + embaixo (abre para o lado), filtro no canto inferior direito e o carro à direita.',
    'Grade de engenharia deitada no chão, na altura dos pneus, sumindo suavemente nas bordas (claro e escuro).',
    'O editor do hodômetro e os balões não saem mais da tela.',
  ] },
  { versao: '9', data: '10/11/2026', titulo: 'Nova barra inferior', itens: [
    'Barra de navegação embaixo: Catálogo, Livro de bordo (abre na última aba vista) e Manual.',
    'Botão + no canto: lançar abastecimento, anotar serviço ou lançar ganhos.',
    'Personalizar: toque e segure o carro, ajuste e confirme (✓) ou cancele (✕).',
    'Botão para enquadrar o carro inteiro, acima do filtro.',
    'A bomba do painel muda de cor (verde, amarelo, vermelho) conforme o tempo e os km desde o último abastecimento.',
    'Despesas com gráfico maior e IPVA, licenciamento e seguro pagos (anote em Veículo → Vencimentos).',
    'Livro de bordo sem o piscar escuro ao trocar de aba ou tocar nos itens.',
    'Peças: abre sem o teclado; diagramas começam do topo e o “voltar” fica sempre à vista.',
    'Fundo do 3D com grade de engenharia e vinheta.',
  ] },
  { versao: '8', data: '09/11/2026', titulo: 'Livro de bordo', itens: [
    'Personalizar em carrossel na parte de baixo da tela, sem cobrir o carro.',
    'Botão de filtro compacto: mostra o nome por alguns segundos e depois só o ícone (azul = filtro ativo).',
    'Consumo médio (km/L) no painel, ao lado da bomba.',
    'Despesas com gráfico de pizza (toque no combustível para ver o consumo), “Filtrar por” e “Ordenar por”.',
    'Revisões: toque num item para ver o texto completo e o último serviço feito.',
    'Novo tipo de serviço “Estética” (lavagem, polimento, funilaria…) e “i” explicando cada tipo.',
    'Título do serviço gerado automaticamente (opcional) e valores digitados como na maquininha em todos os campos.',
    'Localização do posto no abastecimento.',
    'IPVA isento e “sem seguro” nos vencimentos.',
    'Busca no catálogo de peças, confirmação antes de abrir o manual, exportar planilha e gerar PDF.',
    'Menu do carro: “Livro de bordo” e “Lançar ganhos” direto no lançamento.',
  ] },
  { versao: '7', data: '30/10/2026', titulo: 'Lancer Club 67', itens: [
    'Novo nome: Lancer Club 67, com o ícone LC67 na tela inicial do celular.',
    'Nova tela de abertura com o escudo do clube e barra de carregamento.',
    'Novidades da versão: esta tela. Fica em Configurações e abre sozinha na primeira vez em cada versão nova.',
  ] },
  { versao: '6.2', data: '30/10/2026', titulo: 'Abertura mais rápida e segura', itens: [
    'O modelo 3D não é mais baixado de novo a cada atualização.',
    'Barra de progresso do download do modelo 3D.',
    'Se algo falhar ao abrir, a tela mostra o motivo, qual arquivo falhou e os botões “Tentar de novo” e “Limpar cache”.',
  ] },
  { versao: '6.1', data: '30/10/2026', titulo: 'Versão do carro e placa', itens: [
    'Versão do carro na ficha (MT, HL, HL-T, HL-E, GT, GT AWD).',
    'Valores em dinheiro digitados como na maquininha (5-0-0-0 = R$ 50,00).',
    'Placa dianteira no centro ou no lado do motorista (Personalizar).',
    'Placa automática no 3D: Mercosul, antiga cinza ou preta (30+ anos).',
  ] },
  { versao: '6', data: '30/10/2026', titulo: 'Consumo, fotos e vencimentos', itens: [
    'Consumo em km/L com a opção “Completei o tanque”.',
    'Backup pelo compartilhar do celular (Google Drive, e-mail…) e lembrete de backup.',
    'Fotos e notas fiscais nos registros de serviço.',
    'Vencimentos de IPVA, licenciamento, seguro e CNH no painel de alertas.',
    'Relatório em PDF para revenda.',
  ] },
  { versao: '5', data: '30/10/2026', titulo: 'Painel de instrumentos', itens: [
    'Hodômetro moderno ou clássico e luzes de alerta no painel superior.',
    'Registro de abastecimento numa tela com visual de bomba.',
    'Ganhos como motorista de aplicativo e aba Ganhos no livro.',
    'Catálogo, manual e personalização (aerofólio, cor das rodas) na barra inferior.',
  ] },
  { versao: '4', data: '21/10/2026', titulo: 'Histórico mais prático', itens: [
    'Histórico com anos que abrem e fecham.',
    'Menu Ver mais / Editar / Excluir em cada serviço.',
    'Registro de um serviço programado por vez, sem marcar outros por engano.',
  ] },
  { versao: '3', data: '21/10/2026', titulo: 'Nova organização', itens: [
    'Filtro de camadas (motor, freios, suspensão…).',
    'Menu do veículo, livro de manutenção com abas e ficha no estilo CRLV.',
    'Configurações com tema claro, escuro ou do sistema.',
  ] },
];
const VERSAO_APP = `v${NOVIDADES[0].versao} · ${NOVIDADES[0].titulo}`;
function modalNovidades() {
  fecharMenus();
  abrirModal(`${cab('Novidades')}
    <div class="cx-corpo novidades">
      ${NOVIDADES.map((n, i) => `<section class="nov-versao ${i === 0 ? 'atual' : ''}">
        <div class="nov-cab"><b>v${n.versao}</b>${i === 0 ? '<span class="novo">Nova</span>' : ''}<small>${n.data}</small></div>
        <p>${esc(n.titulo)}</p>
        ${i < 2 ? `<ul>${n.itens.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`
          : `<details><summary>Ver ${n.itens.length} mudanças</summary><ul>${n.itens.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`}
      </section>`).join('')}
    </div>
    <div class="cx-rodape"><button class="btn pri" data-acao="fechar-modal">Entendi</button></div>`);
}   // aparece em Configurações (troque junto com VERSAO do sw.js)
const TIPOS = { troca: 'Troca de peça', preventiva: 'Manutenção preventiva', reparo: 'Reparo', inspecao: 'Inspeção', estetica: 'Estética', outro: 'Outro' };
// explicação de cada tipo (botão "i" do formulário)
const TIPOS_INFO = {
  troca: 'Substituição de uma peça: pastilhas, bateria, amortecedor, lâmpada, pneu…',
  preventiva: 'Itens da manutenção programada do manual: óleo, filtros, fluidos, velas, correias, rodízio…',
  reparo: 'Conserto de um defeito ou quebra: vazamento, barulho, peça danificada, pane elétrica…',
  inspecao: 'Verificação sem troca: check-up, diagnóstico com scanner, vistoria, alinhamento e balanceamento conferidos…',
  estetica: 'Cuidados com a aparência: lavagem externa e interna, higienização, polimento, cristalização, funilaria e pintura, martelinho de ouro…',
  outro: 'O que não se encaixa nos outros tipos: acessórios, documentação, guincho, estacionamento…',
};
const CORES = [['Prata', '#8d9399'], ['Cinza grafite', '#4a4e54'], ['Preto', '#15161a'], ['Branco', '#e9eaec'], ['Vermelho', '#9b1420'], ['Azul', '#1d3d7a']];

const ui = {
  zona: null, aba: 'pecas', grupo: null, esq: 0, busca: '', buscaGlobal: false, filtro: 'geral', reg: {}, livrete: false,
  persoSub: null,   // personalizar: opção aberta acima do carrossel (ex.: 'rodas' = cores)
  perso: null,      // personalizando: rascunho { aerofolio, corRodas, placaDianteira } (só é salvo no ✓)
  // livro de bordo: aba aberta, item de revisão aberto, fatia do gráfico tocada e filtros de despesas
  livro: { aba: 'revisoes', editando: false, anos: null, rev: null, fatia: null, desp: { periodo: '12m', cat: 'todas', valor: 'todos', ordem: 'recentes' }, ganhosPeriodo: '3m' },
};
let carro;
const cfg = () => D.getEstado().config;
// Preferências de tela (última aba do livro): chave própria, separada dos dados do usuário
const CHAVE_UI = 'lancer-club-67.ui';
function lerUi() { try { return JSON.parse(localStorage.getItem(CHAVE_UI) || '{}') || {}; } catch { return {}; } }
function gravarUi(campos) { try { localStorage.setItem(CHAVE_UI, JSON.stringify({ ...lerUi(), ...campos })); } catch { /* sem armazenamento */ } }

// ── Inicialização ─────────────────────────────────────────
async function iniciar() {
  D.carregarEstado();
  const abaSalva = lerUi().livroAba;
  if (ABAS_LIVRO.some(([k]) => k === abaSalva)) ui.livro.aba = abaSalva;   // livro abre na última aba vista
  try { await D.carregarCatalogo(); }
  catch (e) { $('#carregando-txt').textContent = 'Não foi possível carregar o catálogo (data/catalogo.json).'; window.lancerAviso?.('Verifique a internet. No PC, abra pelo "Iniciar Lancer Garagem.bat" (servidor local).'); return; }
  $('#carregando-txt').textContent = 'Carregando modelo 3D…';
  carro = new Carro3D($('#cena'), {
    cor: corCarro(),   // v10.1.1: a cor personalizada, se houver
    aoSelecionar: id => abrirZona(id),
    aoPassar: mostrarRotulo,
    aoProgresso: progressoModelo,
  });
  carro.vistas = Object.fromEntries(ZONAS.map(z => [z.id, z.vista]));
  atualizarPlaca();
  window.lancer = { carro, ui, dados: D };   // acesso pelo console do navegador (depuração)
  aplicarTema();
  aplicarModoTela(); $('#nav-tela-modo').textContent = { empe: 'em pé', deitado: 'fixa' }[cfg().modoTela] || 'auto';
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', aplicarTema);
  carro.setPersonalizacao(cfg());   // aerofólio e cor das rodas (aplicados quando o modelo terminar de carregar)
  $('#mais-manual').href = urlManual(6);   // v10.7: o manual abre pelo "Mais" (já é uma escolha deliberada, sem confirmação)
  montarOdometro();
  new ResizeObserver(ajustarCluster).observe($('#cluster'));
  await carro.pronto;
  $('#carregando-txt').textContent = 'Preparando…';
  // daqui em diante uma falha não deixa o app preso em "Carregando": ele abre e avisa
  try { montarInterface(); }
  catch (e) { console.error(e); setTimeout(() => toast('Parte do app não abriu: ' + (e.message || e)), 600); }
  $('#carregando').classList.add('some');
  setTimeout(() => $('#carregando').remove(), 500);
  setTimeout(() => $('#dica').classList.add('some'), 6000);
  // primeira abertura numa versão nova: mostra o que mudou (uma vez só)
  if (cfg().versaoVista !== NOVIDADES[0].versao) {
    setTimeout(() => { if ($('#modal').hidden) modalNovidades(); D.atualizarConfig({ versaoVista: NOVIDADES[0].versao }); }, 900);
  }
}
// barra da tela de abertura enquanto o modelo 3D (12,7 MB) é baixado
function progressoModelo(baixado, total) {
  const mb = v => (v / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  const pct = total ? Math.min(100, Math.round(baixado / total * 100)) : null;
  $('#carregando-txt').textContent = pct !== null ? `Carregando modelo 3D… ${pct}% (${mb(baixado)} de ${mb(total)} MB)` : `Carregando modelo 3D… ${mb(baixado)} MB`;
  $('#carregando-barra').style.width = (pct ?? Math.min(95, baixado / 13.3e6 * 100)) + '%';
}
function montarInterface() {
  // os toques são ligados primeiro: se alguma parte abaixo falhar, o resto do app continua respondendo
  document.addEventListener('click', onClique);
  document.addEventListener('change', onTroca);
  document.addEventListener('keydown', e => {
    const digitando = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if (e.key === 'Escape') {
      if (!$('#modal').hidden) fecharModal();
      else if (menuAberto()) fecharMenus();
      else if (ui.livrete) fecharLivrete();
      else if (ui.perso) fecharPerso(false);
      else if (ui.zona) carro.selecionar(null, true);
    }
    if (digitando || !$('#modal').hidden || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const d = e.key === 'ArrowLeft' ? -1 : 1;
    if (!ui.livrete) passoRegiao(d);
  });
  D.aoMudar(() => { atualizarBarra(); if (ui.zona) renderPainel(); if (ui.livrete) renderLivrete(); });
  // Toque no carro que abre o painel de peças: o celular ainda gera um "clique" no mesmo ponto logo depois,
  // que caía no painel recém-aberto (focava a busca e abria o teclado). Esse clique fantasma é ignorado.
  for (const tipo of ['mousedown', 'click', 'focusin']) document.addEventListener(tipo, e => {
    if (performance.now() - (ui.abriuPainel || 0) > 450 || !e.target.closest?.('#painel')) return;
    e.preventDefault(); e.stopPropagation();
    if (tipo === 'focusin') e.target.blur?.();
  }, true);
  montarToqueLongo();
  renderFab();
  criarPinos();
  $('#pinos').hidden = !cfg().pinos;
  carro.aoQuadro = atualizarPinos;
  renderFiltro();
  montarCarrossel();
  montarDescanso();
  ajustarMargem();
  atualizarBarra();
  // cartão da calibragem: guarda o que foi digitado (o cartão é redesenhado ao trocar o intervalo)
  $('#cor-pop').addEventListener('input', onCorInput);   // balão da cor personalizada
  $('#calib-pop').addEventListener('input', e => { const k = e.target.dataset.calib; if (k && ui.calib) (ui.calib.valores ||= {})[k] = e.target.value; });
  // a fonte do menu (Barlow Condensed) chega depois: reajusta o título quando ela carregar
  document.fonts?.ready.then(() => { ajustarChips(); ajustarTitulo(); ajustarMargem(); for (const el of $('#pinos').children) el._w = 0; });   // remede os balões dos pinos
  ui.montado = true;
}

// Painel superior: hodômetro + luzes de alerta (redesenhado sempre que os dados mudam)
function atualizarBarra() {
  const estilo = cfg().odometro;
  $('#cluster').classList.toggle('classico', estilo === 'classico');
  const v = D.getEstado().veiculo;
  $('#odometro').innerHTML = htmlOdometro(estilo, v.km);
  $('#odometro').setAttribute('aria-label', `Hodômetro: ${D.km(v.km)}. Toque e segure para editar.`);
  const media = D.consumo().media;
  $('#consumo').innerHTML = htmlConsumo(estilo, media);
  $('#consumo').setAttribute('aria-label', media ? `Consumo médio: ${fmt(media, 1)} quilômetros por litro` : 'Consumo médio ainda não medido');
  renderLuzes();
  corBomba();
  renderResumo();
  if (!$('#odo-pop').hidden) renderOdoPop();
}

// ── Bomba do painel: verde (abastecido há pouco), amarelo (já rodou bastante) ou vermelho (faz tempo) ──
// Critério: km rodados desde o último abastecimento ÷ autonomia estimada (litros × consumo médio).
// Os km vêm do hodômetro, quando ele foi atualizado depois do abastecimento, mais o ritmo de uso do carro
// (km por dia dos lançamentos dos últimos 12 meses) nos dias seguintes.
function ritmoKmDia() {
  const e = D.getEstado(), v = e.veiculo, lim = isoData(new Date(Date.now() - 365 * 864e5));
  const pts = [...e.abastecimentos, ...e.registros].filter(x => +x.km && x.data).map(x => [x.data, +x.km]);
  if (+v.km && v.kmData) pts.push([v.kmData, +v.km]);
  const rec = pts.filter(([d]) => d >= lim).sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]);
  if (rec.length >= 2) {
    const [d0, k0] = rec[0], [d1, k1] = rec[rec.length - 1], dias = (new Date(d1) - new Date(d0)) / 864e5;
    if (dias >= 7 && k1 > k0) return Math.min(400, (k1 - k0) / dias);
  }
  return 30;   // sem histórico suficiente: ~900 km por mês
}
function nivelBomba() {
  const ult = D.abastecimentosOrdenados()[0]; if (!ult) return null;
  const v = D.getEstado().veiculo, kml = D.consumo().media || KML_PADRAO[ult.combustivel] || 10;
  // tanque completado = tanque cheio; abastecimento parcial = só o que entrou (estimativa conservadora)
  const litros = ult.cheio !== false ? TANQUE_L : Math.min(TANQUE_L, +ult.litros || TANQUE_L / 2);
  const autonomia = litros * kml, ritmo = ritmoKmDia(), dias = Math.max(0, diasDesde(ult.data) || 0);
  const medido = +ult.km && +v.km >= +ult.km && (v.kmData || '') >= ult.data;
  const km = medido ? +v.km - +ult.km + ritmo * Math.max(0, diasDesde(v.kmData) || 0) : ritmo * dias;
  const frac = km / autonomia;
  return { nivel: frac < 0.4 ? 'verde' : frac < 0.75 ? 'amarelo' : 'vermelho', km: Math.round(km), dias, autonomia: Math.round(autonomia / 10) * 10, medido };
}
const textoNivel = n => `Último abastecimento ${n.dias === 0 ? 'hoje' : `há ${n.dias} dia${n.dias === 1 ? '' : 's'}`} · cerca de ${D.km(n.km)} rodados de ${D.km(n.autonomia)} de autonomia (estimativa)`;
function corBomba() {
  const b = $('.bomba-btn'), n = nivelBomba();
  b.classList.remove('nivel-verde', 'nivel-amarelo', 'nivel-vermelho');
  if (n) b.classList.add('nivel-' + n.nivel);
  b.title = n ? `${textoNivel(n)} · toque para registrar abastecimento` : 'Registrar abastecimento';
  b.setAttribute('aria-label', b.title);
}

// ── Hodômetro (moderno = visor digital de 7 segmentos; clássico = tambores mecânicos) ──
const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
const SEG_RET = { a: [3, 1, 6, 1.7], b: [9.3, 2.6, 1.7, 6.6], c: [9.3, 10.8, 1.7, 6.6], d: [3, 17.3, 6, 1.7], e: [1, 10.8, 1.7, 6.6], f: [1, 2.6, 1.7, 6.6], g: [3, 9.15, 6, 1.7] };
const digito7 = (d, apagado) => `<svg class="seg7 ${apagado ? 'apag' : ''}" viewBox="0 0 13 20" aria-hidden="true"><g transform="skewX(-8) translate(2 0)">${
  Object.entries(SEG_RET).map(([s, [x, y, w, h]]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".85" class="${(d === '-' ? 'g' : SEG[d]).includes(s) ? 'on' : ''}"/>`).join('')}</g></svg>`;
// Consumo médio (km/L) ao lado da bomba, no mesmo visual do hodômetro: "12,3" ou "--,-" sem medição
function htmlConsumo(estilo, media) {
  const txt = media ? fmt(Math.min(media, 99.9), 1) : '--,-';
  const [int, dec] = txt.split(','), ints = int.padStart(2, ' ');
  if (estilo === 'classico') return `<span class="odo odo-classico cons" aria-hidden="true">${[...ints].map(c => `<i>${c.trim()}</i>`).join('')}<b>,</b><i class="ult">${dec}</i><small>km/L</small></span>`;
  return `<span class="odo odo-moderno cons" aria-hidden="true">${[...ints].map(c => c === ' ' ? digito7(0, true) : digito7(c === '-' ? '-' : +c)).join('')}<i class="virg"></i>${digito7(dec === '-' ? '-' : +dec)}<small>km/L</small></span>`;
}
function htmlOdometro(estilo, km) {
  const n = String(Math.max(0, Math.round(+km || 0))), s = n.padStart(6, '0'), lider = s.length - n.length;
  if (estilo === 'classico') return `<span class="odo odo-classico" aria-hidden="true">${[...s].map((d, i) => `<i class="${i === s.length - 1 ? 'ult' : ''}">${d}</i>`).join('')}<small>km</small></span>`;
  return `<span class="odo odo-moderno" aria-hidden="true">${[...s].map((d, i) => digito7(+d, i < lider)).join('')}<small>km</small></span>`;
}
// toque curto: dica; toque longo (ou clique direito): editar km e estilo
function montarOdometro() {
  const b = $('#odometro'); let t = null, longo = false;
  const abrir = () => { longo = true; clearTimeout(t); if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(12); abrirOdoPop(); };
  b.addEventListener('pointerdown', () => { longo = false; clearTimeout(t); t = setTimeout(abrir, 550); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => clearTimeout(t));
  b.addEventListener('contextmenu', e => { e.preventDefault(); if (!longo) abrir(); });
  b.addEventListener('click', () => { if (longo) { longo = false; return; } if ($('#odo-pop').hidden) mostrarBalao($('#odo-caixa'), 'Toque e segure para editar', true); });
}
function abrirOdoPop() {
  fecharMenus();
  renderOdoPop();
  $('#odo-pop').hidden = false;
}
function renderOdoPop() {
  const v = D.getEstado().veiculo, est = cfg().odometro;
  $('#odo-pop').innerHTML = `
    <div class="odo-pop-cab"><b>Hodômetro</b><small>${v.kmData ? 'Atualizado em ' + D.dataBR(v.kmData) : 'Sem data de leitura'}</small></div>
    <label class="odo-campo">Quilometragem atual<span><input type="number" inputmode="numeric" data-odo-km value="${esc(v.km || '')}" placeholder="0"><em>km</em></span></label>
    <button class="btn pri bloco" data-acao="salvar-odo">Salvar quilometragem</button>
    <div class="odo-estilos"><span>Estilo do hodômetro</span>
      ${[['moderno', 'Moderno'], ['classico', 'Clássico']].map(([k, t]) => `<button data-cfg="odometro:${k}" class="${est === k ? 'ativo' : ''} ${k}" aria-pressed="${est === k}">${htmlOdometro(k, 12345)}<small>${t}</small></button>`).join('')}
    </div>`;
}

// ── Luzes de alerta (como as do painel do carro): vermelho = vencido, âmbar = em breve, cinza = sem registro ──
// Sem carrossel: se não couberem ao lado do hodômetro, descem para uma linha própria e o painel cresce,
// para nenhum alerta ficar escondido.
function renderLuzes() {
  // v10.1: no painel só acendem as luzes em alerta (âmbar) ou vencidas (vermelho); "sem registro" fica só na lista de alertas
  const al = alertas().filter(l => l.status === 'vencido' || l.status === 'proximo');
  $('#luzes').style.setProperty('--n', Math.max(1, al.length));
  $('#luzes-pista').innerHTML = al.length ? al.map(l => {
    const dica = `${l.nome}: ${textoAlerta(l)}`;
    // calibragem: abre o cartão flutuante logo abaixo da luz (sem trocar de tela)
    return `<button class="luz luz-${l.status}" data-acao="${l.tipo === 'calib' ? 'calibragem' : 'alertas'}" data-luz="${l.id}" role="listitem" title="${esc(dica)}" aria-label="${esc(dica)}">${iconeAlerta(l)}</button>`;
  }).join('') : `<button class="luz luz-ok" data-acao="alertas" role="listitem" title="Nenhum alerta: tudo em dia">${ICO.ok}</button>`;
  // v10.2: contador no atalho "Alertas" do trilho (vermelho se algum estiver vencido)
  const n = $('#nav-alertas-n');
  n.hidden = !al.length; n.textContent = al.length; n.classList.toggle('vencido', al.some(l => l.status === 'vencido'));
  requestAnimationFrame(ajustarCluster);
  if (!$('#calib-pop').hidden) requestAnimationFrame(posicionarCalib);
}

// ── Pneus (v10) ───────────────────────────────────────────
// Manual 9-11: pneu 215/45 R18 89W com 32 psi (220 kPa · 2,2 kgf/cm²) na frente e atrás; estepe compacto T125/70 D16 com
// 60 psi (420 kPa · 4,2 kgf/cm²). O manual traz um valor só, para qualquer carga.
const PNEU_ORIGINAL = '215/45R18';
const PRESSAO = { diant: 32, tras: 32, estepe: 60 };
const PRESSAO_REF = { diant: '220 kPa · 2,2 kgf/cm²', tras: '220 kPa · 2,2 kgf/cm²', estepe: '420 kPa · 4,2 kgf/cm²' };
// v10.1: largura, perfil e aro livres dentro das listas (medidas de mercado de aro 16 a 20). Fora da equivalência de ±3% do
// diâmetro original (650,7 mm), a regra das borracharias, aparece um aviso pedindo confirmação (pode raspar, muda o velocímetro).
// De fábrica: 205/60 R16 (HL/HL-E) e 215/45 R18 (GT/HL-T).
const lerMedida = s => { const m = String(s || '').match(/^(\d{3})\/(\d{2})R(\d{2})$/); return m ? { largura: +m[1], perfil: +m[2], aro: +m[3] } : null; };
const medidaTexto = m => `${m.largura}/${m.perfil}R${m.aro}`;
const fmtMedida = s => String(s || '').replace('R', ' R');
const diametroPneu = m => m.aro * 25.4 + 2 * m.largura * m.perfil / 100;   // mm
const D_ORIGINAL = diametroPneu(lerMedida(PNEU_ORIGINAL));
const OPCOES_PNEU = { largura: [185, 195, 205, 215, 225, 235, 245, 255, 265], perfil: [30, 35, 40, 45, 50, 55, 60, 65], aro: [16, 17, 18, 19, 20] };
const LIMITE_EQUIV = 0.03;
const difPneu = s => diametroPneu(lerMedida(s || PNEU_ORIGINAL)) / D_ORIGINAL - 1;
// medidas salvas (dianteiros e traseiros); sem pneuTras (v10) = a mesma da frente
const valida = s => (lerMedida(s) ? s : null);
function medidasPneu(c = cfg()) {
  const diant = valida(c.pneu), tras = c.pneuTras === undefined ? diant : valida(c.pneuTras);
  return { diant: diant || PNEU_ORIGINAL, tras: tras || PNEU_ORIGINAL };
}
// as mesmas medidas no formato da config (null = original), com os traseiros sempre preenchidos
function pneusCfg(c = cfg()) {
  const { diant, tras } = medidasPneu(c), sem = s => (s === PNEU_ORIGINAL ? null : s);
  return { pneu: sem(diant), pneuTras: sem(tras) };
}
// Especificações da zona Rodas: medida personalizada (por eixo) e a original
function textoPneuSpec(orig) {
  const { diant, tras } = medidasPneu();
  if (diant === PNEU_ORIGINAL && tras === PNEU_ORIGINAL) return orig;
  return `${diant === tras ? fmtMedida(diant) : `diant. ${fmtMedida(diant)} · tras. ${fmtMedida(tras)}`} (personalizado · original ${orig})`;
}

// ── Calibragem dos pneus (v10): aviso no painel; âmbar 2 dias antes do fim do intervalo, vermelho depois.
// Só a última calibragem fica guardada (config.calibragem); marcar como calibrado apaga a luz.
const INTERVALOS_CALIB = [7, 10, 15, 21, 30];
function statusCalibragem() {
  const c = cfg(), int = +c.calibragemDias || 15, dias = diasDesde(c.calibragem?.data);
  const status = dias === null ? 'sem-registro' : dias > int ? 'vencido' : dias >= int - 2 ? 'proximo' : 'ok';
  return { status, dias, int };
}
function abrirCalibragem() {
  fecharMenus();
  if (!$('#modal').hidden) fecharModal();
  ui.calib = { editarInt: false };
  renderCalib();
  $('#calib-pop').hidden = false;
  posicionarCalib();
}
// logo abaixo da luz de calibragem (ou do painel, quando a luz está apagada); a setinha aponta para a luz
function posicionarCalib() {
  const pop = $('#calib-pop'); if (pop.hidden) return;
  const luz = $('#luzes-pista [data-luz="calib"]') || $('#luzes'), r = luz.getBoundingClientRect(), w = pop.offsetWidth;
  const x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 8)), y = r.bottom + 12;
  pop.style.left = x + 'px'; pop.style.top = y + 'px';
  pop.style.maxHeight = `calc(100dvh - ${y + 12}px)`;
  pop.style.setProperty('--seta', Math.max(18, Math.min(w - 18, r.left + r.width / 2 - x)) + 'px');
}
function renderCalib() {
  const c = cfg(), cal = statusCalibragem(), u = c.calibragem, med = medidasPneu(), fora = [med.diant, med.tras].filter(s => s !== PNEU_ORIGINAL);
  const tmp = ui.calib.valores || {}, val = k => tmp[k] ?? u?.[k] ?? PRESSAO[k];
  const quando = cal.dias === null ? 'Nenhuma calibragem anotada' : cal.dias === 0 ? 'Última calibragem hoje' : `Última calibragem há ${cal.dias} dia${cal.dias > 1 ? 's' : ''}`;
  const falta = cal.int - (cal.dias ?? 0);
  const sub = cal.dias === null ? 'Marque quando calibrar para o app começar a contar'
    : `${D.dataBR(u.data)} · ${cal.status === 'vencido' ? `atrasada ${-falta} dia${-falta > 1 ? 's' : ''}` : falta === 0 ? 'calibrar hoje' : `próxima em ${falta} dia${falta > 1 ? 's' : ''}`}`;
  const linha = (k, nome, medida) => `<div class="cp-linha">
      <span class="cp-rot"><b>${nome}</b><small>${medida}</small></span>
      <span class="cp-campo"><input type="number" inputmode="numeric" min="10" max="99" data-calib="${k}" value="${esc(val(k))}" aria-label="${nome}: pressão em psi"><em>psi</em></span>
      <span class="cp-ref">manual ${PRESSAO[k]} psi<br>${PRESSAO_REF[k]}</span></div>`;
  $('#calib-pop').innerHTML = `
    <div class="cp-cab"><span class="luz luz-${cal.status === 'ok' ? 'ok' : cal.status}">${ICO.calib}</span>
      <div><b>${quando}</b><small>${sub}</small></div>
      <button class="cp-x" data-acao="calib-fechar" title="Fechar" aria-label="Fechar">${ICO.x}</button></div>
    <div class="cp-rolar">
    <div class="cp-int">${ui.calib.editarInt
      ? `<span>Avisar a cada</span><div class="cp-seg" role="radiogroup" aria-label="Intervalo do aviso">${INTERVALOS_CALIB.map(d => `<button role="radio" aria-checked="${cal.int === d}" class="${cal.int === d ? 'ativo' : ''}" data-calib-dias="${d}">${d}</button>`).join('')}<small>dias</small></div>`
      : `<button class="cp-int-btn" data-acao="calib-int" title="Ajustar o intervalo do aviso">Aviso a cada ${cal.int} dias ${ICO.lapis}</button>`}</div>
    <div class="cp-tab">
      ${linha('diant', 'Dianteiros', fmtMedida(med.diant))}${linha('tras', 'Traseiros', fmtMedida(med.tras))}${linha('estepe', 'Estepe', 'T125/70 D16')}
    </div>
    <p class="cp-nota">${!fora.length ? 'Com os pneus frios. O manual traz o mesmo valor para qualquer carga (pág. 9-11).'
      : `Medida ${[...new Set(fora)].map(fmtMedida).join(' e ')} (fora do manual): confirme a pressão na etiqueta da coluna da porta do motorista.`}</p>
    <div class="cp-rodape"><label class="cp-data">Data<input type="date" data-calib="data" value="${esc(tmp.data || D.hoje())}" max="${D.hoje()}"></label>
      <button class="btn pri" data-acao="calib-feito">${ICO.check} Marcar como calibrado</button></div>
    </div>`;
}
function salvarCalibragem() {
  const pop = $('#calib-pop'), v = k => pop.querySelector(`[data-calib="${k}"]`).value;
  const reg = { data: v('data') || D.hoje(), diant: +v('diant') || PRESSAO.diant, tras: +v('tras') || PRESSAO.tras, estepe: +v('estepe') || PRESSAO.estepe };
  if (reg.data > D.hoje()) reg.data = D.hoje();
  fecharMenus();
  D.atualizarConfig({ calibragem: reg });
  const prox = statusCalibragem();
  toast(`Calibragem anotada · próximo aviso em ${Math.max(0, prox.int - 2 - prox.dias)} dias`);
}
// Painel com mais de uma linha: avisa o CSS (separador) e empurra o menu de regiões para baixo
function ajustarCluster() {
  const c = $('#cluster'), luzes = $('#luzes');
  c.classList.toggle('quebrou', luzes.offsetTop > $('#odo-caixa').offsetTop + 8);
  const extra = Math.max(0, c.offsetHeight - (telaLarga() ? 46 : celular() ? 52 : 56));   // deitado (v10.2): painel mais baixo
  if (extra !== ajustarCluster.extra) {
    ajustarCluster.extra = extra;
    document.documentElement.style.setProperty('--extra-topo', extra + 'px');
    if (carro?.pronto) ajustarMargem();
  }
}

// Ícone, texto, ação e carimbo de cada alerta (manutenção, documento, hodômetro, backup)
const iconeAlerta = l => ({ lembrete: SICO[l.id], doc: DOCS_POR_ID[l.doc]?.ico, km: ICO.hodometro, backup: ICO.nuvem, calib: ICO.calib }[l.tipo] || ICO.chave);
function textoAlerta(l) {
  const ha = d => (d > 900 ? 'muito tempo' : d === 1 ? '1 dia' : d + ' dias');
  switch (l.tipo) {
    case 'calib': return l.dias === null ? 'sem registro · toque para anotar' : `última há ${ha(l.dias)}${l.status === 'vencido' ? ' · atrasada' : ''}`;
    case 'doc': return (l.parcela && l.parcela !== 'quitado' ? l.parcela + ' · ' : '') + (l.dias < 0 ? `venceu em ${D.dataBR(l.venc)} (há ${ha(-l.dias)})` : l.dias === 0 ? 'vence hoje' : `vence em ${D.dataBR(l.venc)} (em ${ha(l.dias)})`);
    case 'km': return `última leitura há ${ha(l.dias)} · toque para atualizar`;
    case 'backup': return l.dias === null ? 'nenhum backup feito ainda' : `último backup há ${ha(l.dias)}`;
    default: return l.status === 'sem-registro' ? 'sem registro · toque para anotar' : textoLembrete(l).replace(l.nome + ': ', '');
  }
}
const acaoAlerta = l => ({ doc: `data-doc="${l.doc}"`, km: 'data-acao="atualizar-km"', backup: 'data-acao="backup"', calib: 'data-acao="calibragem"' }[l.tipo] || `data-servico="${l.id}"`);
const carimboAlerta = l => ({ km: '<span class="carimbo proximo"><b>Atualizar</b></span>', backup: '<span class="carimbo proximo"><b>Fazer</b></span>' }[l.tipo]
  || (l.tipo === 'doc' ? carimboDoc(l.status) : carimbo(l.status)));

// ── Resumo na área dos menus da tela deitada, enquanto nada está aberto ──
// v10.3 (L15): dois cartões curtos. v10.4: "Próximos cuidados" saiu (repetia as luzes do painel e o contador do trilho);
// no lugar entrou o último serviço, que faz par com o último abastecimento (oficina e posto). Cada cartão tem um ícone
// antes do título, para ser reconhecido de relance. O CSS esconde o resumo quando abre painel, personalizar, +, filtro ou balão do trilho.
const nDias = n => `${n} dia${n === 1 ? '' : 's'}`;
const haQuanto = d => (d <= 0 ? 'hoje' : d === 1 ? 'ontem' : `há ${nDias(d)}`);
function renderResumo() {
  const el = $('#resumo'); if (!el) return;
  const r = D.registrosOrdenados()[0];
  let servico;
  if (r) {
    // etiquetas (uma linha): os serviços marcados, sem o verbo ("Inspeção do óleo do câmbio" → "Óleo do câmbio"); sem nenhum, a região do carro
    const curto = s => s.replace(/^(troca|inspeção|verificação|substituição|rodízio|limpeza)\s+(d[oa]s?|de)\s+/i, '').replace(/^./, c => c.toUpperCase());
    const nomes = Object.fromEntries(D.lembretes().map(l => [l.id, l.nome])), sv = (r.servicos || []).map(id => nomes[id]).filter(Boolean).map(curto);
    const etiq = sv.length ? [...sv.slice(0, 2), ...(sv.length > 2 ? [`+${sv.length - 2}`] : [])] : [ZONA_POR_ID[r.zona]?.nome].filter(Boolean);
    const total = D.totalRegistro(r);
    servico = `<button class="rs-card rs-servico" data-livro="historico" title="Abrir o histórico">
      <span class="rs-cab"><span class="rs-ico sv">${ICO.chave}</span><span>Serviço</span><small>${haQuanto(diasDesde(r.data))}</small><i>›</i></span>
      <span class="rs-tit">${esc(r.titulo || TIPOS[r.tipo] || 'Serviço')}</span>
      <span class="rs-meta">${[+r.km ? D.km(r.km) : '', total ? D.brl(total) : '', esc(r.oficina || '')].filter(Boolean).join(' · ')}</span>
      ${etiq.length ? `<span class="rs-etiq">${etiq.map(t => `<span${/^\+\d/.test(t) ? ' class="mais"' : ''}>${esc(t)}</span>`).join('')}</span>` : ''}
    </button>`;
  } else servico = `<button class="rs-card rs-servico" data-acao="novo-registro" title="Anotar serviço">
      <span class="rs-cab"><span class="rs-ico sv">${ICO.chave}</span><span>Serviço</span><i class="rs-mais">${ICO.mais}</i></span>
      <small class="rs-vazio">Nenhum anotado · toque para anotar</small></button>`;
  const a = D.abastecimentosOrdenados()[0], n = a && nivelBomba(), d = a && diasDesde(a.data);
  const resta = n ? Math.max(0, n.autonomia - n.km) : 0;
  const abast = `<button class="rs-card rs-abast" data-acao="abastecer" title="Registrar abastecimento">
      <span class="rs-cab"><span class="rs-ico ab">${ICO.bomba}</span><span>Abastecimento</span>${a ? `<small>${haQuanto(d)}</small>` : ''}<i class="rs-mais">${ICO.mais}</i></span>
      ${a ? `<span class="rs-val"><b>${D.brl(+a.total || 0)}</b><small><i style="background:${COMB_POR_ID[a.combustivel]?.cor || '#888'}" title="${COMB_POR_ID[a.combustivel]?.nome || ''}"></i>${fmt(+a.litros || 0, 1)} L · R$ ${fmtLitro(+a.preco || 0)}/L</small></span>
        ${n ? `<span class="rs-tanque nivel-${n.nivel}"><i style="width:${Math.round(resta / n.autonomia * 100)}%"></i></span><small class="rs-aut">≈ ${D.km(resta)} de autonomia</small>` : ''}`
      : '<small class="rs-vazio">Nenhum anotado · toque para registrar</small>'}
    </button>`;
  el.innerHTML = servico + abast;
}

// Painel de alertas (fora do livro): mesmo visual do hodômetro escolhido, com luzes e carimbos
function abrirAlertas() {
  fecharMenus();
  const al = alertas(), v = D.getEstado().veiculo, est = cfg().odometro;
  const cartao = l => `<button class="pi-item" ${acaoAlerta(l)}>
      <span class="luz luz-${l.status}">${iconeAlerta(l)}</span>
      <span class="pi-txt"><b>${esc(l.nome)}</b><small>${esc(textoAlerta(l))}</small></span>${carimboAlerta(l)}</button>`;
  const semDocs = statusDocumentos().filter(d => d.status === 'sem-data').length, cal = statusCalibragem();
  // v10.9: só o que pede ação vira cartão; o que nunca foi registrado vira etiqueta (agrupado no fim)
  const semReg = al.filter(l => l.status === 'sem-registro'), urgentes = al.filter(l => l.status !== 'sem-registro');
  abrirModal(`
    <div class="pi-cab"><div class="pi-tit"><small>Painel de alertas</small><b>${al.length ? `${al.length} aviso${al.length > 1 ? 's' : ''}` : 'Tudo em dia'}</b></div>
      <button class="fechar" data-acao="fechar-modal" title="Fechar">${ICO.x}</button></div>
    <div class="cx-corpo pi-lista pi2">${urgentes.length ? urgentes.map(cartao).join('') : !semReg.length ? `<div class="pi-ok"><span class="luz luz-ok">${ICO.ok}</span><p>Nenhuma manutenção ou documento vencido ou próximo.</p></div>` : ''}
      ${semReg.length ? `<div class="pi-sem"><small>Sem registro · toque para anotar</small><div>${semReg.map(l => `<button ${acaoAlerta(l)} title="${esc(l.nome)}"><span class="luz luz-sem-registro">${iconeAlerta(l)}</span>${esc(curtoServ(l.nome))}</button>`).join('')}</div></div>` : ''}
      ${semDocs ? `<button class="pi-dica" data-livro="veiculo">${ICO.doc}<span>Cadastrar vencimento: ${statusDocumentos().filter(d => d.status === 'sem-data').map(d => d.nome).join(', ')}</span></button>` : ''}
      ${cal.status === 'ok' ? `<button class="pi-dica" data-acao="calibragem">${ICO.calib}<span>Calibragem dos pneus: última há ${cal.dias} dia${cal.dias === 1 ? '' : 's'} · próximo aviso em ${cal.int - 2 - cal.dias} dia${cal.int - 2 - cal.dias === 1 ? '' : 's'}</span></button>` : ''}</div>
    <div class="cx-rodape"><button class="btn" data-acao="lembretes">Ajustar intervalos</button><button class="btn pri" data-livro="revisoes">Ver revisões</button></div>`,
  false, `painel-instr instr-${est}`);
}
// Itens que pedem ação: manutenção vencida/próxima/sem registro, documentos vencendo, hodômetro desatualizado e backup atrasado
const diasDesde = data => (data ? Math.round((new Date(D.hoje() + 'T12:00') - new Date(data + 'T12:00')) / 864e5) : null);
function alertas() {
  const e = D.getEstado(), v = e.veiculo, c = e.config;
  const out = D.lembretes().filter(l => ['vencido', 'proximo', 'sem-registro'].includes(l.status)).map(l => ({ ...l, tipo: 'lembrete' }))
    .sort((a, b) => (a.faltaKm ?? 1e9) - (b.faltaKm ?? 1e9));
  for (const d of statusDocumentos()) if (d.status === 'vencido' || d.status === 'proximo') out.push({ ...d, id: 'doc-' + d.doc, tipo: 'doc' });
  const diasKm = diasDesde(v.kmData) ?? 999;
  if (diasKm > 30) out.push({ id: 'km', tipo: 'km', status: 'proximo', nome: 'Atualizar a quilometragem', dias: diasKm });
  const temDados = e.registros.length + e.abastecimentos.length + e.ganhos.length > 0, diasBk = diasDesde(c.ultimoBackup);
  if (c.backupDias && temDados && (diasBk === null || diasBk >= c.backupDias)) out.push({ id: 'backup', tipo: 'backup', status: 'proximo', nome: 'Fazer backup', dias: diasBk });
  const cal = statusCalibragem();
  if (cal.status !== 'ok') out.push({ id: 'calib', tipo: 'calib', status: cal.status, nome: 'Calibragem dos pneus', dias: cal.dias });
  const peso = { vencido: 0, proximo: 1, 'sem-registro': 2 };
  return out.sort((a, b) => peso[a.status] - peso[b.status]);   // sort estável: mantém a ordem dentro de cada cor
}

// ── Documentos com vencimento (IPVA, licenciamento, seguro, CNH) ──
// v10.9: IPVA em cota única ou parcelado. Parcelado: N parcelas mensais a partir do 1º vencimento (venc), valor = total ÷ N;
// a parcela está paga quando há um pagamento de IPVA do mesmo exercício (ano do 1º vencimento) com o número dela.
function parcelasIpva(doc = D.getEstado().documentos.ipva) {
  if (doc.forma !== 'parcelado' || !doc.venc) return null;
  const n = Math.max(2, Math.min(12, +doc.parcelas || 3)), ano = +doc.venc.slice(0, 4), total = +doc.valor || 0;
  const pags = D.getEstado().pagamentos.filter(p => p.doc === 'ipva' && +p.ano === ano && p.parcela);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(doc.venc + 'T12:00'); d.setMonth(d.getMonth() + i);
    return { n: i + 1, de: n, ano, venc: isoData(d), valor: total ? Math.round(total / n * 100) / 100 : 0, pago: pags.find(p => +p.parcela === i + 1) || null };
  });
}
function statusDocumentos() {
  const docs = D.getEstado().documentos;
  return DOCS.map(([k, nome]) => {
    let venc = docs[k].venc, parcela = null;
    // IPVA parcelado: o vencimento que vale é o da próxima parcela em aberto
    const ps = k === 'ipva' && !docs[k].dispensado ? parcelasIpva(docs[k]) : null;
    if (ps) { const prox = ps.find(p => !p.pago); parcela = prox ? `parcela ${prox.n}/${prox.de}` : 'quitado'; venc = prox ? prox.venc : ps[ps.length - 1].venc; }
    const dias = venc ? -diasDesde(venc) : null;
    // dispensado = IPVA isento ou sem seguro: não gera alerta
    const status = docs[k].dispensado ? 'dispensado' : !venc ? 'sem-data' : parcela === 'quitado' ? 'ok' : dias < 0 ? 'vencido' : dias <= 30 ? 'proximo' : 'ok';
    return { ...docs[k], doc: k, nome, venc, dias, status, parcela };
  });
}
function carimboDoc(status, doc) {
  return { ok: '<span class="carimbo ok"><b>Em dia</b></span>', vencido: '<span class="carimbo vencido"><b>Vencido</b></span>',
    proximo: '<span class="carimbo proximo"><small>Vence em breve</small><b>Atenção</b></span>', 'sem-data': '<span class="carimbo neutro"><b>Cadastrar</b></span>',
    dispensado: `<span class="carimbo neutro"><b>${DOCS_POR_ID[doc]?.dispensa?.[1] || 'Dispensado'}</b></span>` }[status];
}
// rasc = o que está sendo digitado (o modal é redesenhado ao trocar cota única/parcelado, nº de parcelas, data ou valor)
function modalDocumento(k, rasc) {
  const d = { ...D.getEstado().documentos[k], ...rasc }, { nome, ico, extra, dispensa } = DOCS_POR_ID[k], fora = !!d.dispensado;
  const pagos = DOCS_PAGOS.includes(k), pags = pagos ? D.pagamentosOrdenados(k) : [];
  const ipva = k === 'ipva', parc = ipva && d.forma === 'parcelado', ps = parc ? parcelasIpva(d) : null;
  const din = v => (+v ? fmt(+v, 2) : '');
  // v10.9: explicações viraram um "i" (toque abre); IPVA tem cota única ou parcelado, com as parcelas e o botão de pagar cada uma
  abrirModal(`${cab(`${ico} ${nome}`)}
    <div class="cx-corpo doc-modal">
      ${dispensa ? `<div class="doc-disp-l"><label class="doc-dispensa"><input type="checkbox" data-dispensa ${fora ? 'checked' : ''}><span><b>${dispensa[0]}</b></span></label>
        <button type="button" class="info-btn" data-acao="doc-info" aria-label="Saiba mais" title="${esc(dispensa[2])}">${ICO.info}</button></div>
        <p class="doc-info" data-doc-info hidden>${dispensa[2]}</p>` : ''}
      <div class="form form-2" data-docform="${k}" ${fora ? 'hidden' : ''}>
      ${ipva ? `<input type="hidden" name="forma" value="${parc ? 'parcelado' : 'unica'}">
        <div class="cheio seg doc-forma">${[['unica', 'Cota única'], ['parcelado', 'Parcelado']].map(([v, t]) => `<button type="button" data-acao="ipva-forma" data-forma="${v}" class="${(parc ? 'parcelado' : 'unica') === v ? 'ativo' : ''}">${t}</button>`).join('')}</div>` : ''}
      <label class="${extra === 'seguradora' || ipva ? '' : 'cheio'}">${parc ? '1º vencimento' : 'Vencimento'}<input type="date" name="venc" value="${esc(d.venc)}"></label>
      ${ipva ? `<label>${parc ? 'Valor total (R$)' : 'Valor (R$)'}<input name="valor" data-moeda value="${din(d.valor)}" placeholder="0,00" autocomplete="off"></label>` : ''}
      ${parc ? `<label class="cheio doc-nparc">Parcelas<select name="parcelas">${[2, 3, 4, 5, 6, 8, 10, 12].map(n => `<option value="${n}" ${(+d.parcelas || 3) === n ? 'selected' : ''}>${n}× ${+d.valor ? D.brl(Math.round(+d.valor / n * 100) / 100) : ''}</option>`).join('')}</select></label>` : ''}
      ${extra === 'seguradora' ? `<label>Seguradora<input name="seguradora" value="${esc(d.seguradora || '')}" placeholder="opcional"></label>` : ''}
    </div>
    ${ps ? `<div class="ipva-parcs" data-docpags>${ps.map(p => `<div class="ipva-parc ${p.pago ? 'paga' : ''}">
        <b>${p.n}/${p.de}</b><span>${D.dataBR(p.venc)}${p.valor ? ` · ${D.brl(p.valor)}` : ''}</span>
        ${p.pago ? `<small>${ICO.check} paga em ${D.dataBR(p.pago.data).slice(0, 5)}</small>` : `<button type="button" class="btn" data-acao="ipva-pagar" data-parc="${p.n}">Pagar</button>`}</div>`).join('')}</div>` : ''}
    ${pagos ? `<div class="doc-pags" data-docpags ${fora ? 'hidden' : ''}>
      <div class="secao">Pagamentos <small>entram em Despesas</small></div>
      ${pags.length ? `<div class="doc-pag-lista">${pags.map(p => `<button class="doc-pag" data-pag="${p.id}" title="Editar pagamento">
        ${ICO.recibo}<span><b>${nome} ${esc(p.ano || '')}${p.parcela ? ` · parcela ${p.parcela}` : ''}</b><small>pago em ${D.dataBR(p.data)}</small></span><b class="doc-pag-valor">${D.brl(p.valor)}</b>${ICO.lapis}</button>`).join('')}</div>` : ''}
      ${parc ? '' : `<button class="btn" data-acao="pag-novo" data-docpag="${k}">${ICO.mais} Anotar pagamento${d.venc ? ' / renovação' : ''}</button>`}
    </div>` : ''}</div>
    <div class="cx-rodape">${d.venc && !fora ? '<button class="btn perigo" data-acao="doc-limpar" style="margin-right:auto">Remover data</button>' : ''}
      ${d.venc && !fora && !pagos && k !== 'cnh' ? '<button class="btn" data-acao="doc-renovar" title="Avança o vencimento em 1 ano">Renovado (+1 ano)</button>' : ''}
      <button class="btn pri" data-acao="doc-salvar">Salvar</button></div>`);
  // marcar "isento" / "sem seguro" esconde a data e os pagamentos
  $('[data-dispensa]')?.addEventListener('change', e => {
    for (const s of ['[data-docform]', '[data-docnota]']) { const el = $(s); if (el) el.hidden = e.target.checked; }
    document.querySelectorAll('[data-docpags]').forEach(el => { el.hidden = e.target.checked; });
  });
  if (ipva) {
    const v = $('[data-docform] [data-moeda]'); if (v) mascaraMoeda(v, 2);
    // parcelado: mudou a data ou o nº de parcelas → redesenha; digitou o valor → atualiza o valor de cada parcela na hora
    if (parc) {
      const f = $('[data-docform]');
      f.addEventListener('change', e => { if (e.target.name && e.target.name !== 'valor') modalDocumento(k, camposDocumento().campos); });
      f.addEventListener('input', e => {
        if (e.target.name !== 'valor') return;
        const novas = parcelasIpva({ ...d, ...camposDocumento().campos }) || [];
        document.querySelectorAll('.ipva-parc span').forEach((s, i) => { const p = novas[i]; if (p) s.textContent = `${D.dataBR(p.venc)}${p.valor ? ' · ' + D.brl(p.valor) : ''}`; });
      });
    }
  }
}
const maisUmAno = data => { const d = new Date(data + 'T12:00'); d.setFullYear(d.getFullYear() + 1); return isoData(d); };
// campos do formulário de vencimento (data e seguradora)
function camposDocumento() {
  const f = $('[data-docform]'), campos = {};
  f.querySelectorAll('input[name], select[name]').forEach(i => { campos[i.name] = i.hasAttribute('data-moeda') ? (numero(i.value) || '') : i.value.trim(); });
  if (campos.parcelas) campos.parcelas = +campos.parcelas;
  campos.dispensado = !!$('[data-dispensa]')?.checked;   // IPVA isento / sem seguro
  return { k: f.dataset.docform, campos };
}
// Pagamento de IPVA, licenciamento ou seguro: entra em Despesas na data paga; ao anotar, o vencimento pode avançar 1 ano.
// voltar = reabre a janela do documento depois (quando veio de Veículo → Vencimentos)
function modalPagamento(p, voltar = false) {
  const novo = !p.id, k = p.doc, { nome, ico } = DOCS_POR_ID[k], doc = D.getEstado().documentos[k];
  const ult = D.pagamentosOrdenados(k)[0], venc = doc.venc;
  const ano = p.ano || (venc ? +venc.slice(0, 4) : new Date().getFullYear());
  const valor = p.valor ?? (ult?.valor || (k === 'ipva' && +doc.valor) || '');   // sugere o último valor pago
  modalPagamento.atual = p; modalPagamento.voltar = voltar;
  abrirModal(`${cab(`${ico} ${novo ? 'Anotar pagamento' : 'Editar pagamento'} · ${nome}`)}
    <div class="cx-corpo"><div class="form" data-pagform>
      <label>${k === 'seguro' ? 'Vigência (ano)' : 'Exercício (ano)'}<input type="number" inputmode="numeric" name="ano" value="${esc(ano)}"></label>
      <label>Data do pagamento<input type="date" name="data" value="${esc(p.data || D.hoje())}"></label>
      <label class="cheio">Valor pago (R$)<input name="valor" data-moeda value="${valor ? fmt(valor, 2) : ''}" placeholder="0,00" autocomplete="off"></label>
      ${novo && venc ? `<label class="chk-auto cheio"><input type="checkbox" data-pag-renovar checked> Renovar: o vencimento passa de ${D.dataBR(venc)} para ${D.dataBR(maisUmAno(venc))}</label>` : ''}
    </div>
    <p class="aviso-fonte" style="margin-top:10px">O valor entra em Despesas (categoria Documentos) na data do pagamento. Pagou em cotas ou parcelas? Anote cada uma.</p></div>
    <div class="cx-rodape">${novo ? '' : '<button class="btn perigo" data-acao="pag-excluir" style="margin-right:auto">Excluir</button>'}
      <button class="btn" data-acao="pag-cancelar">Cancelar</button><button class="btn pri" data-acao="pag-salvar">${ICO.ok} Salvar</button></div>`);
  mascaraMoeda($('[data-pagform] [data-moeda]'), 2);
}
function textoLembrete(l) {
  if (l.status === 'sem-registro') return `${l.nome}: registre a última vez que foi feito`;
  if (l.status === 'sem-intervalo') return `${l.nome}: defina o intervalo`;
  const p = [];
  if (l.faltaKm !== null) p.push(l.faltaKm <= 0 ? `vencido há ${D.km(-l.faltaKm)}` : `faltam ${D.km(l.faltaKm)}`);
  const dias = n => `${n} dia${n === 1 ? '' : 's'}`;
  if (l.faltaDias !== null) p.push(l.faltaDias <= 0 ? `vencido há ${dias(-l.faltaDias)}` : dias(l.faltaDias));
  return `${l.nome}: ${p.join(' · ')}`;
}

// ── Pinos ─────────────────────────────────────────────────
function criarPinos() {
  $('#pinos').innerHTML = ZONAS.map(z => `<button class="pino" data-pino="${z.id}" title="${esc(z.nome)}"><i></i><span>${esc(z.nome)}</span></button>`).join('');
}
function atualizarPinos() {
  if (!cfg().pinos) return;
  const pos = carro.posicoesTela(), reg = zonasRegiao(), f = filtroAtual();
  // v10.3 (L17): o nome da peça é um balão acima do ponto, mantido dentro da área do carro (deitado: o palco de 40%)
  // e fora dos botões de câmera/filtro; sem espaço acima (menu de regiões e subitens), vai para baixo do ponto
  const m = carro._margem || {}, minX = (m.esq || 0) + 6, maxX = window.innerWidth - (m.direita || 0) - 6;
  let obst;
  for (const el of $('#pinos').children) {
    const id = el.dataset.pino, z = ZONA_POR_ID[id], p = pos[id];
    const mostrar = p && p.visivel && (ui.zona ? ui.zona === id
      : reg.length ? reg.includes(id)
      : f.zonas ? f.zonas.includes(id) && (f.regioes === 'int' || p.frente > -0.1)
      : z.externa && p.frente > -0.1);
    el.classList.toggle('oculto', !mostrar);
    el.classList.toggle('on', ui.zona === id);
    if (!mostrar) continue;
    el.style.transform = `translate(${p.x - 9}px, ${p.y - 9}px)`;
    const w = el._w ||= el.lastElementChild.offsetWidth, h = 24;   // largura do balão (medida uma vez)
    const abaixo = p.y - 15 - h < (m.topo || 0) - 4, top = abaixo ? p.y + 15 : p.y - 15 - h, bot = top + h;
    const x0 = p.x - w / 2, x1 = p.x + w / 2;
    let dx = 0;
    if (x1 > maxX) dx = maxX - x1;
    if (x0 + dx < minX) dx = minX - x0;
    const o = obst ??= $('#filtro').getBoundingClientRect();
    if (o.width && bot > o.top && top < o.bottom && x1 + dx > o.left && x0 + dx < o.right) {
      const a = o.left - 6 - x1, b = o.right + 6 - x0, okA = x0 + a >= minX, okB = x1 + b <= maxX;   // para a esquerda ou a direita dos botões
      if (okA || okB) dx = okA && (!okB || -a < b) ? a : b;
    }
    el.classList.toggle('abaixo', abaixo);
    el.style.setProperty('--dx', Math.round(dx) + 'px');
  }
}

// ── Painel da zona ────────────────────────────────────────
function abrirZona(id) {
  if (id && id !== ui.zona) { ui.aba = 'pecas'; ui.abriuPainel = performance.now(); }   // peça nova: sempre começa em "Peças"
  ui.zona = id; ui.grupo = null; ui.busca = ''; ui.buscaGlobal = false;
  $('#dica').hidden = true;
  document.body.classList.toggle('com-painel', !!id);
  renderChips();
  if (!id) {
    // painel fechado: a câmera se afasta e volta ao enquadramento padrão da região atual
    $('#painel').hidden = true; $('#painel').classList.remove('cheio'); ajustarMargem();
    aplicarRegiao(true, 0); return;
  }
  const z = ZONA_POR_ID[id], f = filtroAtual();
  if (z && f.zonas && !f.zonas.includes(id)) setFiltro(z.filtro, false);   // peça fora do filtro: troca para o sistema dela
  if (z) sincronizarRegiao(id);   // v10.8: peça fora da região do menu: o menu vai para a região dela
  renderPainel();
  $('#painel').hidden = false;
  ajustarMargem();
}
const celular = () => window.innerWidth <= 760;
// Tela larga (16:9, 16:10, 4:3 deitada: tablet, multimídia, PC): menu vertical à esquerda e o carro à direita
// (a mesma condição está no CSS, bloco v9.1). Tela em pé: barra de navegação embaixo.
const LARGO = '(orientation: landscape) and (min-aspect-ratio: 4/3)';
// v10.2: o layout deitado é a classe "largo" no <html> (já posta antes de desenhar, no index.html). Automático pelo formato
// da tela ou fixo em Configurações → Disposição da tela ("em pé" sempre; "deitado" se a tela tiver largura).
const telaLarga = () => document.documentElement.classList.contains('largo');
function aplicarModoTela() {
  const m = cfg().modoTela, mq = matchMedia(LARGO).matches;
  const largo = m === 'empe' ? false : m === 'deitado' ? mq || window.innerWidth >= 640 : mq;
  if (largo === telaLarga()) return false;
  document.documentElement.classList.toggle('largo', largo);
  fecharMenus();
  return true;
}
// v10: as margens vêm das posições reais na tela: em pé, o topo vai até a fileira de subitens.
// v10.2: deitado, o carro fica só no palco da direita (40%), onde estão o menu de regiões e os subitens.
function ajustarMargem() {
  const p = $('#painel');
  document.body.classList.toggle('painel-cheio', !p.hidden && p.classList.contains('cheio'));
  const perso = !$('#perso-lista').hidden, largo = telaLarga();
  posicionarChips();
  const chips = $('#chips'), rc = $('#carrossel').getBoundingClientRect();
  const rch = !perso && chips.childElementCount && getComputedStyle(chips).display !== 'none' ? chips.getBoundingClientRect() : null;
  let topo = rc.bottom + 8, esq = 0;
  if (rch) topo = Math.max(topo, rch.bottom + 8);
  if (largo) {
    // personalizando: a altura do painel de baixo posiciona o balão da cor (que fica na área dos menus, fora do palco)
    // (offsetTop: posição final, sem a animação de entrada do painel)
    if (perso) document.documentElement.style.setProperty('--perso-topo', Math.round(window.innerHeight - $('#perso-lista').offsetTop) + 'px');
    // v10.6: o carro também se enquadra fora da coluna dos botões de câmera (direita) e do botão do filtro (embaixo)
    const cam = $('.cam-reset'), fb = $('.filtro-btn');
    return carro.setMargem(8 + (cam?.offsetWidth ? cam.offsetWidth + 10 : 0), fb ? fb.offsetHeight + 22 : 0, topo, rc.left - 4);
  }
  // personalizando (v10.1.1): o carro fica na área livre acima do painel e dos balões (menu do aerofólio, cor)
  if (perso && p.hidden) {
    const topoLista = $('#perso-lista').offsetTop;   // posição final, sem a animação de entrada
    document.documentElement.style.setProperty('--perso-topo', Math.round(window.innerHeight - topoLista) + 'px');
    let limite = topoLista;
    const flut = $('#perso-lista [data-flut]'); if (flut) limite = Math.min(limite, flut.getBoundingClientRect().top);
    const cp = $('#cor-pop');
    if (!cp.hidden) limite = Math.min(limite, cp.getBoundingClientRect().top);
    return carro.setMargem(0, window.innerHeight - limite + 12, topo, 0);
  }
  // no celular em pé, o carro fica acima da barra de navegação
  if (p.hidden) return carro.setMargem(0, celular() ? $('#nav-inf').offsetHeight + 40 : 0, topo, esq);
  if (celular()) carro.setMargem(0, p.classList.contains('cheio') ? 0 : window.innerHeight * 0.58, topo, esq);
  else carro.setMargem(p.offsetWidth + 12, 0, topo, esq);
}
window.addEventListener('resize', () => {
  if (!carro) return;
  if (aplicarModoTela()) { renderChips(); ajustarCluster(); }   // girou a tela: troca entre o layout em pé e o deitado
  ajustarChips(); ajustarTitulo(); ajustarMargem(); posicionarCalib(); bordasChips();
  if (ui.perso) { posicionarFlut(); desenharRoda(); setasPerso(); }
  // girou a tela (ou mudou o tamanho da janela): reenquadra a região para a nova área livre
  clearTimeout(ajustarMargem.t);
  ajustarMargem.t = setTimeout(() => {
    ajustarChips(); ajustarMargem();   // remede a barra de subitens com a tela já no tamanho final (durante o giro as medidas oscilam)
    if (ui.montado && !ui.zona && !ui.perso) carro.setRegiao(zonasRegiao(), regiaoAtual());
  }, 250);
});

function renderPainel() {
  const z = ZONA_POR_ID[ui.zona]; if (!z) return;
  const nPecas = z.grupos.reduce((s, g) => s + D.pecasDoGrupo(g).length, 0);
  const nReg = D.registrosOrdenados(daZona(z.id)).length;
  const p = $('#painel');
  const rolagem = p.querySelector('.p-corpo')?.scrollTop || 0;
  p.innerHTML = `
    <div class="alca" data-alca></div>
    <div class="p-topo">
      <div class="p-cab">
        <div style="flex:1;min-width:0"><h2>${esc(z.nome)}</h2>
          <div class="p-sub">${z.grupos.length} grupo${z.grupos.length > 1 ? 's' : ''} do catálogo · ${nPecas} linhas de peças</div></div>
        <button class="fechar" data-acao="fechar-zona" title="Fechar">${ICO.x}</button>
      </div>
      <nav class="abas">
        ${[['pecas', 'Peças'], ['historico', 'Histórico', nReg], ['reparos', 'Reparos']].map(([k, t, n]) =>
          `<button class="${ui.aba === k ? 'ativo' : ''}" data-aba="${k}">${t}${n ? `<span class="n">${n}</span>` : ''}</button>`).join('')}
      </nav>
    </div>
    <div class="p-corpo">${ui.aba === 'pecas' ? abaPecas(z) : ui.aba === 'historico' ? abaHistorico(z) : abaReparos(z)}</div>`;
  if (ui.aba === 'pecas' && ui.grupo) montarDiagrama();
  const busca = p.querySelector('[data-busca]');
  if (busca) busca.addEventListener('input', e => { ui.busca = e.target.value; atualizarResultados(z); });
  p.querySelector('.p-corpo').scrollTop = rolagem;
  arrastarAlca();
}

function abaPecas(z) {
  if (ui.grupo) return vistaGrupo(ui.grupo);
  return `
    <div class="busca">${ICO.busca}<input data-busca placeholder="Buscar peça, nº OEM ou referência" value="${esc(ui.busca)}" autocomplete="off"></div>
    <label class="chk"><input type="checkbox" data-acao="busca-global" ${ui.buscaGlobal ? 'checked' : ''}> Buscar no catálogo inteiro</label>
    <div data-resultados>${resultados(z)}</div>`;
}
function resultados(z) {
  const q = ui.busca.trim();
  if (!q) {
    return `<div class="grupos">${z.grupos.map(gid => {
      const g = D.catalogo.grupo[gid], ds = D.catalogo.diagramasDo[gid] || [];
      const n = D.pecasDoGrupo(gid).length;
      return `<button class="grupo-card" data-grupo="${gid}">
        <div class="thumb" style="background-image:url('data/diagramas/${ds[0]?.img}')"></div>
        <div class="gc-txt"><span class="cod">${gid}</span><b>${esc(g?.name)}</b><small>${ds.length} esquema${ds.length > 1 ? 's' : ''} · ${n} peças</small></div></button>`;
    }).join('')}</div>`;
  }
  const norm = s => (s || '').toUpperCase().replace(/[\s\-.]/g, '');
  const nq = norm(q), qq = q.toUpperCase();
  const grupos = ui.buscaGlobal ? D.catalogo.groups.map(g => g.id) : z.grupos;
  const vistos = new Set(), achados = [];
  for (const gid of grupos) for (const p of D.pecasDoGrupo(gid)) {
    const chave = p.oem + gid;
    if (vistos.has(chave)) continue;
    if (norm(p.oem).includes(nq) || norm(p.ref).includes(nq) || (p.sup || []).some(s => norm(s).includes(nq)) || p.desc.toUpperCase().includes(qq) || traduz(p.desc).toUpperCase().includes(qq)) {
      vistos.add(chave); achados.push(p);
    }
    if (achados.length >= 120) break;
  }
  if (!achados.length) return `<div class="vazio">${ICO.busca}<div>Nada encontrado para “${esc(q)}”.</div></div>`;
  return `<div class="p-sub" style="margin-bottom:4px">${achados.length}${achados.length >= 120 ? '+' : ''} resultado(s)</div>` + achados.map(p => linhaPeca(p, true)).join('');
}
function atualizarResultados(z) {
  const el = $('[data-resultados]'); if (el) el.innerHTML = resultados(z);
}

function linhaPeca(p, comGrupo = false) {
  const pt = traduz(p.desc), hist = D.historicoDaPeca(p.oem);
  const prod = D.getEstado().veiculo.producao;
  const na = !D.aplicavel(p.per, prod);
  const idx = encodeURIComponent(JSON.stringify([p.group, p.esq, p.oem, p.ref]));
  return `<div class="linha ${p.alt ? 'alt' : ''} ${na ? 'na' : ''}" data-peca="${idx}">
    <div class="ref">${esc(p.ref)}</div>
    <div class="ds"><b>${esc(pt || p.desc)}</b><small>${pt ? esc(p.desc) + ' · ' : ''}${esc(p.det)}${p.det ? ' · ' : ''}${esc(p.per)}${comGrupo ? ' · grupo ' + p.group : ''}</small>
      ${p.sup ? `<span class="tag sup">substituído por ${p.sup.map(esc).join(', ')}</span>` : ''}
      ${hist.length ? `<span class="tag troca">trocada em ${D.dataBR(hist[0].data)} · ${D.km(hist[0].km)}</span>` : ''}</div>
    <div class="oem">${esc(p.oem)}<small>${p.qty && p.qty !== 'CC' ? 'qtd ' + (+p.qty || p.qty) : ''}${p.usd ? ' · US$ ' + p.usd.toFixed(2) : ''}</small></div>
  </div>`;
}

function vistaGrupo(gid) {
  const g = D.catalogo.grupo[gid], ds = D.catalogo.diagramasDo[gid] || [];
  const d = ds[ui.esq] || ds[0];
  const prod = D.getEstado().veiculo.producao;
  return `
    <div class="grupo-topo"><button class="voltar" data-acao="voltar-grupos" title="Voltar aos diagramas de ${esc(ZONA_POR_ID[ui.zona].nome)}">${ICO.voltar}<span>${esc(ZONA_POR_ID[ui.zona].nome)}</span></button><span class="cod">${gid}</span></div>
    <h3 class="g-tit">${esc(g.name)}</h3><div class="p-sub">${esc(g.en)}</div>
    ${ds.length > 1 ? `<div class="esq-tabs">${ds.map((x, i) => `<button class="${i === ui.esq ? 'ativo' : ''}" data-esq="${i}">Esquema ${x.n}/${x.total}</button>`).join('')}</div>` : '<div style="height:10px"></div>'}
    ${d.applic || d.see ? `<div class="aplic">${d.applic ? 'Aplicação: ' + esc(d.applic) : ''}${d.applic && d.see ? ' · ' : ''}${d.see ? 'Ver também: ' + esc(d.see) : ''}</div>` : ''}
    <div class="diag" data-diag>
      <img src="data/diagramas/${d.img}" alt="Diagrama ${gid} esquema ${d.n}" draggable="false">
      <span class="diag-hint">arraste · role/pinça para zoom</span>
      <div class="diag-ctl">
        <button data-zoom="1.4" title="Aproximar">${ICO.mais}</button>
        <button data-zoom="0.7" title="Afastar">${ICO.menos}</button>
        <button data-zoom="0" title="Ajustar">${ICO.reset}</button>
        <a href="docs/catalogo.pdf#page=${d.page}" target="_blank" rel="noopener" title="Abrir no PDF do catálogo (pág. ${d.page})">${ICO.pdf}</a>
      </div>
    </div>
    ${prod ? `<div class="aplic" style="margin-top:8px">Linhas apagadas não se aplicam à produção ${esc(prod)}.</div>` : ''}
    <div class="tabela">${d.parts.map(p => linhaPeca(p)).join('')}</div>`;
}

// Visualizador com zoom/arrasto (mouse, roda e pinça)
function montarDiagrama() {
  const box = $('[data-diag]'), img = box?.querySelector('img'); if (!img) return;
  const st = { s: 1, x: 0, y: 0, min: 0.2 };
  const aplica = () => { img.style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.s})`; };
  const ajustar = () => {
    const w = box.clientWidth, h = box.clientHeight, iw = img.naturalWidth, ih = img.naturalHeight; if (!iw) return;
    st.s = st.min = Math.min(w / iw, h / ih); st.x = (w - iw * st.s) / 2; st.y = (h - ih * st.s) / 2; aplica();
  };
  const zoom = (f, cx, cy) => {
    const ns = Math.min(4, Math.max(st.min, st.s * f)); const k = ns / st.s;
    st.x = cx - (cx - st.x) * k; st.y = cy - (cy - st.y) * k; st.s = ns; aplica();
  };
  img.complete ? ajustar() : img.addEventListener('load', ajustar);
  box.addEventListener('wheel', e => { e.preventDefault(); const r = box.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.15 : 0.87, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const pts = new Map(); let ultDist = 0, ultToque = 0;
  box.addEventListener('pointerdown', e => {
    if (e.target.closest('.diag-ctl')) return;
    box.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { const t = performance.now(); if (t - ultToque < 300) { const r = box.getBoundingClientRect(); st.s > st.min * 1.5 ? ajustar() : zoom(2.2, e.clientX - r.left, e.clientY - r.top); } ultToque = t; }
  });
  box.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const ant = pts.get(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { st.x += e.clientX - ant.x; st.y += e.clientY - ant.y; aplica(); }
    else if (pts.size === 2) {
      const [a, b] = [...pts.values()], dist = Math.hypot(a.x - b.x, a.y - b.y), r = box.getBoundingClientRect();
      if (ultDist) zoom(dist / ultDist, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      ultDist = dist;
    }
  });
  const fim = e => { pts.delete(e.pointerId); if (pts.size < 2) ultDist = 0; };
  box.addEventListener('pointerup', fim); box.addEventListener('pointercancel', fim);
  box.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => {
    const f = +b.dataset.zoom; f ? zoom(f, box.clientWidth / 2, box.clientHeight / 2) : ajustar();
  }));
}

function abaHistorico(z) {
  const regs = D.registrosOrdenados(daZona(z.id));
  const total = regs.reduce((s, r) => s + D.totalRegistro(r), 0);
  return `
    <div class="resumo">
      <div><b>${regs.length}</b><small>registros</small></div>
      <div><b>${D.brl(total)}</b><small>gasto nesta zona</small></div>
      <div><b>${regs[0] ? D.dataBR(regs[0].data) : '—'}</b><small>último serviço</small></div>
    </div>
    <button class="btn pri bloco" data-acao="novo-registro">${ICO.mais} Registrar serviço ou troca</button>
    ${regs.length ? regs.map(r => cartaoRegistro(r, z.id)).join('') : `<div class="vazio">${ICO.chave}<div>Nenhum serviço registrado em ${esc(z.nome.toLowerCase())}.</div><div class="p-sub">Registre trocas com data, km, peças e valores.</div></div>`}`;
}
function cartaoRegistro(r, zona) {
  // registro de outra zona que aparece aqui por um serviço programado desta zona (ex.: óleo + rodízio → Motor e Rodas)
  const via = zona && r.zona !== zona ? (r.servicos || []).map(s => LEMBRETES_PADRAO.find(l => l.id === s)).filter(l => l?.zona === zona).map(l => l.nome) : [];
  return `<div class="reg">
    ${via.length ? `<div class="reg-via">${ICO.chave}<span>Anotado em <b>${esc(ZONA_POR_ID[r.zona]?.nome || r.zona)}</b> · aparece aqui pelo serviço ${esc(via.join(', '))}</span></div>` : ''}
    <div class="reg-top"><div><b>${esc(r.titulo || TIPOS[r.tipo])}</b>
      <div class="reg-meta">${D.dataBR(r.data)} · ${D.km(r.km)} · ${esc(TIPOS[r.tipo] || '')}${r.oficina ? ' · ' + esc(r.oficina) : ''}</div></div>
      <b>${D.brl(D.totalRegistro(r))}</b></div>
    ${(r.pecas || []).length || +r.maoDeObra ? `<ul>${(r.pecas || []).map(p => `<li><span><span class="mono">${esc(p.oem || '—')}</span> ${esc(p.desc || '')} ×${p.qtd || 1}</span><span>${D.brl((+p.preco || 0) * (+p.qtd || 1))}</span></li>`).join('')}
      ${+r.maoDeObra ? `<li><span>Mão de obra</span><span>${D.brl(r.maoDeObra)}</span></li>` : ''}</ul>` : ''}
    ${(r.servicos || []).length ? `<div>${r.servicos.map(s => `<span class="tag">${esc(D.lembretes().find(l => l.id === s)?.nome || s)}</span>`).join('')}</div>` : ''}
    ${r.obs ? `<div class="obs">${esc(r.obs)}</div>` : ''}
    <div class="reg-acoes"><button data-editar="${r.id}">Editar</button></div>
  </div>`;
}

function abaReparos(z) {
  const lembs = D.lembretes().filter(l => l.zona === z.id);
  const pg = lab => D.catalogo.paginasManual[lab];
  return `
    ${lembs.length ? `<div class="secao">Manutenção programada</div>${lembs.map(l => `
      <div class="lemb"><span class="bola st-${l.status}"></span><div class="lt"><b>${esc(l.nome)}</b>
        <small>${esc(textoLembrete(l).replace(l.nome + ': ', ''))}</small>
        <small>${l.km ? 'a cada ' + D.km(l.km) : ''}${l.km && l.meses ? ' ou ' : ''}${l.meses ? l.meses + ' meses' : ''}${!l.km && !l.meses ? 'sem intervalo definido' : ''} · ${esc(l.detalhe)}</small></div>
        <button class="btn" data-servico="${l.id}" style="padding:6px 10px;font-size:12.5px">Registrar</button></div>`).join('')}` : ''}
    ${z.specs?.length ? `<div class="secao">Especificações</div><dl class="spec">${z.specs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(k === 'Pneu' ? textoPneuSpec(v) : v)}</dd>`).join('')}</dl>` : ''}
    ${z.problemas?.length ? `<div class="secao">Problemas conhecidos</div>
      <p class="aviso-fonte">Relatos frequentes de proprietários e oficinas — confirme sempre com diagnóstico.</p>
      ${z.problemas.map(p => `<div class="prob"><b>${esc(p.t)}</b> <span class="tag ${p.g}">${{ alta: 'atenção alta', media: 'atenção média', baixa: 'atenção baixa' }[p.g]}</span>
        <p><em>Sintoma:</em> ${esc(p.s)}</p><p><em>Causa provável:</em> ${esc(p.c)}</p></div>`).join('')}` : ''}
    ${z.manual?.length ? `<div class="secao">Manual do proprietário</div><div class="lista-links">${z.manual.map(([t, lab]) =>
      `<a href="${urlManual(pg(lab) || 1)}" target="_blank" rel="noopener">${ICO.livro}<span>${esc(t)}</span><small>pág. ${lab}</small></a>`).join('')}</div>` : ''}
    ${z.videos?.length ? `<div class="secao">Vídeos (busca no YouTube)</div><div class="lista-links">${z.videos.map(([t, q]) =>
      `<a href="${videoUrl(q)}" target="_blank" rel="noopener">${ICO.play}<span>${esc(t)}</span><small>YouTube ↗</small></a>`).join('')}</div>` : ''}
    <div class="secao">Catálogo</div><div class="lista-links">${z.grupos.map(gid => `<a href="#" data-grupo="${gid}">${ICO.caixa}<span>${gid} · ${esc(D.catalogo.grupo[gid]?.name)}</span><small>${D.pecasDoGrupo(gid).length} peças</small></a>`).join('')}</div>`;
}

// Bottom sheet: arrastar a alça alterna meia altura / tela cheia
function arrastarAlca() {
  const alca = $('[data-alca]'), p = $('#painel'); if (!alca) return;
  let y0 = null;
  alca.onpointerdown = e => { y0 = e.clientY; alca.setPointerCapture(e.pointerId); };
  alca.onpointerup = e => {
    if (y0 === null) return; const dy = e.clientY - y0; y0 = null;
    if (Math.abs(dy) < 8) p.classList.toggle('cheio');
    else if (dy < 0) p.classList.add('cheio');
    else if (p.classList.contains('cheio')) p.classList.remove('cheio');
    else carro.selecionar(null, true);
    ajustarMargem();
  };
}

// ── Modais ────────────────────────────────────────────────
function abrirModal(html, larga = false, classe = '') {
  const m = $('#modal'); m.innerHTML = `<div class="caixa ${larga ? 'larga' : ''} ${classe}" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false;
}
function fecharModal() {
  if ($('#modal [data-form]')) descartarRascunho();   // registro fechado sem salvar
  $('#modal').hidden = true; $('#modal').innerHTML = '';
}
const cab = t => `<div class="cx-cab"><h3>${t}</h3><button class="fechar" data-acao="fechar-modal">${ICO.x}</button></div>`;

function modalPeca(gid, esq, oem, ref) {
  const d = (D.catalogo.diagramasDo[gid] || []).find(x => x.n === esq);
  const p = d?.parts.find(x => x.oem === oem && x.ref === ref) || D.catalogo.porOem[oem]?.[0];
  if (!p) return;
  const pt = traduz(p.desc), hist = D.historicoDaPeca(p.oem);
  const outros = [...new Set((D.catalogo.porOem[p.oem] || []).map(x => x.group))].filter(g => g !== gid);
  abrirModal(`${cab(esc(pt || 'Peça'))}
    <div class="cx-corpo detalhe-peca">
      <div class="p-sub">${esc(p.desc)}</div>
      <div style="margin:12px 0 14px"><span class="big-oem">${esc(p.oem)}</span><button class="copiar" data-copiar="${esc(p.oem)}">copiar</button></div>
      <dl>
        ${p.sup ? `<dt>Substituto atual</dt><dd><span class="mono">${p.sup.map(esc).join(', ')}</span> <span class="tag sup">supersessão</span></dd>` : ''}
        <dt>Referência</dt><dd class="mono">${esc(p.ref)} (no diagrama)</dd>
        ${p.det ? `<dt>Detalhes</dt><dd>${esc(p.det)}</dd>` : ''}
        <dt>Período</dt><dd>${esc(p.per || '—')}</dd>
        <dt>Qtd. no veículo</dt><dd>${p.qty === 'CC' ? 'conforme necessário' : esc(+p.qty || p.qty || '—')}</dd>
        <dt>Preço ref.</dt><dd>${p.usd ? 'US$ ' + p.usd.toFixed(2) + ' <span class="p-sub">(Amayama, set/2026)</span>' : '—'}</dd>
        <dt>Grupo</dt><dd>${gid} · ${esc(D.catalogo.grupo[gid]?.name)} · esquema ${esq}</dd>
        ${outros.length ? `<dt>Também em</dt><dd>${outros.map(g => `<a href="#" data-grupo="${g}">${g}</a>`).join(', ')}</dd>` : ''}
      </dl>
      <div class="secao">Histórico desta peça</div>
      ${hist.length ? hist.map(cartaoRegistro).join('') : '<div class="p-sub">Nenhuma troca registrada.</div>'}
    </div>
    <div class="cx-rodape">
      <a class="btn" href="https://www.google.com/search?q=${encodeURIComponent('Mitsubishi ' + (p.sup?.[0] || p.oem))}" target="_blank" rel="noopener">${ICO.busca} Pesquisar preço</a>
      <button class="btn pri" data-trocar="${encodeURIComponent(JSON.stringify({ oem: p.sup?.[0] || p.oem, desc: pt || p.desc, ref: p.ref, grupo: gid }))}">${ICO.chave} Registrar troca</button>
    </div>`);
}

// Formulário de registro
let rascunho = null;
function modalRegistro(reg) {
  const v = D.getEstado().veiculo;
  rascunho = reg ? JSON.parse(JSON.stringify(reg)) : { tipo: 'troca', data: D.hoje(), km: v.km || '', zona: ui.zona || 'motor', pecas: [], servicos: [], maoDeObra: '', oficina: '', obs: '', titulo: '', tituloAuto: true };
  // v10: a zona acompanha os serviços programados marcados, até o usuário escolher outra à mão.
  // Registro salvo cuja zona não bate com os serviços = zona escolhida à mão (não é trocada).
  rascunho._zonaManual = !!reg && !(reg.servicos?.length && zonaDosServicos(reg.servicos) === reg.zona);
  renderRegistro();
}
// Zona dos serviços programados marcados: a mais frequente entre eles (empate = a do primeiro marcado)
function zonaDosServicos(servs) {
  const zs = (servs || []).map(s => LEMBRETES_PADRAO.find(l => l.id === s)?.zona).filter(Boolean);
  if (!zs.length) return null;
  const n = {}; zs.forEach(z => { n[z] = (n[z] || 0) + 1; });
  return zs.reduce((a, b) => (n[b] > n[a] ? b : a));
}
// Registros que aparecem no histórico de uma zona: os da zona e os que têm serviço programado dela
// (ex.: óleo + rodízio aparece em Motor e também em Rodas)
const daZona = id => r => r.zona === id || (r.servicos || []).some(s => LEMBRETES_PADRAO.find(l => l.id === s)?.zona === id);
// Título gerado a partir dos serviços programados, das peças ou do tipo + zona (opção "gerar com base nas demais informações")
function gerarTitulo(r) {
  const ls = D.lembretes(), nomes = (r.servicoFixo ? [r.servicoFixo] : r.servicos || []).map(s => ls.find(l => l.id === s)?.nome).filter(Boolean);
  if (nomes.length) return nomes.length > 2 ? `${nomes.slice(0, 2).join(' + ')} + ${nomes.length - 2} serviço${nomes.length > 3 ? 's' : ''}` : nomes.join(' + ');
  const pecas = (r.pecas || []).filter(p => p.desc || p.oem);
  const prefixo = r.tipo === 'troca' || r.tipo === 'preventiva' ? 'Troca' : TIPOS[r.tipo] || 'Serviço';
  if (pecas.length) return `${prefixo}: ${pecas[0].desc || pecas[0].oem}${pecas.length > 1 ? ` e mais ${pecas.length - 1}` : ''}`;
  const z = ZONA_POR_ID[r.zona]?.nome;
  return `${TIPOS[r.tipo] || 'Serviço'}${z ? ' · ' + z : ''}`;
}
const servNome = id => D.lembretes().find(l => l.id === id)?.nome || id;
// v10.9: nome curto do serviço programado, sem o verbo e sem o parêntese ("Troca do fluido de freio (DOT 4)" → "Fluido de freio")
const curtoServ = s => s.replace(/\s*\(.*?\)/g, '').replace(/^(troca|inspeção|verificação|substituição|limpeza)\s+(d[oa]s?|de)\s+/i, '').replace(/^./, c => c.toUpperCase());
const servCurto = id => curtoServ(servNome(id));
// v10.9: tipo do serviço em botões com ícone (o nome completo fica no title)
const TIPO_CURTO = { troca: 'Troca', preventiva: 'Preventiva', reparo: 'Reparo', inspecao: 'Inspeção', estetica: 'Estética', outro: 'Outro' };
const TICO = {
  troca: '<svg viewBox="0 0 24 24"><path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/></svg>',
  preventiva: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  reparo: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.8-.8-.8-2.8z"/></svg>',
  inspecao: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
  estetica: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 5.3 5.8.5-4.4 3.8 1.3 5.6L12 15.3 7.1 18.2l1.3-5.6L4 8.8l5.8-.5z"/></svg>',
  outro: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
};
// v10.9: ícones dos quadros da aba Ganhos
const ICO_GANHO = {
  entra: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  sai: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  saldo: '<svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></svg>',
};
// v10.9: ícones das linhas de Configurações
const CICO = {
  tema: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  tela: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M15.5 2.5l2 1.5-2 1.5M8.5 21.5l-2-1.5 2-1.5"/></svg>',
  odo: '<svg viewBox="0 0 24 24"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 13l4-4"/><circle cx="12" cy="13" r="1.2"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  pino: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/></svg>',
  estrela: TICO.estetica,
};
function renderRegistro() {
  const r = rascunho, novo = !D.getEstado().registros.some(x => x.id === r.id), auto = !!r.tituloAuto;
  const din = v => (+v ? fmt(+v, 2) : '');
  abrirModal(`${cab(novo ? 'Registrar serviço' : 'Editar registro')}
    <div class="cx-corpo"><div class="form form-reg" data-form>
      <div class="cheio reg-tipo"><span class="rot-info">Tipo <button type="button" class="info-btn" data-acao="info-tipo" aria-label="O que é cada tipo" title="O que é cada tipo">${ICO.info}</button></span>
        <div class="tipo-ops" role="radiogroup" aria-label="Tipo">${Object.keys(TIPOS).map(k => `<label class="${r.tipo === k ? 'on' : ''}" title="${esc(TIPOS[k])}">
          <input type="radio" name="tipo" value="${k}" ${r.tipo === k ? 'checked' : ''}>${TICO[k]}<span>${TIPO_CURTO[k]}</span></label>`).join('')}</div></div>
      <div class="info-tipos cheio" data-info-tipo hidden><b>Qual tipo escolher?</b>
        <dl>${Object.entries(TIPOS).map(([k, t]) => `<dt>${t}</dt><dd>${TIPOS_INFO[k]}</dd>`).join('')}</dl></div>
      <label>Data<input type="date" name="data" value="${esc(r.data)}" required></label>
      <label>Quilometragem<input type="number" inputmode="numeric" name="km" value="${esc(r.km)}" placeholder="km"></label>
      <label class="cheio">Zona do carro<select name="zona">${ZONAS.map(z => `<option value="${z.id}" ${r.zona === z.id ? 'selected' : ''}>${esc(z.nome)}</option>`).join('')}</select>
        <small class="zona-nota" data-zona-nota ${!r._zonaManual && r.servicos?.length && !r.servicoFixo ? '' : 'hidden'}>Definida pelos serviços marcados</small></label>
      <div class="titulo-campo cheio">
        <label>Título<input name="titulo" value="${esc(auto ? gerarTitulo(r) : r.titulo)}" placeholder="Ex.: Troca de pastilhas dianteiras" ${auto ? 'disabled' : ''}></label>
        <label class="chk-auto"><input type="checkbox" data-titulo-auto ${auto ? 'checked' : ''}> Gerar com base nas demais informações</label>
      </div>
      <div class="servs servs-grade"><label class="servs-tit">Serviços feitos</label>
        ${r.servicoFixo
          // registro aberto a partir de um item da manutenção programada: só aquele serviço, travado
          ? `<label class="serv-fixo marcado"><input type="checkbox" checked disabled><span class="serv-ico">${SICO[r.servicoFixo] || ICO.chave}</span><span>${esc(servCurto(r.servicoFixo))}</span></label>`
          // mesmos ícones das revisões e do painel de alertas
          : D.lembretes().map(l => `<label class="${r.servicos.includes(l.id) ? 'marcado' : ''}" title="${esc(l.nome)}"><input type="checkbox" data-serv="${l.id}" ${r.servicos.includes(l.id) ? 'checked' : ''}><span class="serv-ico">${SICO[l.id] || ICO.chave}</span><span>${esc(servCurto(l.id))}</span></label>`).join('')}</div>
      <div class="pecas-form"><label>Peças</label>
        ${r.pecas.map((p, i) => `<div class="pf-linha">
          <input data-pf="${i}" data-c="desc" value="${esc((p.oem ? p.oem + ' · ' : '') + (p.desc || ''))}" placeholder="Nº OEM · descrição">
          <input data-pf="${i}" data-c="qtd" type="number" min="1" value="${esc(p.qtd || 1)}" title="Quantidade">
          <input data-pf="${i}" data-c="preco" data-moeda value="${din(p.preco)}" placeholder="R$ unit." title="Preço unitário pago (R$)" autocomplete="off">
          <button class="rm" data-rmpeca="${i}" title="Remover">×</button></div>`).join('')}
        <div class="busca" style="margin:8px 0 0">${ICO.busca}<input data-addpeca placeholder="Adicionar peça do catálogo (nome ou nº OEM)…" autocomplete="off"></div>
        <div data-sugest></div>
        <button class="btn" data-acao="peca-avulsa" style="margin-top:6px;padding:6px 10px;font-size:12.5px">${ICO.mais} Peça sem código</button>
      </div>
      <label>Mão de obra (R$)<input name="maoDeObra" data-moeda value="${din(r.maoDeObra)}" placeholder="0,00" autocomplete="off"></label>
      <label>Oficina / loja<input name="oficina" value="${esc(r.oficina)}"></label>
      <label class="cheio">Observações<textarea name="obs" rows="2" placeholder="Marca usada, garantia, sintomas…">${esc(r.obs)}</textarea></label>
      <div class="fotos-form"><label>Fotos e notas fiscais</label>
        <div class="anexos" data-fotos></div>
        <div class="foto-botoes">
          <label class="btn foto-add">${ICO.camera} Tirar foto<input type="file" accept="image/*" capture="environment" data-addfoto hidden></label>
          <label class="btn foto-add">${ICO.galeria} Galeria<input type="file" accept="image/*" multiple data-addfoto hidden></label>
        </div>
      </div>
    </div></div>
    <div class="cx-rodape">
      ${novo ? '' : `<button class="btn perigo" data-acao="excluir-registro" style="margin-right:auto">Excluir</button>`}
      <b style="align-self:center;margin-right:auto">${D.brl(D.totalRegistro(r))}</b>
      <button class="btn" data-acao="fechar-modal">Cancelar</button>
      <button class="btn pri" data-acao="salvar-registro">Salvar</button>
    </div>`, true);
  const f = $('[data-form]');
  const campoTitulo = f.querySelector('[name=titulo]');
  f.addEventListener('input', e => {
    const t = e.target, val = t.hasAttribute('data-moeda') ? (numero(t.value) || '') : t.value;   // dinheiro: guarda o número
    if (t.name) rascunho[t.name] = val;
    if (t.name === 'tipo') f.querySelectorAll('.tipo-ops label').forEach(l => l.classList.toggle('on', l.contains(t)));
    if (t.dataset.pf !== undefined) {
      const p = rascunho.pecas[+t.dataset.pf];
      if (t.dataset.c === 'desc') { const m = t.value.match(/^([0-9A-Z]{6,12})\s*·\s*(.*)$/); if (m) { p.oem = m[1]; p.desc = m[2]; } else { p.oem = ''; p.desc = t.value; } }
      else p[t.dataset.c] = val;
    }
    $('.cx-rodape b').textContent = D.brl(D.totalRegistro(rascunho));
    if (t.name === 'zona') { rascunho._zonaManual = true; f.querySelector('[data-zona-nota]').hidden = true; }   // escolhida à mão: fica
    if (t.dataset.serv !== undefined) {
      // na ordem em que foram marcados (o empate de zonas fica com o primeiro marcado)
      const id = t.dataset.serv, outros = (rascunho.servicos || []).filter(x => x !== id);
      rascunho.servicos = t.checked ? [...outros, id] : outros;
      t.closest('label').classList.toggle('marcado', t.checked);
      const z = !rascunho._zonaManual && zonaDosServicos(rascunho.servicos);
      if (z) { rascunho.zona = z; f.querySelector('[name=zona]').value = z; }
      f.querySelector('[data-zona-nota]').hidden = !z;
    }
    if (t.matches('[data-titulo-auto]')) {
      rascunho.tituloAuto = t.checked; campoTitulo.disabled = t.checked;
      if (!t.checked) { rascunho.titulo = campoTitulo.value; campoTitulo.focus(); campoTitulo.select(); }
    }
    if (rascunho.tituloAuto) campoTitulo.value = gerarTitulo(rascunho);   // o título acompanha o que é preenchido
    if (t.matches('[data-addpeca]')) sugerirPecas(t.value);
  });
  f.querySelectorAll('[data-moeda]').forEach(i => mascaraMoeda(i, 2));   // 5-0-0-0 → 50,00 (como na bomba)
  renderFotosForm();
  f.querySelectorAll('[data-addfoto]').forEach(inp => inp.addEventListener('change', async e => {
    const arqs = [...e.target.files]; e.target.value = '';
    if (!arqs.length) return;
    toast(arqs.length > 1 ? `Guardando ${arqs.length} fotos…` : 'Guardando foto…');
    for (const a of arqs) {
      try { const id = await Anexos.adicionarFoto(a); (rascunho.anexos ||= []).push(id); (rascunho._novos ||= []).push(id); }
      catch { toast('Não foi possível guardar a foto'); }
    }
    renderFotosForm(); toast(arqs.length > 1 ? 'Fotos adicionadas' : 'Foto adicionada');
  }));
}
// miniaturas do formulário (toque = ampliar; × = remover)
function renderFotosForm() {
  const el = $('[data-fotos]'); if (!el) return;
  el.innerHTML = (rascunho.anexos || []).map(id => `<span class="anexo"><img data-anexo="${id}" data-ver-foto="${id}" alt="Foto anexada">
    <button type="button" class="anexo-rm" data-rmfoto="${id}" title="Remover foto">×</button></span>`).join('');
  Anexos.hidratar(el);
}
// Fotos novas de um registro que não foi salvo são apagadas; as removidas de um registro salvo, só ao salvar
function descartarRascunho() {
  if (!rascunho?._novos?.length) return;
  Anexos.excluir(rascunho._novos).catch(() => {});
  delete rascunho._novos;
}
// Foto em tela cheia (por cima de qualquer janela)
function verFoto(id) {
  const v = document.createElement('div');
  v.className = 'visor-foto'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Foto');
  v.innerHTML = `<img data-anexo="${id}" alt="Foto anexada"><button class="fechar" title="Fechar">${ICO.x}</button>`;
  v.addEventListener('click', () => v.remove());
  document.body.appendChild(v); Anexos.hidratar(v);
}
function sugerirPecas(q) {
  const el = $('[data-sugest]'); q = q.trim();
  if (q.length < 2) { el.innerHTML = ''; return; }
  const norm = s => s.toUpperCase().replace(/[\s\-.]/g, ''), nq = norm(q), qq = q.toUpperCase();
  const z = ZONA_POR_ID[rascunho.zona];
  const ordem = [...(z?.grupos || []), ...D.catalogo.groups.map(g => g.id).filter(g => !z?.grupos.includes(g))];
  const out = [], vistos = new Set();
  for (const gid of ordem) { for (const p of D.pecasDoGrupo(gid)) {
    if (vistos.has(p.oem)) continue;
    if (norm(p.oem).includes(nq) || p.desc.includes(qq) || traduz(p.desc).toUpperCase().includes(qq)) { vistos.add(p.oem); out.push(p); }
    if (out.length >= 30) break; } if (out.length >= 30) break; }
  el.innerHTML = out.length ? `<div class="sugest">${out.map(p => `<button data-sugpeca="${encodeURIComponent(JSON.stringify({ oem: p.sup?.[0] || p.oem, desc: traduz(p.desc) || p.desc, ref: p.ref, grupo: p.group }))}">
    <span class="mono">${esc(p.sup?.[0] || p.oem)}</span><span>${esc(traduz(p.desc) || p.desc)}<br><small style="color:var(--txt3)">${esc(p.desc)} · ${p.group}</small></span></button>`).join('')}</div>` : '';
}

// Atualização rápida do hodômetro (aviso de "quilometragem desatualizada")
function modalKm() {
  const v = D.getEstado().veiculo;
  abrirModal(`${cab('Atualizar quilometragem')}
    <div class="cx-corpo"><div class="form" data-km>
      <label>Quilometragem atual<input type="number" inputmode="numeric" name="km" value="${esc(v.km || '')}" autofocus></label>
      <label>Data da leitura<input type="date" name="kmData" value="${D.hoje()}"></label>
    </div><p class="aviso-fonte" style="margin-top:10px">Os alertas de manutenção por km são calculados a partir deste valor.</p></div>
    <div class="cx-rodape"><button class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn pri" data-acao="salvar-km">Salvar</button></div>`);
}

// ── Abastecimento: tela no visual de uma bomba (visor com total, litros e preço; bicos = combustível) ──
let bomba = null;   // rascunho do abastecimento
const BICO_SVG = `<svg viewBox="0 0 44 60" class="b-bico-svg" aria-hidden="true">
  <path class="mang" d="M22 0v9"/>
  <path class="pega" d="M10 9h22a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5h-4l-3 7h-8l-2-7h-5a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5z"/>
  <path class="gatilho" d="M14 32c0 6 3 9 8 9"/>
  <path class="bico" d="M18 39l-7 18"/>
</svg>`;
function abrirBomba(a) {
  fecharMenus();
  const ultimo = c => D.abastecimentosOrdenados().find(x => x.combustivel === c);
  const comb = a?.combustivel || D.abastecimentosOrdenados()[0]?.combustivel || 'gasolina';
  // v10.5: "Completei o tanque" começa desmarcado num lançamento novo e marca sozinho (cheioAuto) até o usuário mexer nele
  bomba = a ? { ...a, cheio: a.cheio !== false } : { data: D.hoje(), combustivel: comb, total: '', preco: ultimo(comb)?.preco || '', km: '', posto: ultimo(comb)?.posto || '', cheio: false, cheioAuto: true };
  renderBomba();
}
// v10.5: formulário compacto (cabe sem rolar no celular): visor na ordem valor pago → preço do litro → litros (calculado),
// bicos em pílulas com o bico colorido em miniatura, localização num botão ao lado do posto e botões do rodapé sempre à vista
const NOME_BICO = { etanol: ['', 'Etanol'], gasolina: ['Gasolina', 'Comum'], premium: ['Gasolina', 'Premium'] };
function renderBomba() {
  const b = bomba, c = COMB_POR_ID[b.combustivel], novo = !D.getEstado().abastecimentos.some(x => x.id === b.id);
  abrirModal(`<div class="bomba" style="--comb:${c.cor}">
    <div class="b-cab"><span class="b-tit">${ICO.bomba}Abastecimento</span><button class="fechar" data-acao="fechar-modal" title="Fechar">${ICO.x}</button></div>
    <div class="b-visor">
      <label class="b-lin"><span class="b-rot">Valor pago</span><span class="b-lcd"><em>R$</em><input data-b="total" inputmode="decimal" placeholder="0,00" value="${b.total ? fmt(b.total, 2) : ''}" autocomplete="off"></span></label>
      <label class="b-lin"><span class="b-rot">Preço do litro</span><span class="b-lcd"><em>R$</em><input data-b="preco" inputmode="decimal" placeholder="0,00" value="${b.preco ? fmtLitro(b.preco) : ''}" autocomplete="off"></span></label>
      <div class="b-lin"><span class="b-rot">Litros</span><span class="b-lcd b-auto"><output data-b-litros>${fmt(litrosBomba(), 2)}</output></span></div>
    </div>
    <div class="b-bicos" role="radiogroup" aria-label="Combustível (bico)">
      ${COMBUSTIVEIS.map(([k, n, cor]) => `<button role="radio" aria-checked="${k === b.combustivel}" data-bico="${k}" class="b-bico ${k === b.combustivel ? 'ativo' : ''}" style="--cor:${cor}" title="${n}">${BICO_SVG}<span><small>${NOME_BICO[k][0]}</small>${NOME_BICO[k][1]}</span></button>`).join('')}
    </div>
    <div class="b-extra">
      <label>Hodômetro (km)<input data-b="km" type="number" inputmode="numeric" value="${esc(b.km || '')}" placeholder="${esc(D.getEstado().veiculo.km || '')}"></label>
      <label>Data<input data-b="data" type="date" value="${esc(b.data)}"></label>
      <div class="b-posto cheio"><label>Posto (opcional)<input data-b="posto" value="${esc(b.posto || '')}" placeholder="Nome do posto" autocomplete="off"></label>
        ${b.geo ? '' : `<button type="button" class="b-geo" data-acao="geo-salvar" title="Salvar a localização do posto (GPS; faça isso no posto)" aria-label="Salvar a localização do posto">${ICO.local}</button>`}</div>
      ${b.geo ? `<div class="b-local cheio">${ICO.local}<span>Localização salva · ±${fmt(Math.round(b.geo.prec || 0), 0)} m · <a href="https://www.google.com/maps/search/?api=1&query=${b.geo.lat},${b.geo.lng}" target="_blank" rel="noopener">ver no mapa</a></span>
        <button type="button" data-acao="geo-remover">Remover</button></div>` : ''}
      <label class="b-cheio cheio"><input type="checkbox" data-bcheio ${b.cheio ? 'checked' : ''}><span><b>Completei o tanque</b><small data-bcheio-dica>${dicaCheio()}</small></span></label>
    </div>
    ${(() => { const c = D.consumo(), ult = b.id && c.porId[b.id];
      return c.media ? `<div class="b-consumo">${ICO.hodometro}<span>Consumo médio <b>${fmt(c.media, 1)} km/L</b>${ult ? ` · neste abastecimento <b>${fmt(ult, 1)} km/L</b>` : ''}</span></div>` : ''; })()}
    <div class="b-rod">${novo ? '' : `<button class="btn perigo" data-acao="item-excluir" data-item="abast:${b.id}">Excluir</button>`}
      <button class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn pri" data-acao="salvar-bomba">${ICO.ok} Salvar abastecimento</button></div>
  </div>`, false, 'caixa-bomba');
  // o visor calcula os litros enquanto se digita
  $('.bomba').addEventListener('input', e => {
    if (e.target.matches('[data-bcheio]')) { bomba.cheio = e.target.checked; bomba.cheioAuto = false; $('[data-bcheio-dica]').innerHTML = dicaCheio(); return; }
    const k = e.target.dataset.b; if (!k) return;
    bomba[k] = k === 'total' || k === 'preco' ? numero(e.target.value) : e.target.value;
    $('[data-b-litros]').textContent = fmt(litrosBomba(), 2);
    if (bomba.cheioAuto) { bomba.cheio = tanqueCompletado(); $('[data-bcheio]').checked = bomba.cheio; $('[data-bcheio-dica]').innerHTML = dicaCheio(); }
  });
  // valores digitados da direita para a esquerda: total em centavos; preço do litro com 2 casas (ou 3, ver mascaraMoeda)
  mascaraMoeda($('[data-b="total"]'), 2);
  mascaraMoeda($('[data-b="preco"]'), 'litro');
}
const litrosBomba = () => (+bomba.preco > 0 ? +bomba.total / +bomba.preco : 0);
// v10.5: quanto faltava para encher o tanque = km rodados desde o abastecimento anterior ÷ consumo médio (no máximo o tanque).
// Sem o km (ou sem abastecimento anterior com km), null. O tanque conta como completado quando os litros cobrem ~90% do que faltava,
// ou, sem essa estimativa, quando passam de 85% do tanque (~50 L).
function faltavaNoTanque() {
  const b = bomba, km = +b.km; if (!km) return null;
  const ant = D.abastecimentosOrdenados().find(x => x.id !== b.id && +x.km && +x.km < km && x.data <= b.data);
  if (!ant) return null;
  const kml = D.consumo().media || KML_PADRAO[b.combustivel] || 10;
  return Math.min(TANQUE_L, (km - +ant.km) / kml);
}
function tanqueCompletado() {
  const l = litrosBomba(), f = faltavaNoTanque();
  return l > 0 && (l >= TANQUE_L * 0.85 || (f !== null && f >= 5 && l >= f * 0.9));
}
function dicaCheio() {
  const b = bomba;
  if (b.cheioAuto && b.cheio) { const f = faltavaNoTanque(); return `<em>Marcado sozinho: ${fmt(litrosBomba(), 0)} L ${f !== null && litrosBomba() < TANQUE_L * 0.85 ? `cobrem o que faltava no tanque (~${fmt(f, 0)} L)` : '≈ o tanque quase todo'}</em>`; }
  return 'Com o tanque cheio e o km informado, o app calcula o consumo (km/L)';
}

// ── Ganhos como motorista de app: período (normalmente uma semana) e valor recebido ──
const isoData = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
function semana(deslocamento) {   // 0 = esta semana, -1 = semana passada (segunda a domingo)
  const d = new Date(D.hoje() + 'T12:00'); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + 7 * deslocamento);
  const fim = new Date(d); fim.setDate(d.getDate() + 6);
  return [isoData(d), isoData(fim)];
}
function abrirGanho(g) {
  fecharMenus();
  const [ini, fim] = semana(-1), novo = !g;
  g ||= { inicio: ini, fim, valor: '' };
  abrirModal(`${cab(`${ICO.carteira} ${novo ? 'Lançar ganhos' : 'Editar ganhos'}`)}
    <div class="cx-corpo ganho ganho2" data-ganho="${esc(g.id || '')}" title="Quanto o carro rendeu no período: motorista de aplicativo, caronas, ajudas de custo… (os apps fecham por semana)">
      <div class="b-visor ganho-visor"><label class="b-lin"><span class="b-rot">Valor recebido</span><span class="b-lcd"><em>R$</em><input data-g="valor" inputmode="decimal" placeholder="0,00" value="${g.valor ? fmt(g.valor, 2) : ''}" autocomplete="off"></span></label></div>
      <div class="ganho-atalhos"><button class="btn" data-acao="ganho-semana" data-sem="-1">Semana passada</button><button class="btn" data-acao="ganho-semana" data-sem="0">Esta semana</button></div>
      <div class="form form-2">
        <label>Data inicial<input type="date" data-g="inicio" value="${esc(g.inicio)}"></label>
        <label>Data final<input type="date" data-g="fim" value="${esc(g.fim)}"></label>
      </div>
    </div>
    <div class="cx-rodape">${novo ? `<button class="btn" data-livro="ganhos" style="margin-right:auto">Ver lançamentos</button>` : `<button class="btn perigo" data-acao="item-excluir" data-item="ganho:${g.id}" style="margin-right:auto">Excluir</button>`}
      <button class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn pri" data-acao="salvar-ganho">Salvar</button></div>`);
  mascaraMoeda($('[data-g="valor"]'), 2);   // mesmo jeito de digitar dinheiro da bomba
}

// ── Central de configurações ──────────────────────────────
function modalConfig() {
  const c = cfg();
  const seg = (chave, opcoes) => `<div class="seg cfg-seg">${opcoes.map(([v, t]) => `<button data-cfg="${chave}:${v}" class="${c[chave] === v ? 'ativo' : ''}">${t}</button>`).join('')}</div>`;
  // v10.9: uma linha por opção (ícone, nome e a escolha à direita); a explicação de cada uma fica no title
  const linha = (ico, nome, dica, ctl) => `<div class="cfg-l" title="${esc(dica)}"><span class="ico-q">${ico}</span><b>${nome}</b>${ctl}</div>`;
  abrirModal(`${cab('Configurações')}
    <div class="cx-corpo cfg cfg2">
      <div class="secao">Aparência</div>
      ${linha(CICO.tema, 'Tema', 'Claro, escuro ou igual ao modo noturno do aparelho (também muda o fundo do 3D)', seg('tema', [['sistema', 'Sistema'], ['claro', 'Claro'], ['escuro', 'Escuro']]))}
      ${linha(CICO.tela, 'Tela', 'Automática pelo formato da tela; “Em pé” ou “Deitada” fixam o layout (útil em multimídias e tablets)', seg('modoTela', [['auto', 'Auto'], ['empe', 'Em pé'], ['deitado', 'Deitada']]))}
      ${linha(CICO.odo, 'Hodômetro', 'Visual do painel de cima e do painel de alertas · toque e segure o hodômetro para editar o km', seg('odometro', [['moderno', 'Moderno'], ['classico', 'Clássico']]))}
      ${linha(CICO.doc, 'Documento', 'Visual da ficha do veículo: branco (CRLV novo) ou verde (antigo)', seg('documento', [['branco', 'Branco'], ['verde', 'Verde']]))}
      ${linha(CICO.pino, 'Pontos no carro', 'Marcadores clicáveis de cada zona sobre o 3D',
        `<button class="cfg-sw ${c.pinos ? 'on' : ''}" data-cfg="pinos:${!c.pinos}" role="switch" aria-checked="${!!c.pinos}" aria-label="Pontos no carro"><i></i></button>`)}
      <div class="secao">Backup e dados</div>
      <div class="cfg-g">
        <button data-acao="backup" title="No celular: escolha Google Drive, e-mail, WhatsApp…">${ICO.nuvem}<span>Backup agora<small>${c.ultimoBackup ? 'último: ' + D.dataBR(c.ultimoBackup) : 'nunca feito'}</small></span></button>
        <button data-acao="importar">${ICO.up}<span>Restaurar</span></button>
        <button data-acao="relatorio">${ICO.pdfArq}<span>Relatório PDF</span></button>
        <button data-acao="exportar-csv">${ICO.planilha}<span>Planilha CSV</span></button>
      </div>
      ${linha(ICO.sino, 'Lembrar backup', 'Acende uma luz no painel quando passar do prazo. Os dados ficam só neste aparelho; o backup reúne tudo (inclusive as fotos) num arquivo.',
        seg('backupDias', [[7, '7 d'], [15, '15 d'], [30, '30 d'], [0, 'Nunca']]))}
      <div class="secao">Sobre</div>
      <button class="cfg-l cfg-nov" data-acao="novidades"><span class="ico-q">${CICO.estrela}</span><b>Novidades</b><small>v${NOVIDADES[0].versao}</small><i>›</i></button>
      <p class="cfg-sobre">Lancer Club 67 · Mitsubishi Lancer (CY4A) · ${VEICULO_BASE.motor} · catálogo EPC Mitsubishi (Amayama) · manual do proprietário Lancer 2012${carro.modeloReal ? ` · modelo 3D “Mitsubishi Lancer Sedan 2009” por <a href="https://sketchfab.com/3d-models/mitsubishi-lancer-sedan-2009-5219adf1a62b4b7393d3c1fc451be88b" target="_blank" rel="noopener">Nieve5677</a>, <a href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (simplificado; mecânica interna genérica)` : ''} · rodas ${CREDITOS_RODAS.map(([t, a, u]) => `“${t}” por <a href="https://sketchfab.com/3d-models/${u}" target="_blank" rel="noopener">${a}</a>`).join(', ')}, <a href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (adaptadas: miolo, aro de trás e porcas do app)</p>
    </div>`);
}
function aplicarTema() {
  const t = cfg().tema, raiz = document.documentElement;
  if (t === 'sistema') delete raiz.dataset.theme; else raiz.dataset.theme = t === 'claro' ? 'light' : 'dark';
  const escuro = t === 'escuro' || (t === 'sistema' && matchMedia('(prefers-color-scheme: dark)').matches);
  carro?.setFundoEscuro(escuro);
  document.querySelector('meta[name="theme-color"]').content = escuro ? '#121418' : '#1f2d44';
}

// ── Backup: um arquivo com tudo. No celular abre o "compartilhar" do Android (Google Drive, e-mail, WhatsApp…);
// no PC (ou se o compartilhamento não existir) o arquivo é baixado. ──
async function fazerBackup() {
  toast('Preparando backup…');
  let blob;
  try { blob = await D.exportarJSON(); } catch (e) { return toast('Não foi possível gerar o backup'); }
  const nome = `lancer-club-67-backup-${D.hoje()}`;
  // o Android só compartilha alguns tipos de arquivo: tenta .json e, se não der, o mesmo conteúdo como .txt
  const opcoes = [new File([blob], nome + '.json', { type: 'application/json' }), new File([blob], nome + '.txt', { type: 'text/plain' })];
  const arq = navigator.canShare && opcoes.find(f => { try { return navigator.canShare({ files: [f] }); } catch { return false; } });
  if (arq && celular()) {
    try { await navigator.share({ files: [arq], title: 'Backup Lancer Club 67' }); }
    catch (e) { if (e.name === 'AbortError') return toast('Backup cancelado'); baixar(blob, nome + '.json'); }
  } else baixar(blob, nome + '.json');
  D.atualizarConfig({ ultimoBackup: D.hoje() });
  toast('Backup feito');
  if ($('#modal .cfg')) modalConfig(); else if ($('#modal .painel-instr')) abrirAlertas();
}

// Confirmação no visual do app (em vez do confirm() do navegador): sim → executa a ação
function confirmar({ icone = '', titulo, texto, ok, acao }) {
  confirmar.acao = acao;
  abrirModal(`${cab(`${icone} ${titulo}`)}
    <div class="cx-corpo"><p class="conf-txt">${texto}</p></div>
    <div class="cx-rodape"><button class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn pri" data-acao="confirmar-sim">${icone} ${ok}</button></div>`, false, 'caixa-conf');
}
function exportarPlanilha() {
  const e = D.getEstado();
  confirmar({ icone: ICO.planilha, titulo: 'Exportar planilha?', ok: 'Sim, exportar',
    texto: `Será gerado um arquivo de planilha (CSV, abre no Excel e no Google Planilhas) com ${e.registros.length} serviço${e.registros.length === 1 ? '' : 's'} e ${e.abastecimentos.length} abastecimento${e.abastecimentos.length === 1 ? '' : 's'}.`,
    acao: () => { baixar(D.exportarCSV(), `lancer-club-67-historico-${D.hoje()}.csv`); toast('Planilha exportada'); } });
}

// v10.5: abastecimentos no relatório: resumo, tabela de cada abastecimento (com link do mapa quando há localização)
// e "Postos usados" (agrupados pelo nome; sem nome, pela localização a até 150 m)
const linkMapa = g => `https://www.google.com/maps/search/?api=1&query=${g.lat},${g.lng}`;
function distM(a, b) {
  const r = x => x * Math.PI / 180, h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371e3 * Math.asin(Math.sqrt(h));
}
function relatorioAbastecimentos(op, cons, combTotal) {
  const abs = D.abastecimentosOrdenados().slice().reverse(), kml = cons.porId, v = op.valores;
  const lit = abs.reduce((s, a) => s + (+a.litros || 0), 0);
  // preço médio do combustível mais usado (ponderado pelos litros)
  const porComb = {};
  for (const a of abs) { const c = (porComb[a.combustivel] ||= { l: 0, t: 0 }); c.l += +a.litros || 0; c.t += +a.total || 0; }
  const [cPrin, cDados] = Object.entries(porComb).sort((x, y) => y[1].l - x[1].l)[0] || [];
  // postos: mesmo nome (sem diferenciar maiúsculas/espaços) ou, sem nome, localização a até 150 m
  const grupos = [];
  for (const a of abs) {
    const nome = (a.posto || '').trim(), chave = nome.toLowerCase().replace(/\s+/g, ' ');
    let g = chave ? grupos.find(x => x.chave === chave) : a.geo ? grupos.find(x => !x.chave && x.geo && distM(x.geo, a.geo) <= 150) : grupos.find(x => !x.chave && !x.geo);
    if (!g) grupos.push(g = { chave, nome: nome || (a.geo ? 'Sem nome (pela localização)' : 'Não informado'), itens: [], geo: null });
    g.itens.push(a); if (a.geo) g.geo = a.geo;
  }
  const media = (arr, f) => { const xs = arr.map(f).filter(x => x); return xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null; };
  const cel = x => (x === null || x === undefined ? '—' : x);
  return `<h2>Abastecimentos</h2>
    <div class="rel-resumo"><div><b>${abs.length}</b><span>abastecimentos · ${fmt(lit, 0)} L</span></div>
      ${v ? `<div><b>${D.brl(combTotal)}</b><span>gasto com combustível</span></div>` : ''}
      ${cons.media ? `<div><b>${fmt(cons.media, 1)} km/L</b><span>consumo médio em ${D.km(cons.kmRodados)} medidos</span></div>` : ''}
      ${v && cDados?.l ? `<div><b>R$ ${fmt(cDados.t / cDados.l, 2)}</b><span>preço médio · ${esc(COMB_POR_ID[cPrin]?.nome.toLowerCase() || cPrin)}</span></div>` : ''}</div>
    <table class="rel-tab rel-abast"><thead><tr><th>Data</th><th class="num">Km</th><th>Posto</th><th>Combustível</th><th class="num">Litros</th>${v ? '<th class="num">R$/L</th><th class="num">Total</th>' : ''}<th class="num">km/L</th><th>Local</th></tr></thead><tbody>
      ${abs.map(a => `<tr><td>${D.dataBR(a.data)}</td><td class="num">${+a.km ? (+a.km).toLocaleString('pt-BR') : '—'}</td><td>${esc(a.posto || '—')}</td>
        <td>${esc(COMB_POR_ID[a.combustivel]?.nome || a.combustivel)}</td><td class="num">${fmt(a.litros, 2)}</td>
        ${v ? `<td class="num">${fmtLitro(a.preco)}</td><td class="num">${D.brl(+a.total || 0)}</td>` : ''}
        <td class="num">${kml[a.id] ? fmt(kml[a.id], 1) : a.cheio === false ? 'parcial' : '—'}</td><td>${a.geo ? `<a href="${linkMapa(a.geo)}">ver no mapa</a>` : '—'}</td></tr>`).join('')}
    </tbody></table>
    <h2>Postos usados</h2>
    <table class="rel-tab"><thead><tr><th>Posto</th><th class="num">Vezes</th><th class="num">Litros</th>${v ? '<th>Preço médio do litro</th>' : ''}<th class="num">km/L médio</th><th>Último</th><th>Local</th></tr></thead><tbody>
      ${grupos.sort((x, y) => y.itens.length - x.itens.length).map(g => { const l = g.itens.reduce((s, a) => s + (+a.litros || 0), 0), k = media(g.itens, a => kml[a.id]);
        // preço médio separado por combustível (etanol e gasolina juntos não dizem nada)
        const pc = {}; for (const a of g.itens) { const c = (pc[a.combustivel] ||= { l: 0, t: 0 }); c.l += +a.litros || 0; c.t += +a.total || 0; }
        const precos = Object.entries(pc).filter(([, c]) => c.l).sort((x, y) => y[1].l - x[1].l).map(([cb, c]) => `${NOME_BICO[cb]?.[1] || cb} ${fmt(c.t / c.l, 2)}`).join(' · ');
        return `<tr><td>${esc(g.nome)}</td><td class="num">${g.itens.length}</td><td class="num">${fmt(l, 1)}</td>${v ? `<td>${precos || '—'}</td>` : ''}
          <td class="num">${cel(k && fmt(k, 1))}</td><td>${D.dataBR(g.itens[g.itens.length - 1].data)}</td><td>${g.geo ? `<a href="${linkMapa(g.geo)}">ver no mapa</a>` : '—'}</td></tr>`; }).join('')}
    </tbody></table>`;
}

// ── Relatório para revenda: página de impressão → "Salvar como PDF" do navegador ──
function modalRelatorio() {
  fecharMenus();
  abrirModal(`${cab(`${ICO.pdfArq} Gerar relatório em PDF?`)}
    <div class="cx-corpo">
      <p class="conf-txt">Será gerado um relatório para revenda com os dados do carro, a manutenção programada e todo o histórico de serviços.</p>
      <p class="aviso-fonte">Na janela que abrir, escolha <b>Salvar como PDF</b>. Antes, escolha o que mostrar:</p>
      <div class="servs rel-opcoes">
        <label><input type="checkbox" data-rel="valores" checked> Mostrar valores pagos</label>
        <label><input type="checkbox" data-rel="consumo" checked> Mostrar consumo e abastecimentos</label>
        <label><input type="checkbox" data-rel="dono"> Mostrar nome do proprietário</label>
        <label><input type="checkbox" data-rel="placa" checked> Mostrar placa e chassi</label>
      </div>
    </div>
    <div class="cx-rodape"><button class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn pri" data-acao="gerar-relatorio">${ICO.pdfArq} Sim, gerar PDF</button></div>`);
}
function gerarRelatorio(op) {
  const e = D.getEstado(), v = e.veiculo, regs = D.registrosOrdenados().reverse(), cons = D.consumo();
  const total = regs.reduce((s, r) => s + D.totalRegistro(r), 0), combTotal = e.abastecimentos.reduce((s, a) => s + (+a.total || 0), 0);
  const linhaDado = (k, x) => x ? `<tr><th>${k}</th><td>${esc(x)}</td></tr>` : '';
  const ordem = { vencido: 0, proximo: 1, ok: 2, 'sem-registro': 3, 'sem-intervalo': 4 };
  const rotulo = { vencido: 'Vencido', proximo: 'Vence em breve', ok: 'Em dia', 'sem-registro': 'Sem registro', 'sem-intervalo': 'Intervalo não definido' };
  const el = document.createElement('div'); el.id = 'relatorio';
  el.innerHTML = `
    <header><div><h1>Histórico de manutenção</h1><p>Mitsubishi Lancer ${esc(v.versao || 'GT')} · 2.0 Sedan (CY4A) · motor ${VEICULO_BASE.motor}</p></div>
      <div class="rel-data">Emitido em ${D.dataBR(D.hoje())}</div></header>
    <section class="rel-dados"><table>
      ${op.placa ? linhaDado('Placa', v.placa) + linhaDado('Chassi', v.chassi) : ''}
      ${linhaDado('Ano fabricação / modelo', [v.anoFab, v.anoModelo].filter(Boolean).join(' / '))}
      ${linhaDado('Cor', (CORES.find(([, c]) => c === v.cor) || [])[0])}
      ${linhaDado('Quilometragem atual', `${D.km(v.km)}${v.kmData ? ' (leitura de ' + D.dataBR(v.kmData) + ')' : ''}`)}
      ${op.dono ? linhaDado('Proprietário', v.proprietario) : ''}
    </table>
    <div class="rel-resumo"><div><b>${regs.length}</b><span>serviços registrados</span></div>
      ${regs.length ? `<div><b>${D.dataBR(regs[0].data)}</b><span>primeiro registro</span></div>` : ''}
      ${op.valores ? `<div><b>${D.brl(total)}</b><span>investido em manutenção</span></div>` : ''}
      ${op.consumo && cons.media ? `<div><b>${fmt(cons.media, 1)} km/L</b><span>consumo médio medido</span></div>` : ''}</div></section>
    <h2>Manutenção programada</h2>
    <table class="rel-tab"><thead><tr><th>Item</th><th>Intervalo</th><th>Última vez</th><th>Situação</th></tr></thead><tbody>
      ${D.lembretes().sort((a, b) => ordem[a.status] - ordem[b.status]).map(l => `<tr><td>${esc(l.nome)}</td>
        <td>${[l.km ? D.km(l.km) : '', l.meses ? l.meses + ' meses' : ''].filter(Boolean).join(' ou ') || '—'}</td>
        <td>${l.ultimo ? `${D.dataBR(l.ultimo.data)} · ${D.km(l.ultimo.km)}` : '—'}</td><td class="rel-${l.status}">${rotulo[l.status]}</td></tr>`).join('')}
    </tbody></table>
    <h2>Serviços realizados</h2>
    ${regs.length ? `<table class="rel-tab"><thead><tr><th>Data</th><th>Km</th><th>Serviço</th><th>Peças (nº original)</th><th>Oficina</th>${op.valores ? '<th class="num">Valor</th>' : ''}</tr></thead><tbody>
      ${regs.map(r => `<tr><td>${D.dataBR(r.data)}</td><td class="num">${(+r.km || 0).toLocaleString('pt-BR')}</td>
        <td><b>${esc(r.titulo || TIPOS[r.tipo])}</b><br><small>${esc(ZONA_POR_ID[r.zona]?.nome || '')}${(r.anexos || []).length ? ' · com foto/nota' : ''}</small></td>
        <td><small>${(r.pecas || []).map(p => esc(`${p.oem || ''} ${p.desc || ''}`.trim())).join('<br>') || '—'}</small></td><td>${esc(r.oficina || '—')}</td>
        ${op.valores ? `<td class="num">${D.brl(D.totalRegistro(r))}</td>` : ''}</tr>`).join('')}
    </tbody>${op.valores ? `<tfoot><tr><td colspan="5">Total</td><td class="num">${D.brl(total)}</td></tr></tfoot>` : ''}</table>` : '<p>Nenhum serviço registrado.</p>'}
    ${op.consumo && e.abastecimentos.length ? relatorioAbastecimentos(op, cons, combTotal) : ''}
    <footer>Gerado pelo app Lancer Club 67 a partir dos registros feitos pelo proprietário. Não é documento oficial; notas fiscais e fotos ficam com o proprietário.</footer>`;
  document.getElementById('relatorio')?.remove();
  document.body.appendChild(el);
  document.body.classList.add('imprimindo');
  const limpar = () => { document.body.classList.remove('imprimindo'); el.remove(); window.removeEventListener('afterprint', limpar); };
  window.addEventListener('afterprint', limpar);
  setTimeout(() => window.print(), 100);
}

function modalLembretes() {
  const ls = D.lembretes();
  abrirModal(`${cab('Manutenção programada')}
    <div class="cx-corpo">
      <p class="aviso-fonte">Intervalos do manual (tabela de fluidos). Itens sem intervalo no manual ficam para você definir — o Livrete de Bordo traz o plano completo.</p>
      ${ls.map(l => `<div class="lemb"><span class="bola st-${l.status}"></span><div class="lt"><b>${esc(l.nome)}</b>
        <small>${esc(textoLembrete(l).replace(l.nome + ': ', ''))}${l.ultimo ? ' · último: ' + D.dataBR(l.ultimo.data) + ' com ' + D.km(l.ultimo.km) : ''}</small>
        <small>${esc(l.detalhe)}</small>
        <div style="display:flex;gap:6px;margin-top:6px;align-items:center;font-size:12px;color:var(--txt2)">a cada
          <input data-lkm="${l.id}" type="number" value="${l.km ?? ''}" placeholder="km" style="width:90px;padding:5px 7px;border:1px solid var(--borda);border-radius:7px;background:var(--sup2)"> km ou
          <input data-lmes="${l.id}" type="number" value="${l.meses ?? ''}" placeholder="meses" style="width:70px;padding:5px 7px;border:1px solid var(--borda);border-radius:7px;background:var(--sup2)"> meses</div></div>
        <button class="btn" data-servico="${l.id}" style="padding:6px 10px;font-size:12.5px">Registrar</button></div>`).join('')}
    </div>
    <div class="cx-rodape"><button class="btn pri" data-acao="salvar-lembretes">Salvar intervalos</button></div>`);
}

// Catálogo completo: seções que abrem e fecham + busca digitável (grupo, peça, nº OEM ou referência)
const botaoGrupo = g => `<button data-grupo="${g.id}"><span class="cod">${g.id}</span><span>${esc(g.name)}<br><small style="color:var(--txt3)">${esc(g.en)} · ${esc(zonaDoGrupo(g.id)?.nome || '')}</small></span></button>`;
function modalCatalogo() {
  abrirModal(`${cab('Catálogo de peças')}
    <div class="cat-busca"><div class="busca">${ICO.busca}<input data-cat-busca type="search" placeholder="Buscar peça, grupo, nº OEM ou referência" autocomplete="off" enterkeyhint="search"></div></div>
    <div class="cx-corpo" data-cat-res>${catalogoSecoes()}</div>`);
  $('[data-cat-busca]').addEventListener('input', e => {
    clearTimeout(modalCatalogo.t);
    modalCatalogo.t = setTimeout(() => { const r = $('[data-cat-res]'); if (r) { r.innerHTML = buscaCatalogo(e.target.value); r.scrollTop = 0; } }, 160);
  });
}
// v10.9: ícone de cada seção do catálogo (os mesmos desenhos das partes do carro e dos serviços)
const svgDe = s => (s?.startsWith('<svg') ? s : `<svg viewBox="0 0 24 24">${s || ''}</svg>`);
function icoSecao(id) {
  const eixo = '<path d="M3 12h18"/><circle cx="4.5" cy="12" r="2.5"/><circle cx="19.5" cy="12" r="2.5"/>', emb = '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5v5M12 15.5v5"/>';
  return svgDe({ '01': ZICO.motor, '02': SICO.oleo, '03': ZICO.tanque, '04': ZICO.arrefecimento, '05': ZICO.escapamento, '06': ZICO.eletrica, '07': emb, '08': ZICO.transmissao,
    '09': eixo, '10': eixo, '11': ZICO.rodas, '12': ZICO.susp_d, '13': ZICO.susp_t, '14': ZICO.freios, '15': ZICO.direcao, '16': ZICO.teto, '17': ZICO.porta_d,
    '18': ZICO.parachoque_d, '19': ZICO.painel, '20': ZICO.bancos, '21': ZICO.farois, '22': ZICO.climatizacao, '23': ICO.chave }[id] || ICO.chave);
}
const catalogoSecoes = () => `${D.catalogo.sections.map(s => `<div class="cat-sec"><button data-sec="${s.id}"><span class="ico-q">${icoSecao(s.id)}</span><span>${s.id} · ${esc(s.name)}</span><small>${D.catalogo.groups.filter(g => g.section === s.id).length}</small></button>
    <div class="cat-gr" hidden>${D.catalogo.groups.filter(g => g.section === s.id).map(botaoGrupo).join('')}</div></div>`).join('')}`;
function buscaCatalogo(q) {
  q = q.trim();
  if (q.length < 2) return catalogoSecoes();
  const norm = s => (s || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s\-.]/g, '');
  const nq = norm(q);
  const grupos = D.catalogo.groups.filter(g => [g.id, g.name, g.en].some(x => norm(x).includes(nq))).slice(0, 30);
  const pecas = [], vistos = new Set();
  for (const g of D.catalogo.groups) {
    for (const p of D.pecasDoGrupo(g.id)) {
      if (vistos.has(p.oem + p.group)) continue;
      if ([p.oem, p.ref, p.desc, traduz(p.desc), ...(p.sup || [])].some(x => norm(x).includes(nq))) { vistos.add(p.oem + p.group); pecas.push(p); }
      if (pecas.length >= 80) break;
    }
    if (pecas.length >= 80) break;
  }
  if (!grupos.length && !pecas.length) return `<div class="vazio">${ICO.busca}<div>Nada encontrado para “${esc(q)}”.</div></div>`;
  return `${grupos.length ? `<div class="secao">Grupos (${grupos.length})</div><div class="cat-gr">${grupos.map(botaoGrupo).join('')}</div>` : ''}
    ${pecas.length ? `<div class="secao">Peças (${pecas.length}${pecas.length >= 80 ? '+' : ''})</div>${pecas.map(p => linhaPeca(p, true)).join('')}` : ''}`;
}

// ── Menus suspensos: hodômetro (para baixo), filtro e manual (para cima) e o botão + (lançamentos rápidos) ──
// v10.7: "Mais" (pouco usados) e o modo de tela abrem a partir do botão Mais: em pé, acima da barra; deitado, à direita do trilho
const MENUS = { filtro: ['#filtro-lista', '.filtro-btn'], odo: ['#odo-pop', null], mais: ['#mais-pop', '[data-acao="mais"]'], fab: ['#fab-menu', '.fab'], calib: ['#calib-pop', null],
  tela: ['#tela-pop', '[data-acao="mais"]'] };
const menuAberto = () => Object.values(MENUS).some(([l]) => !$(l).hidden);
function alternarMenu(qual) {
  const [lista, botao] = MENUS[qual], abrir = $(lista).hidden;
  fecharMenus();
  if (!abrir) return;
  $(lista).hidden = false;
  if (botao) $(botao).setAttribute('aria-expanded', 'true');
  if (qual === 'filtro' || qual === 'mais' || qual === 'tela') document.body.classList.add('filtro-aberto');
  if (qual === 'filtro') expandirFiltro(true);
  if (qual === 'tela') renderTelaPop();
  if (qual === 'mais' || qual === 'tela') {   // deitado: alinhado ao botão Mais, sem passar da parte de baixo da tela
    const pop = $(lista);
    if (!telaLarga()) pop.style.top = '';
    else {
      const nav = $('#nav-inf').getBoundingClientRect(), b = $('[data-acao="mais"]').getBoundingClientRect();
      pop.style.top = Math.max(0, Math.min(b.top + b.height / 2 - pop.offsetHeight / 2 - nav.top, window.innerHeight - nav.top - pop.offsetHeight - 12)) + 'px';
    }
  }
  // botão +: fundo escurecido e o resto da tela some, para o foco ficar na escolha do lançamento
  if (qual === 'fab') { document.body.classList.add('fab-aberto'); $('#fab-fundo').hidden = false; }
}
function fecharMenus() {
  const filtroAberto = !$('#filtro-lista').hidden;
  for (const [l] of Object.values(MENUS)) $(l).hidden = true;
  for (const [, b] of Object.values(MENUS)) if (b) $(b)?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('filtro-aberto', 'fab-aberto');
  $('#fab-fundo').hidden = true;
  if (filtroAberto) expandirFiltro();
}
// v10.2: modo de tela (automático, em pé, deitado). Ícones: tela deitada com setas de girar, celular em pé, tela deitada.
const MODOS_TELA = [
  ['auto', 'Automática', '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 9.5v5"/><path d="M15.5 2.5l2 1.5-2 1.5M8.5 21.5l-2-1.5 2-1.5"/></svg>'],
  ['empe', 'Em pé', '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.5h3"/></svg>'],
  ['deitado', 'Deitada', '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M5.5 10.5v3"/></svg>']];
function renderTelaPop() {
  const m = cfg().modoTela || 'auto';
  $('#tela-pop').innerHTML = `<p><b>Disposição da tela</b><small>Automática segue o formato da tela (girar o tablet troca o layout)</small></p>
    <div class="tela-ops" role="radiogroup">${MODOS_TELA.map(([k, t, ico]) =>
      `<button role="radio" aria-checked="${m === k}" class="${m === k ? 'ativo' : ''}" data-cfg="modoTela:${k}">${ico}<span>${t}</span></button>`).join('')}</div>
    <small>“Em pé” tira este trilho e põe a barra embaixo; para voltar, use Configurações → Disposição da tela.</small>`;
}
function atualizarModoTela() {
  $('#nav-tela-modo').textContent = { empe: 'em pé', deitado: 'fixa' }[cfg().modoTela] || 'auto';
  if (!aplicarModoTela()) return;
  // trocou de layout: subitens, painel de instrumentos e enquadramento se refazem para a nova disposição
  renderChips(); ajustarCluster(); ajustarTitulo(); ajustarMargem(); bordasChips();
  if (ui.montado && !ui.zona && !ui.perso) carro.setRegiao(zonasRegiao(), regiaoAtual());
  else if (ui.zona) carro.reenquadrarSelecao();
}
// Lançamentos rápidos do botão + (cores iguais às das abas do livro: despesas, histórico e ganhos)
function renderFab() {
  const op = (cls, acao, ico, nome, i) => `<button role="menuitem" class="fab-op ${cls}" data-acao="${acao}" style="--i:${i}"><span>${nome}</span><i>${ico}</i></button>`;
  $('#fab-menu').innerHTML = op('op-ganhos', 'ganho-novo', ICO.dinheiro, 'Lançar ganhos', 2)
    + op('op-servico', 'novo-registro', ICO.carimboMais, 'Anotar serviço', 1)
    + op('op-abast', 'abastecer', ICO.bomba, 'Abastecimento', 0);
}
// Botão acima do filtro: volta a câmera para o carro inteiro, qualquer que seja o filtro
function enquadrarCarro() {
  fecharMenus();
  if (ui.zona) carro.selecionar(null, true);
  ui.reg[ui.filtro] = 0;
  aplicarRegiao(false, 0);
  carro.setRegiao(zonasRegiao(), REGIOES.ext[0]);
}

// ── Personalizar: toque e segure o carro → "Personalizar veículo" → carrossel na parte de baixo da tela.
// As mudanças aparecem no carro na hora, mas só são salvas no ✓; o ✕ desfaz tudo.
function montarToqueLongo() {
  const cena = $('#cena'), dedos = new Set(); let t = null, p0 = null;
  const cancelar = () => { clearTimeout(t); t = null; };
  cena.addEventListener('pointerdown', e => {
    dedos.add(e.pointerId); cancelar();
    if (dedos.size > 1 || ui.perso || ui.livrete || e.button > 0) return;   // pinça, já personalizando ou botão direito
    p0 = { x: e.clientX, y: e.clientY };
    t = setTimeout(() => { t = null; if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(15); sugerirPerso(p0.x, p0.y); }, 650);
  });
  cena.addEventListener('pointermove', e => { if (t && Math.hypot(e.clientX - p0.x, e.clientY - p0.y) > 10) cancelar(); });
  for (const ev of ['pointerup', 'pointercancel']) cena.addEventListener(ev, e => { dedos.delete(e.pointerId); cancelar(); });
  cena.addEventListener('contextmenu', e => { e.preventDefault(); if (!ui.perso && !ui.livrete) sugerirPerso(e.clientX, e.clientY); });   // clique direito no PC
  // qualquer outro toque fecha a sugestão
  document.addEventListener('pointerdown', e => { if (!$('#perso-sugestao').hidden && !e.target.closest('#perso-sugestao')) $('#perso-sugestao').hidden = true; }, true);
}
function sugerirPerso(x, y) {
  const s = $('#perso-sugestao');
  s.hidden = false;
  const w = s.offsetWidth, h = s.offsetHeight;
  s.style.left = Math.max(8, Math.min(x - w / 2, window.innerWidth - w - 8)) + 'px';
  s.style.top = Math.max(8, y - h - 22) + 'px';
  clearTimeout(sugerirPerso.t); sugerirPerso.t = setTimeout(() => { s.hidden = true; }, 6000);
}
function iniciarPerso() {
  fecharMenus(); fecharModal();
  $('#perso-sugestao').hidden = true;
  if (ui.zona) carro.selecionar(null, true);
  // v10.1.1: personalizar começa sem filtro e na visão geral (carro inteiro)
  if (ui.filtro !== 'geral') setFiltro('geral', false);
  ui.reg[ui.filtro] = 0; aplicarRegiao(false, 0);
  const c = cfg();
  ui.perso = { aerofolio: c.aerofolio, corRodas: c.corRodas ?? null, placaDianteira: c.placaDianteira, corPerso: c.corPerso ?? null, rodaModelo: c.rodaModelo || 'gt', ...pneusCfg(c) };
  ui.persoSub = null; ui.persoAviso = null; ui.persoEixo ||= 'ambos';
  const pn = medidasPneu(c);
  ui.pneusAceitos = new Set([pn.diant, pn.tras]);   // medidas já salvas não pedem confirmação de novo
  carro.semSelecao = true;   // toques no carro não abrem peças enquanto personaliza
  document.body.classList.add('personalizando');
  renderPerso();
  $('#perso-lista').hidden = false;
  ajustarMargem();   // o carro sobe para o painel não cobri-lo
  carro.focarPerso(null);
}
function fecharPerso(salvar) {
  if (!ui.perso) return;
  const c = { ...cfg(), ...pneusCfg() }, mudou = Object.keys(ui.perso).some(k => (ui.perso[k] ?? null) !== (c[k] ?? null));
  if (salvar && mudou) D.atualizarConfig({ ...ui.perso });
  carro.setPersonalizacao(cfg());   // cancelar: volta ao que estava salvo
  carro.setCor(corCarro());
  ui.perso = null; ui.persoSub = null; ui.persoAviso = null; carro.semSelecao = false;
  document.body.classList.remove('personalizando');
  $('#perso-lista').hidden = true;
  $('#cor-pop').hidden = true; $('#cor-pop').innerHTML = ''; document.body.classList.remove('cor-aberta');
  ajustarMargem();
  aplicarRegiao(true, 0);   // sem o painel de baixo: reenquadra a região
  if (mudou) toast(salvar ? 'Personalização salva' : 'Alterações descartadas');
}
// Abre/fecha uma opção (cor, aerofólio, placa, rodas, pneus). A câmera vai para o que está sendo personalizado;
// fechou a opção, volta ao carro inteiro.
function abrirSubPerso(qual) {
  ui.persoSub = ui.persoSub === qual ? null : qual;
  renderPerso(); ajustarMargem();
  carro.focarPerso(ui.persoSub);
}
// Cor que aparece no 3D: a personalizada (Personalizar → Cor) ou a de fábrica (Veículo)
const corCarro = () => cfg().corPerso || D.getEstado().veiculo.cor;
// v10.11: modelos de roda (o 3D gera os desenhos em carro3d.js): [id, nome, detalhe, estado curto, cor de fábrica (null = prata)]
// v10.12: nomes sem "GT" — 18″ versão 1 (a do modelo) e versão 2; os ids gravados ('gt', 'gt16', 'hl16') não mudam
// L40: 6º campo = aro: número = roda de fábrica (tamanho fixo); [mín, máx, padrão] = não original (diâmetro à escolha).
// O diâmetro é o aro do pneu: o 3D (setPneu) escala a roda pelo aro e o pneu ideal de cada aro mantém o diâmetro total.
const RODAS_MODELOS = [['gt', '18″ versão 1', '2011–2015', '18″ versão 1', null, 18], ['gt16', '18″ versão 2', '2016 em diante', '18″ versão 2', null, 18],
  ['hl16', '16″', 'HL/HLE', '16″ HL/HLE', null, 16],
  ['oz', 'OZ', 'Superturismo', 'OZ', null, [16, 18, 17]], ['enkei', 'Enkei NT03', 'NT03', 'Enkei', null, [17, 19, 18]],
  ['sport5', 'Sport 5', '5 raios', 'Sport 5', null, [16, 18, 17]], ['rotiform', 'Rotiform BLQ', 'BLQ', 'Rotiform', null, [17, 19, 18]]];
// pneu de cada aro com o diâmetro mais próximo do original (650,7 mm), na largura de fábrica: 16″ = o do HL/HLE (+0,3%),
// 17″ −0,6%, 18″ o original, 19″ +0,6%
const PNEU_IDEAL = { 16: '205/60R16', 17: '215/50R17', 18: PNEU_ORIGINAL, 19: '215/40R19' };
const modeloRoda = id => RODAS_MODELOS.find(m => m[0] === (id || 'gt')) || RODAS_MODELOS[0];
const aroPneu = s => lerMedida(s || PNEU_ORIGINAL).aro;
// troca as quatro rodas para o pneu ideal do aro (o aviso de ±3% não aparece: o ideal está dentro da equivalência)
function pneuDoAro(aro) {
  const s = PNEU_IDEAL[aro]; ui.perso.pneu = ui.perso.pneuTras = s === PNEU_ORIGINAL ? null : s;
  ui.pneusAceitos?.add(s); ui.persoAviso = null;
}
// créditos das rodas não originais (CC BY 4.0: autor e link na tela Sobre)
const CREDITOS_RODAS = [['OZ Superturismo', 'Casperr0007', 'oz-superturismo-f6ad9f7d27cb43b1b9e803918b987971'],
  ['Enkei NT03+M', 'flathat3d', 'enkei-nt03m-wheels-6d31c56557b945a5abd4015884461dc4'],
  ['5 Spoke Sport Rims', 'VItaliko', '5-spoke-sport-rims-767af6e5ce0c42c3a782a7beebfca433'], ['Rotiform BLQ', 'collinbachet', 'rotiform-blq-2a302ddcd3e34c018aa7d7707b807961']];
// miniatura de frente: rodas por modelo 3D = PNG do próprio modelo; a 18″ versão 1 (a roda do modelo do carro) = desenho à mão
function svgRoda(id, cor) {
  // v10.15: rodas por modelo 3D: miniatura renderizada do próprio modelo (PNG cinza usado como máscara, na cor da roda)
  // (endereço completo: url() dentro de variável CSS resolveria a partir de css/)
  const png = iconeRoda(id); if (png) return `<span class="pr-svg pr-png" style="--cor:${cor};--img:url('${new URL(png, location.href).href}')" aria-hidden="true"></span>`;
  const rot = (a, d) => `<g transform="rotate(${a} 50 50)">${d}</g>`, sp = [];
  if (id === 'gt') for (let i = 0; i < 10; i++) sp.push(rot(i * 36, '<path d="M48.4 37 Q46 22 43.6 8.5 L48.2 7.6 Q50.2 22 51.6 37 Z"/>'));
  const furos = [0, 1, 2, 3, 4].map(i => { const a = (i * 72 - 90) * Math.PI / 180; return `<circle cx="${(50 + 8.5 * Math.cos(a)).toFixed(1)}" cy="${(50 + 8.5 * Math.sin(a)).toFixed(1)}" r="1.6" fill="#0b0d10"/>`; }).join('');
  return `<svg class="pr-svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#1b1e23"/><circle cx="50" cy="50" r="43.5" fill="#0b0d10" stroke="${cor}" stroke-width="3.5"/><g fill="${cor}">${sp.join('')}</g><circle cx="50" cy="50" r="13" fill="${cor}"/>${furos}<circle cx="50" cy="50" r="4.2" fill="#0b0d10"/></svg>`;
}
const AEROFOLIOS = [['sem', 'Sem aerofólio', false], ['gt', 'GT (original)', true], ['duckbill', 'Duckbill', null], ['evo', 'Evolution', null]];
const PLACAS = [['original', 'Centro', 'placaCentro'], ['lado', 'Lado', 'placaLado'], [null, 'Fundo', 'placaFundo'], ['sem', 'Sem placa', 'placaSem']];
// Carrossel horizontal de ícones com ✕ (cancelar) e ✓ (confirmar). Cada opção abre a sua escolha:
// cor = balão com a roda de cores; aerofólio = menu vertical logo acima; placa, rodas e pneus = fileira acima do carrossel.
function renderPerso() {
  const c = ui.perso, sub = ui.persoSub, cor = CORES_RODAS.find(([v]) => (c.corRodas ?? null) === v) || CORES_RODAS[0];
  const corAtual = c.corPerso || D.getEstado().veiculo.cor;
  // L40: a tela é redesenhada a cada toque: guarda onde as listas de Rodas estavam roladas
  const rolH = $('#perso-lista .pr-mods')?.scrollLeft, rolV = $('#perso-lista .perso-rodas')?.scrollTop;
  const item = ({ s, ico, nome, estado }) =>
    `<button class="perso-item ${sub === s ? 'ativo' : ''}" data-acao="perso-sub" data-sub="${s}" aria-expanded="${sub === s}" title="${esc(nome)}: ${esc(estado)}">
      <span class="pi-ico">${ico}</span><b>${nome}</b><small>${estado}</small></button>`;
  $('#perso-lista').innerHTML = `
    <div class="perso-topo">
      <button class="perso-x" data-acao="perso-cancelar" title="Cancelar e desfazer" aria-label="Cancelar e desfazer as mudanças">${ICO.x}</button>
      <div><b>${{ cor: 'Cor', aerofolio: 'Aerofólio', placa: 'Placa', rodas: 'Rodas', pneus: 'Pneus' }[sub] || 'Personalizar'}</b></div>
      <button class="perso-ok" data-acao="perso-confirmar" title="Confirmar" aria-label="Confirmar e salvar">${ICO.check}</button>
    </div>
    ${sub === 'rodas' ? `<div class="perso-sub perso-rodas">
      <button class="pc-seta esq pr-v" data-acao="pr-rolar" data-eixo="v" data-dir="-1" aria-label="Ver as opções de cima" hidden>${ICO.voltar}</button>
      <small class="pr-tit">Modelo</small>
      <div class="pr-rolo">
      <button class="pc-seta esq" data-acao="pr-rolar" data-dir="-1" aria-label="Ver as rodas anteriores" hidden>${ICO.voltar}</button>
      <div class="pr-mods" role="radiogroup" aria-label="Modelo da roda">${RODAS_MODELOS.map(([k, nome, sub2, , , aro]) => { const sel = (c.rodaModelo || 'gt') === k;
        const det = typeof aro === 'number' ? sub2 : `${aro[0]}–${aro[1]}″`;   // não original: a faixa de diâmetros
        return `<button type="button" role="radio" aria-checked="${sel}" class="${sel ? 'ativo' : ''}" data-perso="rodaModelo:${k}" title="${esc(nome)} · ${esc(det)}">${svgRoda(k, sel ? (cor[2] || cor[0]) : '#9aa1a8')}<b>${nome}</b><small>${det}</small></button>`; }).join('')}</div>
      <button class="pc-seta dir" data-acao="pr-rolar" data-dir="1" aria-label="Ver mais rodas" hidden><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </div>
      <small class="pr-tit">Diâmetro</small>
      ${(() => { const aro = modeloRoda(c.rodaModelo)[5], pn = medidasPneu(c), atual = aroPneu(pn.diant);
        const pneu = `<span class="pr-pneu">${pn.diant === pn.tras ? `Pneu <b>${fmtMedida(pn.diant)}</b>` : `<b>${fmtMedida(pn.diant)}</b> · <b>${fmtMedida(pn.tras)}</b>`}</span>`;
        if (typeof aro === 'number') return `<div class="pr-dia fixo">${ICO.cadeado}<span><b>${aro}″</b> de fábrica</span>${pneu}</div>`;
        const bts = []; for (let a = aro[0]; a <= aro[1]; a++) bts.push(`<button type="button" role="radio" aria-checked="${a === atual}" class="${a === atual ? 'ativo' : ''}" data-acao="roda-aro" data-aro="${a}">${a}″</button>`);
        return `<div class="pr-dia" role="radiogroup" aria-label="Diâmetro da roda">${bts.join('')}${pneu}</div>`; })()}
      <small class="pr-tit">Cor</small>
      <div class="pr-cores" role="radiogroup" aria-label="Cor das rodas">${CORES_RODAS.map(([v, n, amostra]) => {
      const sel = (c.corRodas ?? null) === v;
      return `<button type="button" role="radio" aria-checked="${sel}" title="${n}" data-perso="corRodas:${v ?? 'null'}" class="${sel ? 'ativo' : ''}"><i style="background:${amostra || v}"></i><small>${n.replace(' (prata)', '')}</small></button>`; }).join('')}</div>
      <button class="pc-seta dir pr-v" data-acao="pr-rolar" data-eixo="v" data-dir="1" aria-label="Ver mais opções abaixo" hidden><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </div>` : ''}
    ${sub === 'placa' ? `<div class="perso-sub perso-placa" role="radiogroup" aria-label="Placa">${PLACAS.map(([v, n, ico]) => {
      const sel = (c.placaDianteira || 'original') === v;
      return v === null
        ? `<button type="button" class="bloqueado" data-acao="perso-embreve" aria-disabled="true" title="Fundo da placa personalizado: em breve"><i class="pl-ico">${ICO[ico]}</i><small>${n}</small><em>em breve</em></button>`
        : `<button type="button" role="radio" aria-checked="${sel}" class="${sel ? 'ativo' : ''}" data-perso="placaDianteira:${v}" title="${n}"><i class="pl-ico">${ICO[ico]}</i><small>${n}</small></button>`; }).join('')}</div>` : ''}
    ${sub === 'pneus' ? subPneus() : ''}
    ${sub === 'aerofolio' ? `<div class="perso-flut" data-flut role="radiogroup" aria-label="Aerofólio">${AEROFOLIOS.map(([k, n, v]) => v === null
      ? `<button type="button" class="bloqueado" data-acao="perso-embreve" aria-disabled="true">${ICO.aerofolio}<span>${n}</span><small>em breve</small></button>`
      : `<button type="button" role="radio" aria-checked="${c.aerofolio === v}" class="${c.aerofolio === v ? 'ativo' : ''}" data-perso="aerofolio:${v}">${ICO.aerofolio}<span>${n}</span>${c.aerofolio === v ? ICO.check : ''}</button>`).join('')}</div>` : ''}
    <div class="perso-car">
    <button class="pc-seta esq" data-acao="perso-rolar" data-dir="-1" aria-label="Ver as opções anteriores" hidden>${ICO.voltar}</button>
    <div class="perso-carrossel">
      ${item({ s: 'cor', ico: `${ICO.paleta}<i class="pi-cor" style="background:${corAtual}"></i>`, nome: 'Cor', estado: c.corPerso ? c.corPerso.toUpperCase() : 'Fábrica' })}
      ${item({ s: 'aerofolio', ico: ICO.aerofolio, nome: 'Aerofólio', estado: c.aerofolio ? 'GT' : 'Sem' })}
      ${item({ s: 'placa', ico: ICO.placa, nome: 'Placa', estado: { lado: 'Lado', sem: 'Sem' }[c.placaDianteira] || 'Centro' })}
      ${item({ s: 'rodas', ico: `${ICO.roda}<i class="pi-cor" style="background:${cor[2] || cor[0]}"></i>`, nome: 'Rodas', estado: (m => typeof m[5] === 'number' ? m[3] : `${m[3]} ${aroPneu(medidasPneu(c).diant)}″`)(modeloRoda(c.rodaModelo)) })}
      ${item({ s: 'pneus', ico: ICO.pneu, nome: 'Pneus', estado: (c.pneu || null) === (c.pneuTras || null) ? fmtMedida(c.pneu || PNEU_ORIGINAL) : 'Frente ≠ trás' })}
      <button class="perso-item bloqueado" data-acao="perso-mais" aria-disabled="true" title="Personalizar mais peças: em breve"><span class="pi-ico">${ICO.cadeado}</span><b>Mais peças</b><small>em breve</small></button>
    </div>
    <button class="pc-seta dir" data-acao="perso-rolar" data-dir="1" aria-label="Ver mais opções" hidden><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
    </div>`;
  // v10.7: em pé as opções dividem a largura; se ainda assim não couberem (tela estreita ou opções novas),
  // aparecem setas nas pontas indicando que há mais para o lado
  // v10.8: com uma opção aberta, a lista (deitado) encolhe para só os ícones e a escolha ganha a largura
  $('#perso-lista').classList.toggle('com-sub', !!sub);
  const car = $('#perso-lista .perso-carrossel');
  car.addEventListener('scroll', setasPerso, { passive: true });
  $('#perso-lista .perso-car').addEventListener('scroll', setasPerso, { passive: true });   // deitado: a lista rola na vertical
  // L40: Rodas: os modelos rolam para o lado (setas nas pontas); deitado, a coluna da escolha também rola para baixo
  const mods = $('#perso-lista .pr-mods'), rodasV = $('#perso-lista .perso-rodas');
  if (mods) {
    if (rolH != null) mods.scrollLeft = rolH;
    else { const a = mods.querySelector('.ativo'); if (a) mods.scrollLeft = a.offsetLeft - (mods.clientWidth - a.offsetWidth) / 2; }
    if (rolV != null) rodasV.scrollTop = rolV;
    mods.addEventListener('scroll', setasRodas, { passive: true });
    rodasV.addEventListener('scroll', setasRodas, { passive: true });
  }
  requestAnimationFrame(setasPerso);
  posicionarFlut();
  // balão da cor: montado ao abrir a opção e desmontado ao fechar (enquanto aberto, a roda de cores não é redesenhada)
  const pop = $('#cor-pop');
  document.body.classList.toggle('cor-aberta', sub === 'cor');   // deitado: o painel de baixo vai para a direita do balão
  if (sub === 'cor') { if (!pop.childElementCount) montarCorPop(); pop.hidden = false; posicionarFlut(); posicionarCorPop(); }
  else if (!pop.hidden) { pop.hidden = true; pop.innerHTML = ''; }
}
// em pé a lista rola para o lado (setas nas pontas); deitado, para baixo (as mesmas setas, no alto e embaixo)
function setasPerso() {
  const vert = telaLarga(), el = $(vert ? '#perso-lista .perso-car' : '#perso-lista .perso-carrossel'); if (!el) return;
  const [pos, vis, tot] = vert ? [el.scrollTop, el.clientHeight, el.scrollHeight] : [el.scrollLeft, el.clientWidth, el.scrollWidth];
  const mais = tot - vis > 2;
  $('#perso-lista .perso-car > .pc-seta.esq').hidden = !mais || pos < 4;
  $('#perso-lista .perso-car > .pc-seta.dir').hidden = !mais || pos + vis >= tot - 4;
  setasRodas();
}
// L40: setas da lista de modelos de roda (para os lados) e, deitado, da coluna de Rodas (para cima e para baixo)
function setasRodas() {
  const mods = $('#perso-lista .pr-mods'); if (!mods) return;
  const ponta = (el, vert, esq, dir) => {
    const [pos, vis, tot] = vert ? [el.scrollTop, el.clientHeight, el.scrollHeight] : [el.scrollLeft, el.clientWidth, el.scrollWidth];
    const mais = tot - vis > 2;
    esq.hidden = !mais || pos < 4; dir.hidden = !mais || pos + vis >= tot - 4;
  };
  const rolo = $('#perso-lista .pr-rolo');
  ponta(mods, false, rolo.querySelector('.pc-seta.esq'), rolo.querySelector('.pc-seta.dir'));
  const col = $('#perso-lista .perso-rodas'), [vc, vb] = col.querySelectorAll(':scope > .pr-v');
  if (telaLarga()) ponta(col, true, vc, vb); else vc.hidden = vb.hidden = true;
}
// menu vertical do aerofólio: logo acima do item, com a setinha apontando para ele
function posicionarFlut() {
  const f = $('#perso-lista [data-flut]'), it = $('#perso-lista [data-sub="aerofolio"]'); if (!f || !it) return;
  const li = $('#perso-lista').getBoundingClientRect(), ir = it.getBoundingClientRect(), w = f.offsetWidth;
  const x = Math.max(6, Math.min(ir.left + ir.width / 2 - li.left - w / 2, li.width - w - 6));
  f.style.left = x + 'px'; f.style.bottom = (li.bottom - ir.top + 6) + 'px';
  f.style.setProperty('--seta', (ir.left + ir.width / 2 - li.left - x) + 'px');
}

// ── Cor personalizada (v10.1.1): roda de cores (matiz × saturação), brilho, RGB e código html ──
// Só muda o 3D (config.corPerso); a cor de fábrica continua em Veículo.
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
  let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: mx ? d / mx : 0, v: mx };
}
function hsv2rgb(h, s, v) {
  const f = n => { const k = (n + h / 60) % 6; return (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255; };
  return [f(5), f(3), f(1)];
}
function montarCorPop() {
  const pop = $('#cor-pop');
  ui.corHsv = rgb2hsv(...hex2rgb(ui.perso.corPerso || D.getEstado().veiculo.cor)); ui.corImg = null;
  pop.innerHTML = `
    <button class="cp-x cor-x" data-acao="perso-sub" data-sub="cor" title="Fechar" aria-label="Fechar a cor">${ICO.x}</button>
    <div class="cor-corpo">
      <canvas class="cor-roda" role="img" aria-label="Roda de cores: toque ou arraste para escolher"></canvas>
      <div class="cor-lado">
        <label class="cor-brilho"><small>Brilho</small><input type="range" min="0" max="100" data-cor-v aria-label="Brilho"></label>
        <div class="cor-rgb">${['R', 'G', 'B'].map((n, i) => `<label><small>${n}</small><input type="number" inputmode="numeric" min="0" max="255" data-cor-rgb="${i}" aria-label="${n}"></label>`).join('')}</div>
        <label class="cor-hex"><small>Código html</small><input data-cor-hex maxlength="7" spellcheck="false" autocomplete="off" aria-label="Código html da cor"></label>
        <button type="button" class="cor-fabrica" data-acao="perso-cor-fabrica">${ICO.reset}<span>Cor de fábrica</span></button>
      </div>
    </div>`;
  const cv = pop.querySelector('canvas');
  const escolher = e => {
    const r = cv.getBoundingClientRect(), R = r.width / 2, dx = e.clientX - r.left - R, dy = e.clientY - r.top - R;
    ui.corHsv.h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360; ui.corHsv.s = Math.min(1, Math.hypot(dx, dy) / R);
    if (ui.corHsv.v < 0.08) ui.corHsv.v = 1;   // com o brilho no zero a roda é toda preta: escolher uma cor acende
    aplicarCorPerso('roda');
  };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); escolher(e); });
  cv.addEventListener('pointermove', e => { if (cv.hasPointerCapture(e.pointerId)) escolher(e); });
  requestAnimationFrame(() => atualizarCorUI());
}
// deitado: à esquerda, abaixo do menu de regiões; em pé: acima do painel, com a setinha no item "Cor"
function posicionarCorPop() {
  const pop = $('#cor-pop'), it = $('#perso-lista [data-sub="cor"]'); if (pop.hidden || !it) return;
  const r = pop.getBoundingClientRect(), ir = it.getBoundingClientRect();
  pop.style.setProperty('--seta', Math.max(18, Math.min(r.width - 18, ir.left + ir.width / 2 - r.left)) + 'px');
}
function desenharRoda() {
  const cv = $('#cor-pop canvas'); if (!cv || !ui.corHsv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1), n = Math.round(cv.clientWidth * dpr); if (!n) return;
  if (cv.width !== n) { cv.width = cv.height = n; ui.corImg = null; }
  const ctx = cv.getContext('2d'), R = n / 2, { h, s, v } = ui.corHsv;
  if (!ui.corImg || ui.corImgV !== v) {   // a roda só é recalculada quando o brilho muda
    const img = ctx.createImageData(n, n), d = img.data;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = x + 0.5 - R, dy = y + 0.5 - R, r = Math.hypot(dx, dy); if (r > R) continue;
      const [cr, cg, cb] = hsv2rgb((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, Math.min(1, r / (R - 1)), v), i = (y * n + x) * 4;
      d[i] = cr; d[i + 1] = cg; d[i + 2] = cb; d[i + 3] = 255 * Math.min(1, R - r);   // borda suave
    }
    ui.corImg = img; ui.corImgV = v;
  }
  ctx.putImageData(ui.corImg, 0, 0);
  const a = h * Math.PI / 180, mx = R + Math.cos(a) * s * (R - 2), my = R + Math.sin(a) * s * (R - 2);
  ctx.lineWidth = 3 * dpr; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(mx, my, 7 * dpr, 0, 7); ctx.stroke();
  ctx.lineWidth = 1.2 * dpr; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.arc(mx, my, 8.8 * dpr, 0, 7); ctx.stroke();
}
// origem = o campo que o usuário está mexendo (não é reescrito enquanto ele digita)
function atualizarCorUI(origem) {
  const pop = $('#cor-pop'); if (!pop.childElementCount || !ui.corHsv) return;
  const { h, s, v } = ui.corHsv, rgb = hsv2rgb(h, s, v).map(Math.round), hex = rgb2hex(...rgb);
  desenharRoda();
  const sl = pop.querySelector('[data-cor-v]');
  if (origem !== 'v') sl.value = Math.round(v * 100);
  sl.style.setProperty('--cor-cheia', rgb2hex(...hsv2rgb(h, s, 1)));
  if (origem !== 'rgb') pop.querySelectorAll('[data-cor-rgb]').forEach((el, i) => { el.value = rgb[i]; });
  if (origem !== 'hex') pop.querySelector('[data-cor-hex]').value = hex.toUpperCase();
  pop.style.setProperty('--cor-atual', hex);
}
function aplicarCorPerso(origem) {
  const { h, s, v } = ui.corHsv, hex = rgb2hex(...hsv2rgb(h, s, v));
  ui.perso.corPerso = hex; carro.setCor(hex);
  atualizarCorUI(origem); atualizarItemCor();
}
function atualizarItemCor() {
  const it = $('#perso-lista [data-sub="cor"]'); if (!it) return;
  const c = ui.perso.corPerso;
  it.querySelector('.pi-cor').style.background = c || D.getEstado().veiculo.cor;
  it.querySelector('small').textContent = c ? c.toUpperCase() : 'Fábrica';
}
// campos do balão: brilho, R/G/B e código html (#RRGGBB ou #RGB)
function onCorInput(e) {
  const t = e.target, pop = $('#cor-pop');
  if (t.matches('[data-cor-v]')) { ui.corHsv.v = +t.value / 100; return aplicarCorPerso('v'); }
  if (t.matches('[data-cor-rgb]')) {
    ui.corHsv = rgb2hsv(...[...pop.querySelectorAll('[data-cor-rgb]')].map(x => Math.max(0, Math.min(255, +x.value || 0))));
    return aplicarCorPerso('rgb');
  }
  if (t.matches('[data-cor-hex]')) {
    let v = t.value.trim().replace(/^#?/, '#');
    if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + [...v.slice(1)].map(x => x + x).join('');
    if (/^#[0-9a-f]{6}$/i.test(v)) { ui.corHsv = rgb2hsv(...hex2rgb(v)); aplicarCorPerso('hex'); }
  }
}
// Pneus (v10.1): em quais rodas (frente e trás, só frente, só trás) + largura / perfil / aro livres nas listas.
// Fora de ±3% do diâmetro original aparece um aviso: "Usar assim" confirma, "Voltar" desfaz.
const pctTxt = d => `${d >= 0 ? '+' : '−'}${fmt(Math.abs(d * 100), 1)}%`;
function subPneus() {
  const p = ui.perso, d = p.pneu || PNEU_ORIGINAL, t = p.pneuTras || PNEU_ORIGINAL, eixo = ui.persoEixo || 'ambos';
  const medida = eixo === 'tras' ? t : d, m = lerMedida(medida);
  const orig = eixo === 'ambos' ? d === PNEU_ORIGINAL && t === PNEU_ORIGINAL : medida === PNEU_ORIGINAL;
  const campo = (k, nome, pre = '') => `<label class="pp-campo"><small>${nome}</small><select data-pneu-campo="${k}" aria-label="${nome}">${
    [...new Set([...OPCOES_PNEU[k], m[k]])].sort((a, b) => a - b).map(v => `<option value="${v}" ${m[k] === v ? 'selected' : ''}>${pre}${v}</option>`).join('')}</select></label>`;
  const eixos = [['ambos', 'Todos'], ['diant', 'Diant.'], ['tras', 'Tras.']];   // v10.8: rótulos curtos (cabem na coluna da escolha)
  const desc = s => `<b>${fmtMedida(s)}</b> (Ø ${fmt(diametroPneu(lerMedida(s)), 0)} mm${s === PNEU_ORIGINAL ? ', original' : `, ${pctTxt(difPneu(s))}`}${s === '205/60R16' ? ', de fábrica do HL' : ''})`;
  const dd = difPneu(d);   // o velocímetro mede pelas rodas da frente (tração dianteira)
  const av = ui.persoAviso;
  return `<div class="perso-sub perso-pneu">
    <div class="pp-eixo" role="radiogroup" aria-label="Em quais rodas">${eixos.map(([k, n]) =>
      `<button type="button" role="radio" aria-checked="${eixo === k}" class="${eixo === k ? 'ativo' : ''}" data-pneu-eixo="${k}">${n}</button>`).join('')}</div>
    <div class="pp-campos">${campo('largura', 'Largura')}<span class="pp-barra">/</span>${campo('perfil', 'Perfil')}${campo('aro', 'Aro', 'R')}
      <button type="button" class="pp-orig" data-pneu-op="original" ${orig ? 'disabled' : ''} title="Voltar ao original (215/45 R18)">Original</button></div>
    <p class="pp-info">${d === t ? `Nas quatro rodas: ${desc(d)}` : `Frente: ${desc(d)} · Trás: ${desc(t)}`}${
      Math.abs(dd) > 0.0005 ? ` · velocímetro em 100 = ${fmt(100 * (1 + dd), 1)} km/h reais` : ''}</p>
    ${av ? `<div class="pp-aviso" role="alertdialog" aria-label="Medida fora da equivalência">${ICO.info}
      <div><b>${av.lista.map(fmtMedida).join(' e ')}: ${av.lista.map(s => pctTxt(difPneu(s))).join(' / ')} do diâmetro original</b>
        <small>A equivalência é de até ±3%. ${av.lista.some(s => difPneu(s) > 0) ? 'Pneu maior pode raspar na caixa de roda e na suspensão (no 3D ele atravessa o para-lama).' : 'Pneu menor deixa o carro mais baixo e mais perto das lombadas.'} Velocímetro e ABS passam a medir diferente.</small>
        <span><button type="button" class="btn" data-pneu-op="voltar">Voltar</button><button type="button" class="btn pri" data-pneu-op="usar">Usar assim</button></span></div></div>` : ''}
  </div>`;
}
// Aplica a medida nas rodas escolhidas (eixo) e decide se precisa do aviso de ±3%
function aplicarPneu(eixo, nova) {
  const p = ui.perso, antes = { pneu: p.pneu, pneuTras: p.pneuTras }, v = nova === PNEU_ORIGINAL ? null : nova;
  if (eixo !== 'tras') p.pneu = v;
  if (eixo !== 'diant') p.pneuTras = v;
  const lista = [...new Set([p.pneu, p.pneuTras].filter(s => s && Math.abs(difPneu(s)) > LIMITE_EQUIV && !ui.pneusAceitos.has(s)))];
  ui.persoAviso = lista.length ? { lista, antes: ui.persoAviso?.antes || antes } : null;   // "Voltar" volta ao último estado aceito
  carro.setPersonalizacao({ ...cfg(), ...p });
  renderPerso(); ajustarMargem();
}

// ── Filtro de camadas (canto inferior esquerdo, abre para cima) ──
// O botão mostra o nome do filtro por alguns segundos e depois fica só com o ícone (azul = filtro ativo)
const filtroAtual = () => FILTRO_POR_ID[ui.filtro];
function renderFiltro() {
  const f = filtroAtual();
  const b = $('.filtro-btn');
  b.innerHTML = `${FICO[f.id]}<span><small>Filtro</small><b>${esc(f.nome)}</b></span>${ICO.seta}`;
  b.classList.toggle('com-filtro', !!f.zonas);
  b.title = `Filtro: ${f.nome}`; b.setAttribute('aria-label', `Filtro: ${f.nome}`);
  $('#filtro-lista').innerHTML = FILTROS.map((x, i) => `<button role="option" aria-selected="${x.id === f.id}" data-filtro="${x.id}" class="${x.id === f.id ? 'ativo' : ''} f-${x.id}" style="--i:${FILTROS.length - i}">
    <span class="f-ico">${FICO[x.id]}</span><span><b>${esc(x.nome)}</b><small>${esc(x.sub)}</small></span></button>`).join('');
  expandirFiltro();
}
// aberto = fica expandido enquanto a lista estiver aberta; senão expande e recolhe depois de 3 s
function expandirFiltro(aberto = false) {
  const b = $('.filtro-btn'); clearTimeout(expandirFiltro.t);
  b.classList.remove('compacto');
  if (!aberto) expandirFiltro.t = setTimeout(() => { if ($('#filtro-lista').hidden) b.classList.add('compacto'); }, 3000);
}
// moverCamera = false quando a troca veio de clicar numa peça (a peça é que define o enquadramento)
function setFiltro(id, moverCamera = true) {
  fecharMenus();
  if (ui.filtro === id) return;
  ui.filtro = id;
  const f = filtroAtual();
  carro.setFiltro(f.zonas, f.regioes === 'int');
  renderFiltro();
  if (moverCamera && ui.zona && f.zonas && !f.zonas.includes(ui.zona)) carro.selecionar(null, true);
  aplicarRegiao(moverCamera, 0);
}

// ── Menu deslizante de regiões ────────────────────────────
// Cada filtro usa a lista de vistas de fora (ext) ou da mecânica (int), só com as regiões que têm peças dele
function regioes() {
  const f = filtroAtual(), base = REGIOES[f.regioes];
  if (!f.zonas) return base;
  return [{ ...base[0], nome: 'Visão geral' }, ...base.slice(1).filter(r => r.zonas.some(z => f.zonas.includes(z)))];
}
const regiaoAtual = () => { const l = regioes(); return l[Math.min(ui.reg[ui.filtro] || 0, l.length - 1)]; };
// v10.8: tocou numa peça fora da região mostrada no menu (ex.: capô estando em "Para-choque dianteiro", roda estando em
// "Porta-malas"): o menu passa para a região que contém a peça — a do lado que a câmera está vendo, quando há duas
// (portas: lateral direita ou esquerda) — ou para a visão geral, se nenhuma região a contém. A câmera não se mexe por
// isso: quem enquadra é a seleção da peça.
function sincronizarRegiao(id) {
  if (zonasRegiao().includes(id)) return;
  const lista = regioes(), p = carro.camera.position, t = carro.controles.target;
  const cx = p.x - t.x, cy = p.y - t.y, cz = p.z - t.z, cn = Math.hypot(cx, cy, cz) || 1;
  let novo = 0, nota = -Infinity;
  lista.forEach((r, i) => {
    if (!i || !r.zonas.includes(id)) return;
    const [x, y, z] = r.dir, n = Math.hypot(x, y, z) || 1, v = (x * cx + y * cy + z * cz) / (n * cn);
    if (v > nota) { nota = v; novo = i; }
  });
  const atual = Math.min(ui.reg[ui.filtro] || 0, lista.length - 1);
  if (novo === atual) return;
  ui.reg[ui.filtro] = novo;
  aplicarRegiao(false, novo > atual ? 1 : -1);
}
// zonas da região atual que pertencem ao filtro (são as destacadas)
const zonasRegiao = () => { const f = filtroAtual(), zs = regiaoAtual()?.zonas || []; return f.zonas ? zs.filter(z => f.zonas.includes(z)) : zs; };
function montarCarrossel() {
  const pista = $('[data-pista]');
  let x0 = null, dx = 0;
  pista.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; pista.setPointerCapture(e.pointerId); pista.classList.add('arrastando'); });
  pista.addEventListener('pointermove', e => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    $('.car-titulo').style.transform = `translateX(calc(-50% + ${dx * 0.6}px))`;
  });
  const fim = () => {
    if (x0 === null) return;
    x0 = null; pista.classList.remove('arrastando'); $('.car-titulo').style.transform = '';
    if (Math.abs(dx) > 36) passoRegiao(dx < 0 ? 1 : -1);   // arrastar para a esquerda = próxima
    else if (Math.abs(dx) < 6) { if (ui.zona) carro.selecionar(null, true); aplicarRegiao(true, 0); }   // toque no título: reenquadra
  };
  pista.addEventListener('pointerup', fim); pista.addEventListener('pointercancel', fim);
  montarChips();
  aplicarRegiao(true, 0);   // v10: já abre com o carro enquadrado na área livre
}
// v10.1.1: fileira de subitens (em pé) como carrossel: arrasta com o dedo ou com o mouse e rola com a roda do mouse;
// o esmaecido aparece só do lado em que ainda há itens escondidos
function montarChips() {
  const el = $('#chips'); let x0 = null, s0 = 0, moveu = false;
  el.addEventListener('pointerdown', e => { if (telaLarga() || e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = el.scrollLeft; moveu = false; });
  window.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; if (Math.abs(dx) > 5) moveu = true;
    if (moveu) { el.scrollLeft = s0 - dx; el.classList.add('arrastando'); }
  });
  window.addEventListener('pointerup', () => { x0 = null; el.classList.remove('arrastando'); });
  // arrastou: o clique que vem no fim do arrasto não abre o subitem
  el.addEventListener('click', e => { if (moveu) { moveu = false; e.stopPropagation(); e.preventDefault(); } }, true);
  el.addEventListener('wheel', e => {
    if (telaLarga() || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; e.preventDefault();
  }, { passive: false });
  el.addEventListener('scroll', bordasChips, { passive: true });
}
function bordasChips() {
  const el = $('#chips'), larga = telaLarga();
  el.classList.toggle('mais-esq', !larga && el.scrollLeft > 4);
  el.classList.toggle('mais-dir', !larga && el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
}
function passoRegiao(d) {
  const n = regioes().length;
  ui.reg[ui.filtro] = ((ui.reg[ui.filtro] || 0) + d + n) % n;   // volta infinita
  if (ui.zona) carro.selecionar(null, true);
  aplicarRegiao(true, d);
}
// v10.8 (L28): depois de 4 s sem tocar no menu de regiões nem na barra de partes, os dois ficam discretos (só CSS,
// sem mudar tamanhos). Tocar, passar o mouse ou trocar de região (setas do teclado, toque numa peça) acorda.
const DESCANSO_MS = 4000;
function acordarMenu(agendar = true) {
  document.body.classList.remove('menu-descansa');
  clearTimeout(acordarMenu.t);
  if (agendar) acordarMenu.t = setTimeout(() => document.body.classList.add('menu-descansa'), DESCANSO_MS);
}
function montarDescanso() {
  for (const el of [$('#carrossel'), $('#chips')]) {
    el.addEventListener('pointerdown', () => acordarMenu(), true);
    el.addEventListener('focusin', () => acordarMenu());
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') acordarMenu(false); });   // mouse por cima: fica aceso
    el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') acordarMenu(); });
  }
  acordarMenu();
}
function aplicarRegiao(moverCamera, dir) {
  if (ui.montado) acordarMenu();
  const lista = regioes(), n = lista.length, i = ui.reg[ui.filtro] = Math.min(ui.reg[ui.filtro] || 0, n - 1), r = lista[i];
  const t = $('.car-titulo');
  t.querySelector('small').textContent = filtroAtual().nome;
  t.querySelector('b').textContent = r.nome;
  $('[data-viz="-1"]').textContent = n > 1 ? lista[(i - 1 + n) % n].nome : '';
  $('[data-viz="1"]').textContent = n > 1 ? lista[(i + 1) % n].nome : '';
  $('[data-pontos]').innerHTML = lista.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  if (dir) { t.classList.remove('de-dir', 'de-esq'); void t.offsetWidth; t.classList.add(dir > 0 ? 'de-dir' : 'de-esq'); }
  ajustarTitulo();
  renderChips();
  ajustarMargem();   // os subitens mudam a área livre antes do enquadramento
  carro.setRegiao(zonasRegiao(), moverCamera && !ui.zona ? r : null);
}
// v10.6: subitens da região numa barra de botões com ícone e nome curto (sem abreviar), igual em pé e deitado.
// O nome completo fica no title. Hífen inseparável (‑) para "Para‑choque" não quebrar no meio.
const ZONA_CURTO = {
  capo: 'Capô', parachoque_d: 'Para-choque', farois: 'Faróis', paralamas: 'Para-lamas', porta_d: 'Portas dianteiras', porta_t: 'Portas traseiras',
  retrovisores: 'Retrovisores', parabrisa: 'Para-brisa', teto: 'Teto e colunas', vidro_t: 'Vidro traseiro', porta_malas: 'Porta-malas',
  lanternas: 'Lanternas', parachoque_t: 'Para-choque', lateral_t: 'Lateral traseira', rodas: 'Rodas e pneus', motor: 'Motor',
  admissao: 'Admissão e injeção', arrefecimento: 'Arrefecimento', eletrica: 'Elétrica', transmissao: 'Câmbio e embreagem',
  escapamento: 'Escapamento', tanque: 'Tanque', susp_d: 'Suspensão dianteira', susp_t: 'Suspensão traseira', freios: 'Freios e ABS',
  direcao: 'Direção', painel: 'Painel e console', bancos: 'Bancos e cintos', climatizacao: 'Ar-condicionado',
};
const ZICO = {
  capo: '<path d="M3 18l3-10h12l3 10z"/><path d="M12 8v10"/>',
  parachoque_d: '<path d="M5 11l2-4h10l2 4"/><path d="M3 11h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8.5 14.5h7"/>',
  farois: '<path d="M11 6a6 6 0 0 0 0 12h1.5V6z"/><path d="M15.5 8.5H21M15.5 12H21M15.5 15.5H21"/>',
  paralamas: '<path d="M2 17h3.2a6.8 6.8 0 0 1 13.6 0H22"/><path d="M2 17V9.5h20V17"/><circle cx="12" cy="18" r="3.2"/>',
  porta_d: '<path d="M5 20V10l5.5-6H19v16z"/><path d="M7.5 11l3.5-4h6v4z"/><path d="M14 14.5h2.5"/>',
  porta_t: '<path d="M5 20V4h8.5L19 10v10z"/><path d="M7 7h6l3.5 4H7z"/><path d="M8 14.5h2.5"/>',
  retrovisores: '<path d="M4 8h10a3.5 3.5 0 0 1 0 7H6.5z"/><path d="M17.5 11.5H21v5"/>',
  parabrisa: '<path d="M3 17l3-10h12l3 10z"/><path d="M8.5 16l5-6"/>',
  teto: '<path d="M2.5 17h19"/><path d="M5.5 17l3.5-7h6l3.5 7"/><path d="M12 10v7"/>',
  vidro_t: '<path d="M5 17l2-9h10l2 9z"/><path d="M8.5 11h7M8 13.5h8"/>',
  porta_malas: '<path d="M3 18v-6h18v6z"/><path d="M5 12l3-6h8l3 6"/><path d="M10 15h4"/>',
  lanternas: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 8v8M13 8v8"/>',
  parachoque_t: '<path d="M3 9h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><rect x="9" y="10.5" width="6" height="3" rx=".5"/>',
  lateral_t: '<path d="M3 19V9l5-4h13v14z"/><circle cx="15" cy="11" r="2.3"/><path d="M3 15h18"/>',
  rodas: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M12 14.5V21M3 12h6.5M14.5 12H21"/>',
  motor: '<path d="M4 10h3V8h6v2h4l2 2v5h-2v2H8l-2-2H4z"/><path d="M2 12v4M10 8V6h4"/>',
  admissao: '<path d="M3 8c3 0 3 2 6 2s3-2 6-2 3 2 6 2"/><path d="M3 14c3 0 3 2 6 2s3-2 6-2 3 2 6 2"/>',
  arrefecimento: '<path d="M10 3v10.5"/><circle cx="10" cy="17" r="3.5"/><path d="M14.5 6h4M14.5 9.5h4M14.5 13h4"/>',
  eletrica: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5h3v2M14 7V5h3v2M6.5 13h4M13.5 13h4M15.5 11v4"/>',
  transmissao: '<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><path d="M6 7.6v8.8M12 7.6v8.8M18 7.6V12H6"/>',
  escapamento: '<path d="M2 14h11l2-2h4v6h-4l-2-2H2z"/><path d="M20 9c1-1 1-2.5 0-3.5"/>',
  tanque: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  susp_d: '<path d="M12 2v3M12 19v3M8 5h8M8 19h8"/><path d="M8.5 7l7 2-7 2 7 2-7 2 7 2"/>',
  susp_t: '<path d="M12 2v3M12 19v3M8 5h8M8 19h8"/><path d="M8.5 7l7 2-7 2 7 2-7 2 7 2"/>',
  freios: '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="2.5"/><path d="M15.5 4.5a9.5 9.5 0 0 1 4.5 5"/>',
  direcao: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3.5 10H10M14 10h6.5M12 14v7"/>',
  painel: '<path d="M3 17a9 9 0 0 1 18 0z"/><path d="M12 17l4-5"/>',
  bancos: '<path d="M7 3h4l1 10H8z"/><path d="M8 13h9l1 4H8"/><path d="M9 17v4M16 17v4"/>',
  climatizacao: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M10 5l2 2 2-2M10 19l2-2 2 2"/>',
};
const nomeCurto = id => (ZONA_CURTO[id] || ZONA_POR_ID[id].nome).replace(/-/g, '‑');
function renderChips() {
  const el = $('#chips');
  el.innerHTML = zonasRegiao().map(id => `<button data-pino="${id}" class="${ui.zona === id ? 'on' : ''}" title="${esc(ZONA_POR_ID[id].nome)}">
    <svg viewBox="0 0 24 24" aria-hidden="true">${ZICO[id] || ''}</svg><span>${esc(nomeCurto(id))}</span></button>`).join('');
  el.classList.toggle('vazio', !el.childElementCount);
  ajustarChips();
  const on = el.querySelector('.on');   // subitem escolhido fica à vista na fileira
  el.scrollLeft = on ? on.offsetLeft - el.clientWidth / 2 + on.offsetWidth / 2 : 0;
  requestAnimationFrame(bordasChips);
  // botão "voltar à vista da zona": só quando há uma zona/região enquadrada (na visão geral o "carro inteiro" já faz isso)
  $('.cam-zona').hidden = !ui.zona && !(ui.reg[ui.filtro] > 0);
}
// Nenhum nome pode ser cortado: se uma palavra não couber no botão, a letra diminui; se ainda não couber, a barra vira duas fileiras
function ajustarChips() {
  const el = $('#chips'); if (!el.childElementCount) return;
  const transborda = () => [...el.querySelectorAll('span')].some(s => s.scrollWidth > s.clientWidth + 1 || s.offsetHeight > parseFloat(getComputedStyle(s).lineHeight) * 2 + 2);
  el.classList.remove('aperta', 'duas');
  if (!transborda()) return;
  el.classList.add('aperta');
  if (!transborda()) return;
  el.classList.replace('aperta', 'duas');   // duas fileiras: cada botão fica mais largo, volta a letra normal
  if (transborda()) el.classList.add('aperta');
}
// Os subitens ficam logo abaixo do menu de regiões (a altura do menu muda com o título em duas linhas e com o painel de alertas)
function posicionarChips() {
  document.documentElement.style.setProperty('--chips-top', Math.round($('#carrossel').getBoundingClientRect().bottom + 8) + 'px');
}
// Título da região sem reticências: a fonte diminui até caber; se nem assim couber, quebra em duas linhas
function ajustarTitulo() {
  const b = $('.car-titulo b'); if (!b) return;
  b.classList.remove('duas'); b.style.fontSize = '';
  let fs = parseFloat(getComputedStyle(b).fontSize);
  const min = Math.max(15, fs * 0.72);
  while (b.scrollWidth > b.clientWidth + 1 && fs > min) { fs -= 1; b.style.fontSize = fs + 'px'; }
  if (b.scrollWidth > b.clientWidth + 1) { b.style.fontSize = ''; b.classList.add('duas'); }
}

// Rótulo que segue o mouse: o que o clique vai selecionar e se dá para atravessar
function mostrarRotulo(id, e, info) {
  const el = $('#rotulo');
  if (!id || !e) { el.hidden = true; return; }
  const extra = info?.atravessa ? 'clique para ver o que está atrás'
    : info?.atras ? `+${info.atras} atrás · clique de novo para atravessar` : '';
  el.innerHTML = `${esc(ZONA_POR_ID[id]?.nome || id)}${extra ? `<small>${extra}</small>` : ''}`;
  el.style.left = Math.min(e.clientX + 16, window.innerWidth - 270) + 'px';
  el.style.top = (e.clientY + 18) + 'px';
  el.hidden = false;
}

// ── Livrete de manutenção ─────────────────────────────────
// Abas do livro (cada uma com a cor da orelha). Cabeçalho e botões ficam fixos; só a lista do meio rola.
// (os alertas saíram do livro: ficam nas luzes do painel superior)
const ABAS_LIVRO = [['veiculo', 'Veículo'], ['historico', 'Histórico'], ['revisoes', 'Revisões'], ['despesas', 'Despesas'], ['ganhos', 'Ganhos']];
function abrirLivrete(aba) {
  if (aba === 'alertas') return abrirAlertas();
  fecharMenus(); fecharModal();
  if (aba && aba !== ui.livro.aba) { ui.livro.aba = aba; ui.livro.editando = false; gravarUi({ livroAba: aba }); }
  ui.livrete = true;
  $('#rotulo').hidden = true;
  $('#livrete').hidden = false;
  renderLivrete();
  carro.pausar(true);   // o 3D fica parado atrás do caderno (desfocado; na tela deitada, à vista no palco)
}
function fecharLivrete() {
  if (ui.livro.editando) cancelarEdicaoVeiculo();
  fecharMenuRegistro();
  ui.livrete = false; $('#livrete').hidden = true; $('#livrete').innerHTML = '';
  carro.pausar(false);
}
// (o livro não é redesenhado no resize: no celular o teclado redimensiona a tela e isso apagava o campo em edição)

function carimbo(status) {
  return {
    ok: '<span class="carimbo ok"><b>Revisado</b><small>OK</small></span>',
    vencido: '<span class="carimbo vencido"><b>Vencido</b></span>',
    proximo: '<span class="carimbo proximo"><small>Vence em breve</small><b>Atenção</b></span>',
    'sem-registro': '<span class="carimbo neutro"><b>Sem registro</b></span>',
    'sem-intervalo': '<span class="carimbo neutro"><b>A definir</b></span>',
  }[status] || '';
}
function quandoLembrete(l) {
  if (l.status === 'sem-registro') return 'Registre a última vez que foi feito';
  if (l.status === 'sem-intervalo') return 'Defina o intervalo em “Ajustar intervalos”';
  const p = [];
  if (l.proxKm) p.push(`aos ${D.km(l.proxKm)}`);
  if (l.proxData) p.push(`até ${D.dataBR(l.proxData)}`);
  return `Próxima ${p.join(' ou ')} · última ${D.dataBR(l.ultimo.data)}`;
}
// quanto do intervalo já foi usado (0 a 1; o que estiver mais perto entre km e tempo); null sem registro ou sem intervalo
function fracLembrete(l) {
  if (!l.ultimo || (!l.km && !l.meses)) return null;
  const fk = l.km && l.faltaKm !== null ? 1 - l.faltaKm / l.km : 0, fd = l.meses && l.faltaDias !== null ? 1 - l.faltaDias / (l.meses * 30.44) : 0;
  return Math.max(0, Math.min(1, Math.max(fk, fd)));
}
// Cartão da revisão: toque abre/fecha os detalhes (texto completo, intervalo, especificação e o último serviço).
// O lançamento fica no botão "Anotar serviço" do rodapé.
function cartaoLembrete(l) {
  const aberto = ui.livro.rev === l.id, u = l.ultimo;
  const intervalo = [l.km ? 'a cada ' + D.km(l.km) : '', l.meses ? `${l.km ? '' : 'a cada '}${l.meses} meses` : ''].filter(Boolean).join(' ou ') || 'sem intervalo definido';
  // v10.9: fechado = ícone, nome curto, carimbo (menor) e a barra do quanto já se usou do intervalo; o texto vai para os detalhes
  const fr = fracLembrete(l);
  return `<div class="l-card rev rev2 st-borda-${l.status} ${aberto ? 'aberto' : ''}">
    <button class="rev-cab" data-rev="${l.id}" aria-expanded="${aberto}" title="${esc(l.nome)}">
      <span class="l-ico">${SICO[l.id] || ICO.chave}</span>
      <span class="l-txt"><b>${esc(curtoServ(l.nome))}</b>${fr !== null ? `<span class="rev-barra st-${l.status}"><i style="width:${Math.round(fr * 100)}%"></i></span>` : ''}</span>${carimbo(l.status)}</button>
    ${aberto ? `<div class="rev-det">
      <dl>
        ${l.proxKm || l.proxData ? '' : `<dt>Situação</dt><dd>${esc(quandoLembrete(l))}</dd>`}
        <dt>Intervalo</dt><dd>${intervalo}</dd>
        ${l.proxKm || l.proxData ? `<dt>Próxima</dt><dd>${[l.proxKm ? 'aos ' + D.km(l.proxKm) : '', l.proxData ? 'até ' + D.dataBR(l.proxData) : ''].filter(Boolean).join(' ou ')}${l.faltaKm !== null || l.faltaDias !== null ? ` <span class="rev-falta">(${esc(textoLembrete(l).replace(l.nome + ': ', ''))})</span>` : ''}</dd>` : ''}
        <dt>Especificação</dt><dd>${esc(l.detalhe || '—')}</dd>
        <dt>Anterior</dt><dd>${u ? `${D.dataBR(u.data)} · ${D.km(u.km)}${u.oficina ? ' · ' + esc(u.oficina) : ''}${D.totalRegistro(u) ? ' · ' + D.brl(D.totalRegistro(u)) : ''}<br><i>${esc(u.titulo || TIPOS[u.tipo])}</i>` : 'nenhum registro ainda'}</dd>
      </dl>
      ${u ? `<button class="rev-ver" data-acao="item-ver" data-item="reg:${u.id}">${ICO.olho} Ver serviço anterior</button>` : ''}
    </div>` : ''}
  </div>`;
}
// botões do rodapé do livro (repaginados com ícone)
const BTN_ANOTAR = `<button class="pri btn-anotar" data-acao="novo-registro" title="Anotar um serviço feito">${ICO.carimboMais}<span>Anotar serviço</span></button>`;

// Despesas (manutenção + combustível) e ganhos: período, categoria e faixa de valor
const PERIODOS = [['30d', 'Últimos 30 dias'], ['3m', 'Últimos 3 meses'], ['12m', 'Últimos 12 meses'], ['ano', 'Este ano'], ['anoPassado', 'Ano passado'], ['tudo', 'Todo o período']];
const CATEGORIAS = [['todas', 'Tudo'], ['manutencao', 'Manutenção'], ['estetica', 'Estética'], ['combustivel', 'Combustível'], ['documentos', 'Documentos']];
const VALORES = [['todos', 'Qualquer valor'], ['ate200', 'Até R$ 200'], ['200a1000', 'R$ 200 a R$ 1.000'], ['mais1000', 'Acima de R$ 1.000']];
const ORDENS = [['recentes', 'Mais recentes'], ['antigas', 'Mais antigas'], ['maior', 'Maior valor'], ['menor', 'Menor valor']];
// fatias do gráfico de pizza das despesas: [chave, nome, cor]
const FATIAS = [['pecas', 'Peças', '#1d3f8f'], ['mao', 'Mão de obra', '#e08a3a'], ['estetica', 'Estética', '#8e44ad'], ['comb', 'Combustível', '#1f9d55'], ['docs', 'Documentos', '#c0392b']];
// Menu suspenso "Filtrar por" (categoria e valor, combináveis) e "Ordenar por"
function abrirMenuDesp(qual, el) {
  const aberto = $('#menu-desp')?.dataset.menu;
  fecharMenuRegistro();
  if (aberto === qual && !abrirMenuDesp.reabrir) return;   // segundo toque no mesmo botão fecha
  abrirMenuDesp.reabrir = false;
  const d = ui.livro.desp, chip = (k, [v, t]) => `<button data-desp-op="${k}:${v}" class="${d[k] === v ? 'ativo' : ''}" role="menuitemradio" aria-checked="${d[k] === v}">${t}</button>`;
  const m = document.createElement('div');
  m.id = 'menu-desp'; m.className = 'menu-reg menu-desp'; m.dataset.menu = qual; m.setAttribute('role', 'menu');
  m.innerHTML = qual === 'filtro'
    ? `<div class="md-grupo"><small>Categoria</small><div class="md-chips">${CATEGORIAS.map(o => chip('cat', o)).join('')}</div></div>
       <div class="md-grupo"><small>Valor</small><div class="md-chips">${VALORES.map(o => chip('valor', o)).join('')}</div></div>
       <div class="md-rod">${d.cat !== 'todas' || d.valor !== 'todos' ? `<button data-desp-op="limpar">Limpar filtros</button>` : ''}<button class="pri" data-acao="fechar-menu-desp">Pronto</button></div>`
    : `<div class="md-grupo"><small>Ordenar por</small><div class="md-lista">${ORDENS.map(o => chip('ordem', o)).join('')}</div></div>`;
  document.body.appendChild(m);
  const b = el.getBoundingClientRect(), h = m.offsetHeight, w = m.offsetWidth;
  m.style.left = Math.max(8, Math.min(b.left, window.innerWidth - w - 8)) + 'px';
  m.style.top = (b.bottom + h + 8 > window.innerHeight ? Math.max(8, b.top - h - 4) : b.bottom + 4) + 'px';
}
// a data (aaaa-mm-dd) está dentro do período escolhido?
function noPeriodo(data, periodo) {
  const hoje = new Date(D.hoje() + 'T12:00'), ano = hoje.getFullYear(), d = new Date(data + 'T12:00');
  const ini = { '30d': new Date(hoje - 30 * 864e5), '3m': new Date(new Date(hoje).setMonth(hoje.getMonth() - 3)), '12m': new Date(new Date(hoje).setFullYear(ano - 1)),
    ano: new Date(ano, 0, 1), anoPassado: new Date(ano - 1, 0, 1), tudo: null }[periodo];
  const fim = periodo === 'anoPassado' ? new Date(ano, 0, 1) : null;
  return (!ini || d >= ini) && (!fim || d < fim);
}
// manutenções e abastecimentos no mesmo formato
function itensDespesa() {
  const e = D.getEstado(), kml = D.consumo().porId;
  return [
    ...e.registros.map(r => ({ tipo: 'reg', cat: r.tipo === 'estetica' ? 'estetica' : 'manutencao', id: r.id, data: r.data, valor: D.totalRegistro(r), km: +r.km || 0, mao: +r.maoDeObra || 0,
      titulo: r.titulo || TIPOS[r.tipo], sub: `${ZONA_POR_ID[r.zona]?.nome || ''} · ${TIPOS[r.tipo] || ''}` })),
    ...e.abastecimentos.map(a => ({ tipo: 'abast', cat: 'combustivel', id: a.id, data: a.data, valor: +a.total || 0, km: +a.km || 0, comb: a.combustivel,
      titulo: `Abastecimento · ${COMB_POR_ID[a.combustivel]?.nome || a.combustivel}`,
      sub: `${fmt(a.litros, 2)} L · R$ ${fmtLitro(a.preco)}/L${kml[a.id] ? ` · ${fmt(kml[a.id], 1)} km/L` : ''}${a.cheio === false ? ' · parcial' : ''}${a.posto ? ' · ' + a.posto : ''}${a.geo ? ' · com localização' : ''}` })),
    // IPVA, licenciamento e seguro: contam na data em que foram pagos
    ...e.pagamentos.map(p => ({ tipo: 'pag', cat: 'documentos', id: p.id, data: p.data, valor: +p.valor || 0, km: 0,
      titulo: `${DOCS_POR_ID[p.doc]?.nome || p.doc} ${p.ano || ''}`.trim(),
      sub: `Documentos · pago em ${D.dataBR(p.data)}${p.doc === 'seguro' && e.documentos.seguro.seguradora ? ' · ' + e.documentos.seguro.seguradora : ''}` })),
  ];
}
function despesasFiltradas() {
  const { periodo, valor, ordem, cat } = ui.livro.desp;
  const faixa = { todos: [0, Infinity], ate200: [0, 200], '200a1000': [200, 1000], mais1000: [1000, Infinity] }[valor];
  const lista = itensDespesa().filter(x => (cat === 'todas' || x.cat === cat) && noPeriodo(x.data, periodo) && x.valor >= faixa[0] && x.valor <= faixa[1]);
  const por = { recentes: (a, b) => b.data.localeCompare(a.data) || b.km - a.km, antigas: (a, b) => a.data.localeCompare(b.data) || a.km - b.km,
    maior: (a, b) => b.valor - a.valor, menor: (a, b) => a.valor - b.valor }[ordem];
  return lista.sort(por);
}

function renderLivrete() {
  const L = ui.livro, aba = L.aba;
  fecharMenuRegistro();
  const ant = $('#livrete .l-corpo'), rolagem = ant?.dataset.aba === aba ? ant.scrollTop : 0;   // mantém a posição ao redesenhar a mesma aba
  const c = conteudoLivro[aba]();
  const corpo = c.itens ? (c.itens.length ? c.itens.join('') : c.vazio) : c.corpo;
  // O caderno é montado uma vez só (com a animação de abrir). Depois, trocar de aba ou tocar num item
  // só redesenha a folha: recriar o caderno repetia a animação e deixava a tela escura por um instante.
  let cad = $('#livrete .caderno');
  if (!cad) {
    $('#livrete').innerHTML = `<div class="caderno" role="dialog" aria-modal="true" aria-label="Livro de bordo">
      <nav class="l-abas" role="tablist">${ABAS_LIVRO.map(([k, t]) => `<button role="tab" class="l-aba ab-${k}" data-livro="${k}">${t}</button>`).join('')}</nav>
      <div class="folha"></div></div>`;
    cad = $('#livrete .caderno');
  }
  cad.className = `caderno aba-${aba}`;
  for (const b of cad.querySelectorAll('.l-aba')) { const sel = b.dataset.livro === aba; b.classList.toggle('ativo', sel); b.setAttribute('aria-selected', sel); }
  cad.querySelector('.folha').innerHTML = `
      <div class="espiral" aria-hidden="true"></div>
      <button class="fechar-l" data-acao="fechar-livrete" title="Fechar">${ICO.x}</button>
      <header class="l-cab"><div class="l-tit"><h1>${c.titulo}</h1>${c.sub ? `<p class="sub">${c.sub}</p>` : ''}</div>${c.ferramentas || ''}</header>
      ${c.topo || ''}
      <div class="l-corpo" data-aba="${aba}"><div class="l-lista">${c.antes || ''}${corpo}</div></div>
      <footer class="l-rod"><div class="l-acoes">${c.acoes || ''}</div></footer>`;
  $('#livrete .l-corpo').scrollTop = rolagem;
}

// Lançamentos do livro: "reg:id" (manutenção), "abast:id" (abastecimento), "ganho:id"
function buscarItem(chave) {
  const [tipo, id] = chave.split(':'), e = D.getEstado();
  return { tipo, obj: { reg: e.registros, abast: e.abastecimentos, ganho: e.ganhos, pag: e.pagamentos }[tipo]?.find(x => x.id === id) };
}
// Menu suspenso de um lançamento do histórico/despesas/ganhos: ver mais (manutenção), editar, excluir
function abrirMenuItem(chave, el) {
  const aberto = $('#menu-reg');
  fecharMenuRegistro();
  if (aberto?.dataset.id === chave) return;   // segundo toque no mesmo item fecha
  const { tipo, obj } = buscarItem(chave); if (!obj) return;
  const m = document.createElement('div');
  m.id = 'menu-reg'; m.className = 'menu-reg'; m.dataset.id = chave; m.setAttribute('role', 'menu');
  m.innerHTML = `${tipo === 'reg' ? `<button role="menuitem" data-acao="item-ver" data-item="${chave}">${ICO.olho}<span>Ver mais</span></button>` : ''}
    <button role="menuitem" data-acao="item-editar" data-item="${chave}">${ICO.lapis}<span>Editar</span></button>
    <button role="menuitem" class="perigo" data-acao="item-excluir" data-item="${chave}">${ICO.lixo}<span>Excluir</span></button>`;
  document.body.appendChild(m);
  el.classList.add('com-menu');
  const b = el.getBoundingClientRect(), h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(b.right - m.offsetWidth - 8, window.innerWidth - m.offsetWidth - 8)) + 'px';
  m.style.top = (b.bottom + h + 8 > window.innerHeight ? b.top - h - 4 : b.bottom + 4) + 'px';
}
function fecharMenuRegistro() {
  $('#menu-reg')?.remove(); $('#menu-desp')?.remove();
  document.querySelectorAll('.com-menu').forEach(e => e.classList.remove('com-menu'));
}
function modalDetalheRegistro(r) {
  abrirModal(`${cab(esc(r.titulo || TIPOS[r.tipo]))}
    <div class="cx-corpo detalhe-peca">
      <dl>
        <dt>Data</dt><dd>${D.dataBR(r.data)}</dd>
        <dt>Quilometragem</dt><dd>${D.km(r.km)}</dd>
        <dt>Tipo</dt><dd>${esc(TIPOS[r.tipo] || '—')}</dd>
        <dt>Zona do carro</dt><dd>${esc(ZONA_POR_ID[r.zona]?.nome || '—')}</dd>
        ${r.oficina ? `<dt>Oficina / loja</dt><dd>${esc(r.oficina)}</dd>` : ''}
        ${(r.servicos || []).length ? `<dt>Serviços programados</dt><dd>${r.servicos.map(s => esc(D.lembretes().find(l => l.id === s)?.nome || s)).join(', ')}</dd>` : ''}
      </dl>
      <div class="secao">Peças e valores</div>
      ${(r.pecas || []).length || +r.maoDeObra ? `<div class="reg" style="margin-top:0"><ul style="margin:0">${(r.pecas || []).map(p => `<li><span><span class="mono">${esc(p.oem || '—')}</span> ${esc(p.desc || '')} ×${p.qtd || 1}</span><span>${D.brl((+p.preco || 0) * (+p.qtd || 1))}</span></li>`).join('')}
        ${+r.maoDeObra ? `<li><span>Mão de obra</span><span>${D.brl(r.maoDeObra)}</span></li>` : ''}<li><b>Total</b><b>${D.brl(D.totalRegistro(r))}</b></li></ul></div>` : '<div class="p-sub">Sem peças ou valores anotados.</div>'}
      ${r.obs ? `<div class="secao">Observações</div><div class="p-sub" style="white-space:pre-wrap;color:var(--txt)">${esc(r.obs)}</div>` : ''}
      ${(r.anexos || []).length ? `<div class="secao">Fotos e notas fiscais</div><div class="anexos">${r.anexos.map(id => `<span class="anexo"><img data-anexo="${id}" data-ver-foto="${id}" alt="Foto anexada"></span>`).join('')}</div>` : ''}
    </div>
    <div class="cx-rodape"><button class="btn perigo" data-acao="item-excluir" data-item="reg:${r.id}" style="margin-right:auto">Excluir</button><button class="btn" data-acao="fechar-modal">Fechar</button><button class="btn pri" data-editar="${r.id}">Editar</button></div>`);
  Anexos.hidratar($('#modal'));
}
// Balão temporário sobre um campo (ex.: data da leitura do hodômetro)
function mostrarBalao(el, texto, abaixo = false) {
  el.querySelector('.balao')?.remove();
  const b = document.createElement('span'); b.className = 'balao' + (abaixo ? ' abaixo' : ''); b.textContent = texto; el.appendChild(b);
  // perto da borda da tela, o balão desliza para dentro (a setinha continua apontando para o elemento)
  const r = b.getBoundingClientRect(), dx = Math.max(0, 8 - r.left) - Math.max(0, r.right - (window.innerWidth - 8));
  if (dx) b.style.setProperty('--dx', dx + 'px');
  clearTimeout(mostrarBalao.h); mostrarBalao.h = setTimeout(() => b.remove(), 2600);
}

const conteudoLivro = {
  revisoes() {
    const ordem = { vencido: 0, proximo: 1, ok: 2, 'sem-registro': 3, 'sem-intervalo': 4 };
    const ls = D.lembretes().sort((a, b) => ordem[a.status] - ordem[b.status] || (a.faltaKm ?? 1e9) - (b.faltaKm ?? 1e9));
    const ok = ls.filter(l => l.status === 'ok').length;
    return {
      titulo: 'Revisões', sub: `Manutenção programada do manual · ${ok} de ${ls.length} em dia`,
      itens: ls.map(l => cartaoLembrete(l)),
      acoes: `<button data-acao="lembretes">${ICO.ajustes}<span>Ajustar intervalos</span></button>${BTN_ANOTAR}`,
    };
  },
  historico() {
    const regs = D.registrosOrdenados(), anos = {};
    for (const r of regs) (anos[(r.data || '????').slice(0, 4)] ||= []).push(r);
    const itens = [], lista = Object.entries(anos).sort((a, b) => b[0].localeCompare(a[0]));
    ui.livro.anos ||= new Set(lista.slice(0, 1).map(([a]) => a));   // começa só com o ano mais recente aberto
    for (const [ano, rs] of lista) {
      const tot = rs.reduce((s, r) => s + D.totalRegistro(r), 0), aberto = ui.livro.anos.has(ano);
      // o selo do ano abre/fecha os serviços daquele ano; contagem e total ficam sempre à vista
      itens.push(`<button class="l-ano ${aberto ? 'aberto' : ''}" data-ano="${ano}" aria-expanded="${aberto}"><b>${ano}</b>
        <span>${rs.length} serviço${rs.length > 1 ? 's' : ''} · ${D.brl(tot)}</span>${ICO.seta}</button>`);
      // v10.9: ícone do serviço (o do 1º serviço programado marcado; sem nenhum, o da parte do carro); a data vai para a linha de baixo
      if (aberto) rs.forEach((r, i) => itens.push(`<button class="l-evento l-evento2 ${i === rs.length - 1 ? 'ultimo' : ''}" data-item="reg:${r.id}" aria-haspopup="menu">
        <span class="ico-q">${r.servicos?.length && SICO[r.servicos[0]] ? SICO[r.servicos[0]] : svgDe(ZICO[r.zona] || TICO[r.tipo])}</span>
        <span class="l-txt"><b>${esc(r.titulo || TIPOS[r.tipo])}</b><small>${D.dataBR(r.data).slice(0, 5)} · ${D.km(r.km)}${r.oficina ? ' · ' + esc(r.oficina) : ''}</small></span>
        <span class="l-valor">${D.brl(D.totalRegistro(r))}</span></button>`));
    }
    return {
      // (com um ano só, o selo do ano já mostra a contagem e o total)
      titulo: 'Histórico', sub: lista.length > 1 ? `${regs.length} serviços · ${D.brl(regs.reduce((s, r) => s + D.totalRegistro(r), 0))}` : regs.length ? '' : 'Linha do tempo por ano',
      itens, vazio: '<div class="mao-vazio">Nenhum serviço anotado ainda.<br>Comece pela última troca de óleo!</div>',
      acoes: `${regs.length ? `<button data-acao="relatorio">${ICO.pdfArq}<span>Relatório PDF</span></button>` : ''}${BTN_ANOTAR}`,
    };
  },
  // gráfico de pizza grande no topo com a legenda embaixo (toque numa fatia para ver o valor; na de combustível
  // aparece o consumo), depois período + "Filtrar por" + "Ordenar por" e a lista. Tudo rola junto, para o
  // gráfico poder ser grande sem apertar a lista; os filtros grudam no topo ao rolar.
  despesas() {
    const d = ui.livro.desp, itens = despesasFiltradas(), cons = D.consumo();
    const soma = f => itens.filter(f).reduce((s, x) => s + x.valor, 0);
    const total = soma(() => true), mao = itens.filter(x => x.cat === 'manutencao').reduce((s, x) => s + (x.mao || 0), 0);
    const fatias = FATIAS.map(([k, nome, cor]) => [k, nome, cor, { pecas: soma(x => x.cat === 'manutencao') - mao, mao, estetica: soma(x => x.cat === 'estetica'), comb: soma(x => x.cat === 'combustivel'), docs: soma(x => x.cat === 'documentos') }[k]]);
    const sel = ui.livro.fatia, fSel = fatias.find(f => f[0] === sel);
    const pct = v => (total ? v / total * 100 : 0);
    let acum = 0;
    const arcos = total ? fatias.filter(f => f[3] > 0).map(([k, nome, cor, v]) => {
      const p = pct(v), off = 25 - acum; acum += p;
      return `<circle data-fatia="${k}" class="${sel === k ? 'sel' : ''}" r="15.915" cx="21" cy="21" stroke="${cor}" stroke-dasharray="${Math.max(p - (p < 100 ? .6 : 0), .01)} ${100 - p + (p < 100 ? .6 : 0)}" stroke-dashoffset="${off}"><title>${nome}: ${D.brl(v)}</title></circle>`;
    }).join('') : '';
    const nomeOp = (ops, v) => ops.find(o => o[0] === v)?.[1];
    const filtros = [d.cat !== 'todas' && nomeOp(CATEGORIAS, d.cat), d.valor !== 'todos' && nomeOp(VALORES, d.valor)].filter(Boolean);
    const detalhe = !fSel ? `<small class="pz-dica">Toque numa fatia para ver o detalhe</small>`
      : fSel[0] === 'comb' ? `<div class="pz-info" style="--cor:${fSel[2]}">${ICO.bomba}<span>${cons.media ? `Consumo médio <b>${fmt(cons.media, 1)} km/L</b> · ${D.brl(cons.custoKm)}/km<br><small>${D.km(cons.kmRodados)} medidos com ${fmt(cons.litros, 1)} L (tanque cheio a tanque cheio)</small>` : 'Consumo ainda não medido.<br><small>Complete o tanque 2× informando o km.</small>'}</span></div>`
      : `<div class="pz-info" style="--cor:${fSel[2]}"><span><b>${fSel[1]}</b>: ${D.brl(fSel[3])} · ${fmt(pct(fSel[3]), 1)}% do total</span></div>`;
    const e = D.getEstado(), temAlgo = e.registros.length || e.abastecimentos.length || e.pagamentos.length;
    return {
      titulo: 'Despesas',
      antes: `<div class="desp-topo">
        <div class="pizza">
          <svg viewBox="0 0 42 42" class="pz-svg" role="img" aria-label="Despesas por categoria"><circle r="15.915" cx="21" cy="21" class="pz-fundo"/>${arcos}</svg>
          <div class="pz-centro">${fSel ? `<b>${fmt(pct(fSel[3]), 0)}%</b><small>${fSel[1]}</small><small>${D.brl(fSel[3])}</small>` : `<small>Total</small><b>${D.brl(total).replace(/,\d\d$/, '')}</b><small>${itens.length} lançamento${itens.length === 1 ? '' : 's'}</small>`}</div>
        </div>
        <div class="pz-leg">${fatias.map(([k, nome, cor, v]) => `<button data-fatia="${k}" class="${sel === k ? 'sel' : ''} ${v ? '' : 'zero'}" style="--cor:${cor}"><i></i><span><b>${nome}</b><small>${D.brl(v)}${total && v ? ` · ${fmt(pct(v), 0)}%` : ''}</small></span></button>`).join('')}</div>
        ${detalhe}
      </div>
      <div class="desp-ctl">
        <label class="l-sel periodo"><select data-desp="periodo" aria-label="Período">${PERIODOS.map(([k, t]) => `<option value="${k}" ${k === d.periodo ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <button class="d-btn ${filtros.length ? 'ativo' : ''}" data-acao="desp-menu" data-menu="filtro" aria-haspopup="menu">${ICO.funil}<span><small>Filtrar por</small><b>${filtros.join(' · ') || 'Tudo'}</b></span></button>
        <button class="d-btn" data-acao="desp-menu" data-menu="ordem" aria-haspopup="menu">${ICO.ordenar}<span><small>Ordenar por</small><b>${nomeOp(ORDENS, d.ordem)}</b></span></button>
      </div>`,
      itens: itens.map(x => `<button class="l-desp ${x.tipo === 'abast' ? 'abast' : x.tipo === 'pag' ? 'abast pag' : ''}" data-item="${x.tipo}:${x.id}" aria-haspopup="menu" ${x.comb ? `style="--cor:${COMB_POR_ID[x.comb]?.cor}"` : x.tipo === 'pag' ? 'style="--cor:#c0392b"' : ''}>
        <span class="l-data">${D.dataBR(x.data)}</span>
        <span class="l-txt"><b>${esc(x.titulo)}</b><small>${esc(x.sub)}</small></span>
        <b class="l-valor">${D.brl(x.valor)}</b></button>`),
      vazio: `<div class="mao-vazio">Nenhuma despesa ${temAlgo ? 'com estes filtros' : 'anotada ainda'}.</div>`,
      acoes: `<button class="btn-abast" data-acao="abastecer" title="Registrar abastecimento">${ICO.bomba}<span>+ Abastecimento</span></button>${temAlgo ? `<button data-acao="exportar-csv">${ICO.planilha}<span>Exportar planilha</span></button>` : ''}`,
    };
  },
  ganhos() {
    const per = ui.livro.ganhosPeriodo;
    const gs = D.ganhosOrdenados().filter(g => noPeriodo(g.fim || g.inicio, per));
    const ganho = gs.reduce((s, g) => s + (+g.valor || 0), 0);
    const gasto = itensDespesa().filter(x => noPeriodo(x.data, per)).reduce((s, x) => s + x.valor, 0), saldo = ganho - gasto;
    const dias = g => Math.max(1, Math.round((new Date(g.fim) - new Date(g.inicio)) / 864e5) + 1);
    return {
      titulo: 'Ganhos', sub: '',
      ferramentas: `<div class="l-filtros"><label class="l-sel"><select data-ganhos="periodo">${PERIODOS.map(([k, t]) => `<option value="${k}" ${k === per ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>`,
      // v10.9: ícones nos três quadros (entrou, saiu, saldo = ganhos − gastos com o carro)
      topo: `<div class="l-resumo ganhos ganhos2" title="Motorista de aplicativo, caronas, ajudas… · saldo = ganhos − gastos com o carro no período">
        <div><i class="pos">${ICO_GANHO.entra}</i><b class="pos">${D.brl(ganho)}</b><small>ganhos · ${gs.length} período${gs.length === 1 ? '' : 's'}</small></div>
        <div><i>${ICO_GANHO.sai}</i><b>${D.brl(gasto)}</b><small>gastos com o carro</small></div>
        <div><i class="${saldo >= 0 ? 'pos' : 'neg'}">${ICO_GANHO.saldo}</i><b class="${saldo >= 0 ? 'pos' : 'neg'}">${D.brl(saldo)}</b><small>saldo</small></div></div>`,
      itens: gs.map(g => `<button class="l-ganho" data-item="ganho:${g.id}" aria-haspopup="menu">
        <span class="l-txt"><b>${D.dataBR(g.inicio).slice(0, 5)} a ${D.dataBR(g.fim)}</b><small>${dias(g)} dia${dias(g) > 1 ? 's' : ''} · ${D.brl((+g.valor || 0) / dias(g))}/dia</small></span>
        <b class="l-valor">${D.brl(g.valor)}</b></button>`),
      vazio: `<div class="mao-vazio">Nenhum ganho ${D.getEstado().ganhos.length ? 'neste período' : 'lançado ainda'}.<br>Lance o valor de cada semana.</div>`,
      acoes: `<button class="pri" data-acao="ganho-novo">${ICO.dinheiro}<span>+ Lançar ganhos</span></button>`,
    };
  },
  veiculo() {
    const v = D.getEstado().veiculo, ed = ui.livro.editando, estilo = cfg().documento;
    const corNome = (CORES.find(([, c]) => c === (ui.livro.cor || v.cor)) || ['—'])[0];
    // opcoes = lista de seleção (ex.: UF), cada uma 'valor' ou ['valor', 'texto']; vazio = sem a opção "—"
    // balao = texto mostrado ao tocar no campo fora da edição
    const campo = (rot, nome, { cls = '', valor, ph = '', tipo = 'text', opcoes, balao, vazio = true } = {}) => {
      if (ed && nome) {
        const ctl = opcoes ? `<select name="${nome}">${vazio ? '<option value="">—</option>' : ''}${opcoes.map(o => { const [val, txt] = [].concat(o, o).slice(0, 2);
          return `<option value="${esc(val)}" ${val === v[nome] ? 'selected' : ''}>${esc(txt)}</option>`; }).join('')}</select>`
          : `<input name="${nome}" type="${tipo}" value="${esc(v[nome] ?? '')}" placeholder="${ph}" autocomplete="off" ${tipo === 'number' ? 'inputmode="numeric"' : ''}>`;
        return `<label class="d-campo ${cls}"><span class="d-rot">${rot}</span>${ctl}</label>`;
      }
      // v10.9: fora da edição, campo vazio não aparece (o link "completar" no alto leva à edição)
      if (nome && valor === undefined && !v[nome]) { vazios++; return ''; }
      return `<div class="d-campo ${cls}" ${balao ? `data-balao="${esc(balao)}" role="button" tabindex="0"` : ''}><span class="d-rot">${rot}</span><span class="d-val">${esc(valor ?? (v[nome] || '—'))}</span></div>`;
    };
    let vazios = 0;
    // v10.9: vencimentos no alto, em grade 2×2 (o que pede ação primeiro); a ficha vem depois
    const vencTxt = d => d.status === 'dispensado' ? (d.doc === 'ipva' ? 'isento' : 'sem seguro')
      : d.status === 'sem-data' ? 'cadastrar' : d.status === 'ok' ? `em dia · ${D.dataBR(d.venc).slice(0, 6)}${d.venc.slice(2, 4)}`
      : d.status === 'vencido' ? 'vencido' : d.dias === 0 ? 'vence hoje' : `vence em ${nDias(d.dias)}`;
    const vencLinha = d => (d.parcela && d.parcela !== 'quitado' && d.status !== 'sem-data' ? `${d.parcela.replace('parcela ', '')} · ` : '') + vencTxt(d);
    const venc = `<div class="venc2-tit">Vencimentos</div><div class="venc2">${statusDocumentos().map(d => `<button class="venc2-it st-${d.status}" data-doc="${d.doc}" title="${esc(d.nome)}">
      <span class="l-ico">${DOCS_POR_ID[d.doc].ico}</span><b>${d.nome}</b><small>${vencLinha(d)}</small></button>`).join('')}</div>`;
    const ficha = `<div class="doc doc-${estilo} ${ed ? 'editando' : ''}" data-doc>
        <div class="d-topo"><div><b>Ficha do veículo</b></div><img src="marca/icone-192.png" alt=""></div>
        <div class="d-grade">
          ${campo('Código Renavam', 'renavam', { cls: 'mono', ph: '11 dígitos' })}
          ${campo('Placa', 'placa', { cls: 'mono destaque', ph: 'ABC1D23' })}
          ${campo('Exercício', 'exercicio', { ph: String(new Date().getFullYear()) })}
          ${campo('Ano fabricação', 'anoFab', { ph: '2012' })}
          ${campo('Ano modelo', 'anoModelo', { ph: '2013' })}
          ${campo('Nome', 'proprietario', { cls: 'largo', ph: 'Proprietário (opcional)' })}
          ${campo('Categoria', 'categoria')}
          ${campo('Chassi', 'chassi', { cls: 'largo mono', ph: '17 caracteres' })}
          ${campo('Marca / Modelo / Versão', 'versao', { cls: 'largo', valor: nomeVersao(v), vazio: false, opcoes: VERSOES.map(x => [x, nomeVersao({ versao: x })]) })}
          ${campo('Espécie / Tipo', null, { valor: 'PASSAGEIRO / AUTOMÓVEL' })}
          ${campo('Combustível', 'combustivel')}
          ${campo('Cor predominante', null, { valor: corNome })}
          ${campo('Potência / Cilindrada', null, { valor: '160CV / 1998' })}
          ${campo('Nº do motor', 'motorNum', { cls: 'mono' })}
          ${campo('Local', 'municipio', { cls: 'largo', ph: 'Município' })}
          ${campo('UF', 'uf', { opcoes: UFS })}
        </div>
        <div class="d-app">
          ${campo('Apelido no app', 'apelido')}
          ${campo('Produção (aaaa.mm)', 'producao', { ph: '2012.05', valor: v.producao || '—' })}
          <div class="d-campo"><span class="d-rot">Cor no 3D</span><div class="cores">${CORES.map(([n, c]) => `<button type="button" title="${n}" ${ed ? `data-cor="${c}"` : 'disabled'} class="${(ui.livro.cor || v.cor) === c ? 'ativo' : ''}" style="background:${c}"></button>`).join('')}</div></div>
        </div>
      </div>`;
    return {
      titulo: 'Veículo',
      ferramentas: trocaDoc(estilo),
      corpo: `${ed ? '' : venc}
      <div class="venc2-tit">Ficha${!ed && vazios ? ` <button class="ficha-comp" data-acao="editar-veiculo">+ completar ${vazios} campo${vazios > 1 ? 's' : ''}</button>` : ''}</div>
      ${ficha}`,
      acoes: ed ? `<button data-acao="cancelar-veiculo">Cancelar</button><button class="pri" data-acao="salvar-veiculo">Salvar</button>`
        : `<button class="pri" data-acao="editar-veiculo">Editar dados</button>`,
    };
  },
};
function cancelarEdicaoVeiculo() {
  ui.livro.editando = false;
  if (ui.livro.cor) { carro.setCor(corCarro()); ui.livro.cor = null; }
}

function baixar(blob, nome) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 2600);
}
function irParaGrupo(gid) {
  const z = zonaDoGrupo(gid); if (!z) return;
  fecharModal();
  // guarda onde a lista de grupos estava, para o "voltar" retornar ao mesmo ponto
  ui.rolagemGrupos = ui.zona === z.id && ui.aba === 'pecas' && !ui.grupo ? $('#painel .p-corpo')?.scrollTop || 0 : 0;
  if (ui.zona !== z.id) carro.selecionar(z.id, true);
  ui.aba = 'pecas'; ui.grupo = gid; ui.esq = 0; renderPainel();
  rolarPainel(0);   // o diagrama sempre começa do topo
}
const rolarPainel = y => { const c = $('#painel .p-corpo'); if (c) c.scrollTop = y; };

function onClique(e) {
  const calibAberto = !$('#calib-pop').hidden;   // tocar de novo na luz fecha o cartão
  // clique fora dos menus suspensos fecha-os (uma opção do botão + também fecha, depois de escolhida)
  if ((!e.target.closest('#filtro, #odo-caixa, #nav-inf, #calib-pop') || e.target.closest('#fab-menu [data-acao], #mais-pop [data-acao], #mais-pop [data-livro]')) && menuAberto()) fecharMenus();
  if ($('#menu-reg') && !e.target.closest('#menu-reg') && !e.target.closest('[data-item]')) fecharMenuRegistro();
  if ($('#menu-desp') && !e.target.closest('#menu-desp, [data-acao="desp-menu"]')) fecharMenuRegistro();
  const t = e.target.closest('[data-passo],[data-acao],[data-aba],[data-grupo],[data-esq],[data-peca],[data-filtro],[data-livro],[data-item],[data-ano],[data-balao],[data-cfg],[data-bico],[data-doc],[data-ver-foto],[data-rmfoto],[data-pino],[data-zona],[data-editar],[data-trocar],[data-servico],[data-copiar],[data-rmpeca],[data-sugpeca],[data-cor],[data-sec],[data-rev],[data-fatia],[data-desp-op],[data-perso],[data-pag],[data-calib-dias],[data-pneu-op],[data-pneu-eixo]');
  if (!t) {
    if (e.target.id === 'modal') fecharModal();
    else if (e.target.id === 'livrete') fecharLivrete();   // toque fora do caderno
    return;
  }
  const ds = t.dataset;
  if (ds.passo) return passoRegiao(+ds.passo);
  if (ds.filtro) return setFiltro(ds.filtro);
  if (ds.livro) { if (ui.livro.editando) cancelarEdicaoVeiculo(); return abrirLivrete(ds.livro); }
  if (ds.item && !ds.acao) return abrirMenuItem(ds.item, t);
  if (ds.ano) { const a = ui.livro.anos; a.has(ds.ano) ? a.delete(ds.ano) : a.add(ds.ano); return renderLivrete(); }
  if (ds.rev) {   // revisão: abre/fecha os detalhes (um item aberto por vez)
    ui.livro.rev = ui.livro.rev === ds.rev ? null : ds.rev; renderLivrete();
    $(`[data-rev="${ds.rev}"]`)?.closest('.l-card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return;
  }
  if (ds.fatia) { ui.livro.fatia = ui.livro.fatia === ds.fatia ? null : ds.fatia; return renderLivrete(); }
  if (ds.despOp) {   // opção do "Filtrar por" / "Ordenar por"
    const [k, v] = ds.despOp.split(':'), d = ui.livro.desp;
    if (k === 'limpar') { d.cat = 'todas'; d.valor = 'todos'; } else d[k] = v;
    renderLivrete();
    if (k !== 'ordem') { abrirMenuDesp.reabrir = true; abrirMenuDesp('filtro', $('[data-menu="filtro"]')); }   // filtros combináveis: o menu continua aberto
    return;
  }
  if (ds.balao) return mostrarBalao(t, ds.balao);
  if (ds.pneuEixo && ui.perso) { ui.persoEixo = ds.pneuEixo; return renderPerso(); }
  if (ds.pneuOp && ui.perso) {
    if (ds.pneuOp === 'original') return aplicarPneu(ui.persoEixo || 'ambos', PNEU_ORIGINAL);
    const av = ui.persoAviso; if (!av) return;
    if (ds.pneuOp === 'usar') av.lista.forEach(s => ui.pneusAceitos.add(s));
    else Object.assign(ui.perso, av.antes);   // voltar: desfaz até a última medida aceita
    ui.persoAviso = null;
    carro.setPersonalizacao({ ...cfg(), ...ui.perso });
    renderPerso(); return ajustarMargem();
  }
  if (ds.calibDias) { D.atualizarConfig({ calibragemDias: +ds.calibDias }); renderCalib(); return posicionarCalib(); }
  if (ds.cfg) {
    const [k, v] = ds.cfg.split(':'), val = v === 'true' ? true : v === 'false' ? false : v === 'null' ? null : /^\d+$/.test(v) ? +v : v;
    D.atualizarConfig({ [k]: val });
    if (k === 'tema') aplicarTema();
    if (k === 'pinos') $('#pinos').hidden = !val;
    if (k === 'odometro') atualizarBarra();
    if (k === 'modoTela') {
      if (t.closest('#tela-pop')) fecharMenus();
      atualizarModoTela();
      toast(val === 'empe' ? 'Tela em pé · para voltar: Configurações → Disposição da tela' : val === 'deitado' ? 'Tela deitada fixa' : 'Tela automática');
    }
    if ($('#modal .cfg')) modalConfig();
    if ($('#modal .painel-instr')) abrirAlertas();
    return;
  }
  if (ds.perso) {   // opção do personalizar: aparece no carro, mas só é salva no ✓
    const [k, v] = ds.perso.split(':');
    ui.perso[k] = v === 'true' ? true : v === 'false' ? false : v === 'null' ? null : v;
    if (k === 'rodaModelo') {
      // v10.11: o modelo vem na cor de fábrica (pode trocar depois) e o pneu acompanha o aro: aro 16 → 205/60 R16 (o de fábrica
      // do HL, mesmo diâmetro do original); voltar a uma roda 18″ com pneu aro 16 → volta ao 215/45 R18
      // L40: generalizado: roda de fábrica = o aro dela; não original = mantém o aro atual se couber na faixa, senão o padrão
      const mod = modeloRoda(v), aro = mod[5], ad = aroPneu(ui.perso.pneu), at = aroPneu(ui.perso.pneuTras);
      ui.perso.corRodas = mod[4];
      const quer = typeof aro === 'number' ? aro : ad >= aro[0] && ad <= aro[1] ? ad : aro[2];
      if (ad !== quer || at !== quer) pneuDoAro(quer);
      ui.persoAviso = null;
    }
    carro.setPersonalizacao({ ...cfg(), ...ui.perso });
    return renderPerso();
  }
  if (ds.pag) { const p = D.getEstado().pagamentos.find(x => x.id === ds.pag); return p && modalPagamento(p, true); }
  if (ds.bico) {   // trocar de bico = trocar de combustível (sugere o último preço pago nele)
    const ult = D.abastecimentosOrdenados().find(x => x.combustivel === ds.bico);
    if (bomba.combustivel !== ds.bico && ult && !bomba.id) { bomba.preco = ult.preco; bomba.posto ||= ult.posto || ''; }
    bomba.combustivel = ds.bico;
    if (bomba.cheioAuto) bomba.cheio = tanqueCompletado();   // o preço sugerido muda os litros
    return renderBomba();
  }
  if (ds.doc) return modalDocumento(ds.doc);
  if (ds.verFoto) return verFoto(ds.verFoto);
  if (ds.rmfoto) {
    const id = ds.rmfoto;
    rascunho.anexos = rascunho.anexos.filter(x => x !== id);
    if (rascunho._novos?.includes(id)) { Anexos.excluir(id).catch(() => {}); rascunho._novos = rascunho._novos.filter(x => x !== id); }
    else (rascunho._removidos ||= []).push(id);   // foto já salva: só some de vez quando o registro for salvo
    return renderFotosForm();
  }
  if (ds.pino) return carro.selecionar(ds.pino, true);
  if (ds.zona) { fecharModal(); return carro.selecionar(ds.zona, true); }
  if (ds.aba) { ui.aba = ds.aba; ui.grupo = null; return renderPainel(); }
  if (ds.grupo) { e.preventDefault(); return irParaGrupo(ds.grupo); }
  if (ds.esq) { ui.esq = +ds.esq; renderPainel(); return rolarPainel(0); }
  if (ds.peca) { const [g, n, oem, ref] = JSON.parse(decodeURIComponent(ds.peca)); return modalPeca(g, n, oem, ref); }
  if (ds.editar) { fecharMenuRegistro(); const r = D.getEstado().registros.find(x => x.id === ds.editar); return r && modalRegistro(r); }
  if (ds.trocar) {
    const p = JSON.parse(decodeURIComponent(ds.trocar));
    modalRegistro(); rascunho.zona = zonaDoGrupo(p.grupo)?.id || ui.zona; rascunho._zonaManual = true; rascunho.titulo = 'Troca: ' + p.desc;
    rascunho.pecas.push({ oem: p.oem, desc: p.desc, ref: p.ref, qtd: 1, preco: '' }); return renderRegistro();
  }
  if (ds.servico) {
    const l = D.lembretes().find(x => x.id === ds.servico);
    modalRegistro(); rascunho.tipo = 'preventiva'; rascunho.zona = l.zona; rascunho.titulo = l.nome; rascunho.servicos = [l.id]; rascunho.servicoFixo = l.id; return renderRegistro();
  }
  if (ds.copiar) { navigator.clipboard?.writeText(ds.copiar).then(() => toast('Nº OEM copiado'), () => toast(ds.copiar)); return; }
  if (ds.rmpeca) { rascunho.pecas.splice(+ds.rmpeca, 1); return renderRegistro(); }
  if (ds.sugpeca) { const p = JSON.parse(decodeURIComponent(ds.sugpeca)); rascunho.pecas.push({ ...p, qtd: 1, preco: '' }); return renderRegistro(); }
  if (ds.cor) { document.querySelectorAll('[data-cor]').forEach(b => b.classList.toggle('ativo', b === t)); carro.setCor(ds.cor); ui.livro.cor = ds.cor; return; }
  if (ds.sec) { const g = t.nextElementSibling; g.hidden = !g.hidden; return; }

  switch (ds.acao) {
    case 'fechar-zona': return carro.selecionar(null, true);
    case 'fechar-modal': return fecharModal();
    case 'filtro': return alternarMenu('filtro');
    case 'config': fecharMenus(); return modalConfig();
    case 'fechar-livrete': return fecharLivrete();
    case 'editar-veiculo': ui.livro.editando = true; return renderLivrete();
    case 'cancelar-veiculo': cancelarEdicaoVeiculo(); return renderLivrete();
    case 'atualizar-km': return modalKm();
    case 'alertas': return abrirAlertas();
    // calibragem dos pneus: cartão flutuante embaixo da luz
    case 'calibragem': return calibAberto && t.closest('#luzes') ? undefined : abrirCalibragem();
    case 'calib-fechar': return fecharMenus();
    case 'calib-int': ui.calib.editarInt = true; renderCalib(); return posicionarCalib();
    case 'calib-feito': return salvarCalibragem();
    case 'consumo': {
      const c = D.consumo();
      return mostrarBalao($('#consumo-caixa'), c.media ? `Média ${fmt(c.media, 1)} km/L em ${D.km(c.kmRodados)}` : 'Complete o tanque 2× com o km', true);
    }
    case 'novidades': return modalNovidades();
    case 'backup': case 'exportar': return fazerBackup();
    case 'relatorio': return modalRelatorio();
    case 'gerar-relatorio': {
      const op = Object.fromEntries([...document.querySelectorAll('[data-rel]')].map(i => [i.dataset.rel, i.checked]));
      fecharModal(); return gerarRelatorio(op);
    }
    case 'doc-salvar': case 'doc-renovar': case 'doc-limpar': {
      const { k, campos } = camposDocumento();
      if (campos.dispensado) { D.atualizarDocumento(k, campos); fecharModal(); return toast(`${DOCS_POR_ID[k].nome}: ${DOCS_POR_ID[k].dispensa[1].toLowerCase()}`); }
      if (ds.acao === 'doc-limpar') campos.venc = '';
      if (ds.acao === 'doc-renovar') campos.venc = maisUmAno(campos.venc);
      if (ds.acao === 'doc-salvar' && !campos.venc) return toast('Informe a data de vencimento');
      D.atualizarDocumento(k, campos); fecharModal();
      return toast(ds.acao === 'doc-renovar' ? `Renovado até ${D.dataBR(campos.venc)}` : ds.acao === 'doc-limpar' ? 'Data removida' : 'Vencimento salvo');
    }
    case 'doc-info': { const el = $('[data-doc-info]'); if (el) el.hidden = !el.hidden; return; }
    // v10.9: IPVA cota única ou parcelado (o que já foi digitado continua no rascunho)
    case 'ipva-forma': { const { campos } = camposDocumento(); campos.forma = ds.forma; return modalDocumento('ipva', campos); }
    case 'ipva-pagar': {   // anota o pagamento da parcela hoje (a data e o valor podem ser corrigidos tocando no pagamento)
      const { campos } = camposDocumento();
      if (!campos.venc) return toast('Informe o 1º vencimento');
      if (!(+campos.valor > 0)) return toast('Informe o valor total do IPVA');
      D.atualizarDocumento('ipva', campos);
      const p = parcelasIpva()?.find(x => x.n === +ds.parc); if (!p) return;
      D.salvarPagamento({ doc: 'ipva', ano: p.ano, parcela: p.n, data: D.hoje(), valor: p.valor });
      if (!parcelasIpva().some(x => !x.pago)) {   // última parcela: o IPVA do ano seguinte começa a contar
        D.atualizarDocumento('ipva', { venc: maisUmAno(campos.venc) });
        toast(`IPVA ${p.ano} quitado · próximo 1º vencimento ${D.dataBR(maisUmAno(campos.venc))}`);
      } else toast(`Parcela ${p.n}/${p.de} paga · entra em Despesas`);
      return modalDocumento('ipva');
    }
    // pagamentos de IPVA, licenciamento e seguro
    case 'pag-novo': {   // guarda a data digitada antes de abrir o pagamento
      const { k, campos } = camposDocumento();
      if (!campos.dispensado) D.atualizarDocumento(k, campos);
      return modalPagamento({ doc: ds.docpag }, true);
    }
    case 'pag-cancelar': return modalPagamento.voltar ? modalDocumento(modalPagamento.atual.doc) : fecharModal();
    case 'pag-salvar': {
      const f = $('[data-pagform]'), p = modalPagamento.atual, val = n => f.querySelector(`[name=${n}]`).value;
      const pag = { ...p, ano: +val('ano') || '', data: val('data'), valor: numero(val('valor')) };
      if (!pag.data) return toast('Informe a data do pagamento');
      if (!(pag.valor > 0)) return toast('Informe o valor pago');
      const renovar = !!$('[data-pag-renovar]')?.checked, venc = D.getEstado().documentos[pag.doc].venc;
      D.salvarPagamento(pag);
      if (renovar && venc) D.atualizarDocumento(pag.doc, { venc: maisUmAno(venc) });
      toast(renovar && venc ? `Pagamento anotado · próximo vencimento ${D.dataBR(maisUmAno(venc))}` : 'Pagamento salvo · entra em Despesas');
      return modalPagamento.voltar ? modalDocumento(pag.doc) : fecharModal();
    }
    case 'pag-excluir': {
      const p = modalPagamento.atual;
      if (!confirm(`Excluir o pagamento de ${DOCS_POR_ID[p.doc].nome} ${p.ano || ''}? Esta ação não pode ser desfeita.`)) return;
      D.excluirPagamento(p.id); toast('Pagamento excluído');
      return modalPagamento.voltar ? modalDocumento(p.doc) : fecharModal();
    }
    // personalizar (toque longo no carro): rascunho na tela, salvo só no ✓
    case 'personalizar': case 'perso-iniciar': return iniciarPerso();
    case 'perso-confirmar':   // medida fora de ±3% ainda sem resposta: pede para confirmar antes de salvar
      if (ui.persoAviso) { ui.persoSub = 'pneus'; renderPerso(); ajustarMargem(); return toast('Confirme a medida do pneu (“Usar assim”) ou volte'); }
      return fecharPerso(true);
    case 'perso-cancelar': return fecharPerso(false);
    case 'perso-mais': return mostrarBalao($('#perso-lista'), 'Mais peças: disponível em breve');
    case 'perso-sub': return abrirSubPerso(ds.sub);   // cor, aerofólio, placa, rodas, pneus (a câmera acompanha)
    case 'perso-embreve': return mostrarBalao(t, 'Em breve');
    case 'perso-cor-fabrica': {   // volta à cor do Veículo (a de fábrica)
      const fab = D.getEstado().veiculo.cor;
      ui.perso.corPerso = null; carro.setCor(fab); ui.corHsv = rgb2hsv(...hex2rgb(fab));
      atualizarCorUI(); return atualizarItemCor();
    }
    // barra inferior: livro (última aba vista), botão + e enquadrar o carro inteiro
    case 'livro': return abrirLivrete(ui.livro.aba);
    case 'fab': return alternarMenu('fab');
    case 'fab-fechar': return fecharMenus();
    case 'camera-reset': return enquadrarCarro();
    case 'camera-zona':   // volta ao enquadramento da peça aberta ou da região do menu
      fecharMenus();
      return ui.zona ? carro.reenquadrarSelecao() : carro.setRegiao(zonasRegiao(), regiaoAtual());
    case 'mais': return alternarMenu('mais');
    case 'perso-rolar': {
      if (telaLarga()) { const l = $('#perso-lista .perso-car'); l.scrollBy({ top: +ds.dir * l.clientHeight * 0.7, behavior: 'smooth' }); return; }
      const car = $('#perso-lista .perso-carrossel'); car.scrollBy({ left: +ds.dir * car.clientWidth * 0.7, behavior: 'smooth' }); return;
    }
    case 'pr-rolar': {   // L40: setas de Rodas
      if (ds.eixo === 'v') { const l = $('#perso-lista .perso-rodas'); l.scrollBy({ top: +ds.dir * l.clientHeight * 0.7, behavior: 'smooth' }); return; }
      const l = $('#perso-lista .pr-mods'); l.scrollBy({ left: +ds.dir * l.clientWidth * 0.7, behavior: 'smooth' }); return;
    }
    case 'roda-aro': {   // L40: diâmetro da roda não original = pneu ideal daquele aro nas quatro rodas
      pneuDoAro(+ds.aro);
      carro.setPersonalizacao({ ...cfg(), ...ui.perso });
      renderPerso(); ajustarMargem(); return;
    }
    case 'tela': return alternarMenu('tela');
    case 'manual-abrir': return fecharMenus();   // o link abre o PDF em outra aba
    case 'fechar-menus': return fecharMenus();
    case 'info-tipo': { const b = $('[data-info-tipo]'); b.hidden = !b.hidden; t.classList.toggle('ativo', !b.hidden); return; }
    case 'desp-menu': return abrirMenuDesp(ds.menu, t);
    case 'fechar-menu-desp': return fecharMenuRegistro();
    case 'confirmar-sim': { const f = confirmar.acao; confirmar.acao = null; fecharModal(); return f?.(); }
    case 'geo-salvar': {
      if (!navigator.geolocation) return toast('Este aparelho não informa a localização');
      t.disabled = true; t.classList.add('buscando'); toast('Buscando o GPS…');
      navigator.geolocation.getCurrentPosition(p => {
        if (!bomba || !$('.bomba')) return;
        bomba.geo = { lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), prec: Math.round(p.coords.accuracy) };
        renderBomba(); toast('Localização do posto salva');
      }, err => {
        if ($('.bomba')) renderBomba();
        toast(err.code === 1 ? 'Permita o acesso à localização para o app' : 'Não foi possível obter a localização');
      }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
      return;
    }
    case 'geo-remover': delete bomba.geo; return renderBomba();
    case 'salvar-odo': {
      const km = +$('[data-odo-km]').value;
      if (!km) return toast('Informe a quilometragem');
      D.atualizarVeiculo({ km, kmData: D.hoje() }); fecharMenus(); return toast('Hodômetro atualizado');
    }
    case 'abastecer': fecharModal(); return abrirBomba();
    case 'salvar-bomba': {
      if (!(+bomba.total > 0)) return toast('Informe o total pago');
      if (!(+bomba.preco > 0)) return toast('Informe o preço do litro');
      if (!bomba.data) return toast('Informe a data');
      bomba.litros = +litrosBomba().toFixed(3);
      bomba.km = +bomba.km || '';
      bomba.posto = (bomba.posto || '').trim();
      delete bomba.cheioAuto;   // só serve enquanto o formulário está aberto
      D.salvarAbastecimento(bomba); fecharModal();
      return toast(`Abastecimento salvo · ${fmt(bomba.litros, 2)} L`);
    }
    case 'ganho-novo': fecharModal(); return abrirGanho();
    case 'ganho-semana': {
      const [ini, fim] = semana(+ds.sem);
      $('[data-g="inicio"]').value = ini; $('[data-g="fim"]').value = fim; return;
    }
    case 'salvar-ganho': {
      const val = k => $(`[data-g="${k}"]`).value, g = { id: $('[data-ganho]').dataset.ganho || undefined, inicio: val('inicio'), fim: val('fim'), valor: numero(val('valor')) };
      if (!g.inicio || !g.fim) return toast('Informe as duas datas');
      if (g.fim < g.inicio) return toast('A data final é antes da inicial');
      if (!(g.valor > 0)) return toast('Informe o valor recebido');
      D.salvarGanho(g); fecharModal(); return toast('Ganhos salvos');
    }
    case 'item-ver': case 'item-editar': case 'item-excluir': {
      fecharMenuRegistro();
      const { tipo, obj } = buscarItem(ds.item); if (!obj) return;
      if (ds.acao === 'item-ver') return modalDetalheRegistro(obj);
      if (ds.acao === 'item-editar') return tipo === 'reg' ? modalRegistro(obj) : tipo === 'abast' ? abrirBomba(obj) : tipo === 'pag' ? modalPagamento(obj) : abrirGanho(obj);
      const nome = tipo === 'reg' ? `“${obj.titulo || TIPOS[obj.tipo]}” de ${D.dataBR(obj.data)}` : tipo === 'abast' ? `o abastecimento de ${D.dataBR(obj.data)}`
        : tipo === 'pag' ? `o pagamento de ${DOCS_POR_ID[obj.doc]?.nome || obj.doc} ${obj.ano || ''} (${D.dataBR(obj.data)})` : `os ganhos de ${D.dataBR(obj.inicio)} a ${D.dataBR(obj.fim)}`;
      if (!confirm(`Excluir ${nome}? Esta ação não pode ser desfeita.`)) return;
      ({ reg: D.excluirRegistro, abast: D.excluirAbastecimento, ganho: D.excluirGanho, pag: D.excluirPagamento })[tipo](obj.id);
      fecharModal(); return toast('Lançamento excluído');
    }
    case 'salvar-km': {
      const f = $('[data-km]'), km = +f.querySelector('[name=km]').value;
      if (!km) return toast('Informe a quilometragem');
      D.atualizarVeiculo({ km, kmData: f.querySelector('[name=kmData]').value || D.hoje() }); fecharModal(); return toast('Quilometragem atualizada');
    }
    case 'voltar-grupos': ui.grupo = null; renderPainel(); return rolarPainel(ui.rolagemGrupos || 0);
    case 'busca-global': ui.buscaGlobal = t.checked; return atualizarResultados(ZONA_POR_ID[ui.zona]);
    case 'novo-registro': return modalRegistro();
    case 'peca-avulsa': rascunho.pecas.push({ oem: '', desc: '', qtd: 1, preco: '' }); return renderRegistro();
    case 'salvar-registro': {
      if (!rascunho.data) return toast('Informe a data');
      if (rascunho.tituloAuto) rascunho.titulo = gerarTitulo(rascunho);
      if (!rascunho.titulo?.trim()) rascunho.titulo = gerarTitulo(rascunho);
      rascunho.pecas = rascunho.pecas.filter(p => p.oem || p.desc);
      if (rascunho.servicoFixo) rascunho.servicos = [rascunho.servicoFixo];
      const removidas = rascunho._removidos || [];
      delete rascunho.servicoFixo; delete rascunho._novos; delete rascunho._removidos; delete rascunho._zonaManual;
      if (!rascunho.anexos?.length) delete rascunho.anexos;
      D.salvarRegistro(rascunho); fecharModal(); toast('Registro salvo');
      if (removidas.length) Anexos.excluir(removidas).catch(() => {});
      if (ui.zona === rascunho.zona) { ui.aba = 'historico'; renderPainel(); }
      return;
    }
    case 'excluir-registro':
      if (confirm('Excluir este registro? Esta ação não pode ser desfeita.')) { D.excluirRegistro(rascunho.id); fecharModal(); toast('Registro excluído'); }
      return;
    case 'salvar-veiculo': {
      const dados = {};
      $('[data-doc]').querySelectorAll('input[name], select[name]').forEach(i => { dados[i.name] = i.type === 'number' ? +i.value || 0 : i.value.trim(); });
      if (dados.producao && !/^\d{4}\.\d{2}$/.test(dados.producao)) return toast('Data de produção no formato aaaa.mm');
      for (const k of ['placa', 'chassi', 'combustivel', 'categoria', 'uf', 'motorNum']) if (dados[k]) dados[k] = dados[k].toUpperCase();
      if (ui.livro.cor) dados.cor = ui.livro.cor;
      ui.livro.cor = null; ui.livro.editando = false;
      D.atualizarVeiculo(dados); atualizarPlaca();
      // com cor personalizada, o 3D continua com ela (a de fábrica fica só na ficha)
      if (cfg().corPerso) { carro.setCor(cfg().corPerso); return toast('Veículo atualizado · o 3D segue com a cor personalizada (Personalizar → Cor)'); }
      toast('Veículo atualizado'); return;
    }
    case 'lembretes': return modalLembretes();
    case 'salvar-lembretes':
      document.querySelectorAll('[data-lkm]').forEach(i => D.ajustarLembrete(i.dataset.lkm, +i.value || null, +$(`[data-lmes="${i.dataset.lkm}"]`).value || null));
      toast('Intervalos salvos'); return modalLembretes();
    case 'catalogo': fecharMenus(); return modalCatalogo();
    case 'exportar-csv': return exportarPlanilha();
    case 'importar': {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,.txt,application/json,text/plain';
      inp.onchange = async () => {
        try { const txt = await inp.files[0].text(); if (!confirm('Substituir os dados atuais pelos do backup?')) return; toast('Restaurando…'); await D.importarJSON(txt); carro.setCor(corCarro()); atualizarPlaca(); carro.setPersonalizacao(cfg()); aplicarTema(); $('#pinos').hidden = !cfg().pinos; fecharModal(); toast('Backup restaurado'); }
        catch (err) { toast(err.message); }
      };
      return inp.click();
    }
  }
}
// filtros de despesas e de ganhos (selects do livro)
function onTroca(e) {
  const { desp, ganhos, pneuCampo } = e.target.dataset;
  if (pneuCampo && ui.perso) {   // personalizar → pneus: troca só a largura, o perfil ou o aro (os outros ficam)
    const eixo = ui.persoEixo || 'ambos', atual = (eixo === 'tras' ? ui.perso.pneuTras : ui.perso.pneu) || PNEU_ORIGINAL;
    return aplicarPneu(eixo, medidaTexto({ ...lerMedida(atual), [pneuCampo]: +e.target.value }));
  }
  if (desp) ui.livro.desp[desp] = e.target.value;
  else if (ganhos) ui.livro.ganhosPeriodo = e.target.value;
  else return;
  renderLivrete();
}

iniciar();

// Instalável/offline (precisa de https ou localhost; no GitHub Pages funciona direto)
// Quando uma versão nova do service worker assume, recarrega uma vez para não ficar com arquivos de versões diferentes.
if ('serviceWorker' in navigator) {
  const tinha = !!navigator.serviceWorker.controller;
  let recarregou = false;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (tinha && !recarregou) { recarregou = true; location.reload(); } });
}
