/**
 * Dados editáveis da Caju do Mar.
 * Altere telefones, endereços, sabores, cupons e revendas aqui.
 */

const configuracao = {
  nomeMarca: "Caju do Mar",
  whatsapp: "5585999999999",
  mensagemDelivery: "Olá! Quero pedir um sorvete da Caju do Mar.",
  mensagemRevendedor: "Olá! Quero saber como ser revendedor da Caju do Mar.",
  mensagemCupom: "Olá! Quero usar o cupom {codigo} no delivery da Caju do Mar."
};

const sabores = [
  { nome: "Caju", descricao: "Cremoso, levemente ácido e muito nordestino.", cor: "#F97316", categoria: "cremosos", tag: "Cremoso", formatos: ["Casquinha", "Copinho", "Pote"] },
  { nome: "Cajá", descricao: "Doce na medida, com perfume marcante de fruta madura.", cor: "#EAB308", categoria: "tropicais", tag: "Tropical", formatos: ["Casquinha", "Copinho", "Pote"] },
  { nome: "Graviola", descricao: "Cremosa, suave e refrescante, com toque levemente ácido.", cor: "#A3E635", categoria: "cremosos", tag: "Cremoso", formatos: ["Copinho", "Pote"] },
  { nome: "Umbu", descricao: "Azedinho, leve e perfeito para os dias mais quentes.", cor: "#FACC15", categoria: "refrescantes", tag: "Refrescante", formatos: ["Casquinha", "Copinho"] },
  { nome: "Seriguela", descricao: "Doce, aromática e com final frutado muito especial.", cor: "#B45309", categoria: "tropicais", tag: "Tropical", formatos: ["Copinho", "Pote"] },
  { nome: "Acerola", descricao: "Vibrante, cítrica e cheia de energia tropical.", cor: "#DC2626", categoria: "citricos", tag: "Cítrico", formatos: ["Casquinha", "Copinho"] },
  { nome: "Manga", descricao: "Doce, sedosa e com sabor de verão no sertão.", cor: "#F59E0B", categoria: "cremosos", tag: "Cremoso", formatos: ["Casquinha", "Copinho", "Pote"] },
  { nome: "Tamarindo", descricao: "Azedo, marcante e refrescante, com personalidade.", cor: "#92400E", categoria: "citricos", tag: "Cítrico", formatos: ["Copinho", "Pote"] },
  { nome: "Maracujá", descricao: "Cremoso, ácido e aromático, com polpa natural.", cor: "#A16207", categoria: "citricos", tag: "Cítrico", formatos: ["Casquinha", "Copinho", "Pote"] },
  { nome: "Coco", descricao: "Bem cremoso, suave e com pedacinhos de coco.", cor: "#F5F5F4", categoria: "cremosos", tag: "Cremoso", formatos: ["Casquinha", "Copinho", "Pote"] },
  { nome: "Mangaba", descricao: "Doce, perfumada e com uma acidez delicada.", cor: "#FDE047", categoria: "tropicais", tag: "Tropical", formatos: ["Copinho", "Pote"] },
  { nome: "Pitanga", descricao: "Levemente ácida, vermelha e super refrescante.", cor: "#E11D48", categoria: "refrescantes", tag: "Refrescante", formatos: ["Casquinha", "Copinho"] },
  { nome: "Buriti", descricao: "Cremoso, encorpado e com sabor bem amazônico.", cor: "#C2410C", categoria: "tropicais", tag: "Tropical", formatos: ["Copinho", "Pote"] }
];

const cupons = [
  { dia: 0, nome: "Segunda do Caju", codigo: "CAJU10", desconto: "10%", cor: "#F97316", mascote: "saudacao", regras: "Válido apenas às segundas, em delivery e loja sede." },
  { dia: 1, nome: "Terça do Cajá", codigo: "CAJA15", desconto: "15%", cor: "#EAB308", mascote: "comendo", regras: "Válido apenas às terças, não cumulativo." },
  { dia: 2, nome: "Quarta da Graviola", codigo: "GRAVIOLA5", desconto: "5%", cor: "#A3E635", mascote: "saudacao", regras: "Válido apenas às quartas, sujeito à disponibilidade." },
  { dia: 3, nome: "Quinta do Umbu", codigo: "UMBU20", desconto: "20%", cor: "#FACC15", mascote: "comemorando", regras: "Válido apenas às quintas, em pedidos acima de R$ 30." },
  { dia: 4, nome: "Sexta da Acerola", codigo: "ACEROLA25", desconto: "25%", cor: "#DC2626", mascote: "comemorando", regras: "Válido apenas às sextas, não cumulativo." },
  { dia: 5, nome: "Sábado do Coco", codigo: "COCO10", desconto: "10%", cor: "#F5F5F4", mascote: "comendo", regras: "Válido apenas aos sábados, em loja e delivery." },
  { dia: 6, nome: "Domingo da Manga", codigo: "MANGA15", desconto: "15%", cor: "#F59E0B", mascote: "saudacao", regras: "Válido apenas aos domingos, sujeito à disponibilidade." }
];

const canais = [
  { titulo: "Lojas físicas", descricao: "Visite nossa loja sede e escolha seu sabor na hora.", icone: "🏪", botao: { texto: "Ver loja", destino: "#loja" } },
  { titulo: "Carrinhos da marca", descricao: "Encontre nossos carrinhos em pontos movimentados da cidade.", icone: "🛒", botao: { texto: "Ver pontos", destino: "#lista-carrinhos" } },
  { titulo: "Revendas parceiras", descricao: "Sabores Caju do Mar em mercados, cafeterias e quiosques parceiros.", icone: "🤝", botao: { texto: "Ver revendas", destino: "#lista-revendas" } },
  { titulo: "Delivery", descricao: "Peça pelo WhatsApp ou pelos aplicativos parceiros.", icone: "🛵", botao: { texto: "Pedir agora", destino: "#delivery" } }
];

const carrinhos = [
  "Praia do Futuro — todos os dias, das 14h às 22h (exemplo)",
  "Feira de Mucuripe — sábados e domingos, das 8h às 13h (exemplo)",
  "Parque do Cocó — fins de semana, das 16h às 21h (exemplo)"
];

const revendas = [
  "Mercado Bom Sabor — Rua Exemplo, 100 (exemplo)",
  "Cafeteria Sol & Mar — Av. Beira Mar, 250 (exemplo)",
  "Quiosque Pôr do Sol — Praia do Futuro (exemplo)"
];

const depoimentos = [
  { nome: "Ana (exemplo)", texto: "O cajá é incrível! Cremoso e com gosto de fruta de verdade." },
  { nome: "Lucas (exemplo)", texto: "Pedi pelo WhatsApp e chegou super gelado. Recomendo o umbu." },
  { nome: "Mariana (exemplo)", texto: "A graviola virou meu sabor favorito. Atendimento muito acolhedor." }
];

const perguntasFrequentes = [
  { pergunta: "Os sorvetes têm corantes artificiais?", resposta: "Nossas receitas são artesanais e não utilizam corantes artificiais. A cor vem principalmente das frutas e ingredientes naturais." },
  { pergunta: "Quais formatos estão disponíveis?", resposta: "Dependendo do sabor, você encontra casquinha, copinho e pote para levar para casa." },
  { pergunta: "Como funciona o cupom do dia?", resposta: "Cada dia da semana tem um cupom diferente. Copie o código e informe no pedido pelo WhatsApp ou apresente na loja, conforme as regras." },
  { pergunta: "Vocês fazem delivery?", resposta: "Sim. Você pode pedir pelo WhatsApp ou utilizar os aplicativos parceiros indicados na seção de delivery." },
  { pergunta: "Como me tornar revendedor?", resposta: "Preencha o formulário da seção Seja revendedor. Nossa equipe receberá seu interesse e explicará as condições." }
];