/**
 * Seed script — importa todos os projetos hardcoded para o Sanity
 *
 * Como usar:
 *   1. Adicione SANITY_WRITE_TOKEN no .env.local (token com papel Editor)
 *   2. node scripts/seed.mjs
 */

import { createClient } from '@sanity/client'
import { createReadStream, readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

// ── Lê .env.local ────────────────────────────────────────────────────────────
function loadEnv() {
  const envPath = resolve(root, '.env.local')
  if (!existsSync(envPath)) { console.error('❌ .env.local não encontrado'); process.exit(1) }
  const env = {}
  for (const line of readFileSync(envPath, 'utf-8').split('\n')) {
    const idx = line.indexOf('=')
    if (idx > 0) env[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
  }
  return env
}

const env = loadEnv()
const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset   = env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token     = env.SANITY_WRITE_TOKEN

if (!token) {
  console.error('❌ SANITY_WRITE_TOKEN não encontrado no .env.local')
  console.error('   Crie um token com papel Editor em sanity.io/manage → API → Tokens')
  process.exit(1)
}

const client = createClient({ projectId, dataset, token, apiVersion: '2024-01-01', useCdn: false })

// ── Upload de imagem ──────────────────────────────────────────────────────────
async function uploadImage(publicPath) {
  const fullPath = resolve(root, 'public', publicPath.replace(/^\//, ''))
  if (!existsSync(fullPath)) { console.warn(`  ⚠️  Imagem não encontrada: ${fullPath}`); return null }
  const stream = createReadStream(fullPath)
  const asset = await client.assets.upload('image', stream, { filename: fullPath.split(/[\\/]/).pop() })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

function img(ref) { return ref ? { _type: 'image', asset: { _type: 'reference', _ref: ref } } : null }

// ── Dados ─────────────────────────────────────────────────────────────────────

const logos = [
  { name: 'E-Horizon Studio', category: 'Gaming · Tech · Studio',           year: '2026', glowColor: 'glow-blue',   order: 1, imgPath: '/assets/logos/e_horizon.png',  description: 'O símbolo do horizonte de eventos — o ponto de não retorno de um buraco negro. Círculo em colapso com linhas de aceleração transmitem inovação e ambição no universo digital.' },
  { name: 'Jefferson Peres',  category: 'Marca Pessoal',                    year: '2025', glowColor: 'glow-coral',  order: 2, imgPath: '/assets/logos/jefferson.png',   description: 'Marca pessoal com script cursivo elegante sobreposto à tipografia display. A combinação transmite força e sofisticação para presença digital profissional.' },
  { name: 'Neetech',          category: 'Tecnologia · Suporte Técnico',     year: '2026', glowColor: 'glow-cyan',   order: 3, imgPath: '/assets/logos/neetech.png',     description: 'Logo para empresa de tecnologia e suporte técnico domiciliar. Minimalismo e clareza comunicam confiabilidade, modernidade e acessibilidade ao cliente.' },
  { name: 'Plume Care',       category: 'Cuidados com a pele · Skin care',  year: '2024', glowColor: 'glow-teal',   order: 4, imgPath: '/assets/logos/plume_care.png',  description: 'A pena como símbolo central evoca leveza, delicadeza e cuidado. Tipografia refinada em duas escalas reforça a dualidade entre suavidade e profissionalismo.' },
  { name: 'BR Bike',          category: 'Mobilidade Elétrica',              year: '2025', glowColor: 'glow-orange', order: 5, imgPath: '/assets/logos/br_bike.png',    description: 'O raio elétrico integrado ao símbolo da bicicleta comunica energia, velocidade e mobilidade sustentável.' },
  { name: 'Solstício',        category: 'energia solar · sustentabilidade', year: '2024', glowColor: 'glow-amber',  order: 6, imgPath: '/assets/logos/solsticio.png',   description: 'O leque de raios solares em semicírculo representa abundância, calor e expansão. Símbolo geométrico forte com leitura imediata do conceito de solstício — ponto de máxima luz.' },
]

const identidades = [
  {
    title: 'BR Bike',
    tag: '✦ Identidade Visual · 2025',
    brief: 'Sistema de marca completo para empresa de bicicletas elétricas. Do logo às aplicações físicas — cartão de visita, fachada, uniformes e adesivos.',
    attributes: ['Velocidade', 'Energia', 'Sustentabilidade', 'Tecnologia'],
    coverImgPath: '/assets/br_bike/logo.png',
    conceptLabel: 'Conceito',
    conceptText: 'Velocidade e inovação como pilares visuais. A identidade transmite energia e tecnologia com minimalismo — garantindo versatilidade em todas as aplicações, do digital ao físico.',
    processText: 'Desenvolvido a partir de briefing focado em mobilidade elétrica urbana. O símbolo une bicicleta e raio elétrico em uma leitura imediata do produto, com tipografia geométrica de alto impacto.',
    colors: ['#111111', '#FAC709', '#009440'],
    order: 1,
    gallery: [
      { imgPath: '/assets/br_bike/lugar.png',        caption: 'Mockup de fachada — presença impactante no ponto de venda com a identidade em escala real', layout: 'full' },
      { imgPath: '/assets/br_bike/cartao_frente.png',caption: 'Cartão de visita — frente com logo e paleta principal', layout: 'normal' },
      { imgPath: '/assets/br_bike/cartao_tras.png',  caption: 'Cartão de visita — verso com dados de contato estruturados', layout: 'normal' },
      { imgPath: '/assets/br_bike/camisa.png',       caption: 'Uniforme operacional — aplicação da marca em camiseta', layout: 'normal' },
      { imgPath: '/assets/br_bike/adesivo.png',      caption: 'Adesivo circular — versão compacta da marca para aplicação em produtos e veículos', layout: 'full' },
    ],
  },
  {
    title: 'E-Horizon Studio',
    tag: '✦ Identidade Visual · 2026',
    brief: 'Identidade para estúdio de gaming e esports. E-Horizon significa "Event Horizon" — o horizonte de eventos de um buraco negro, o ponto de não retorno. A marca foi construída para representar esse colapso gravitacional: inevitável, intenso e magnético.',
    attributes: ['Gaming', 'Esports', 'Tech', 'Digital'],
    coverImgPath: '/assets/e-horizon/logo.png',
    conceptLabel: 'Conceito — Event Horizon',
    conceptText: 'O horizonte de eventos é o ponto de não retorno de um buraco negro — tudo que cruza esse limiar é inevitavelmente atraído. A marca captura essa força: o círculo em colapso com linhas de velocidade representa o campo gravitacional da marca, que atrai e retém sua audiência.',
    processText: 'O projeto partiu da física do buraco negro como metáfora de dominância no espaço competitivo. A tipografia display geométrica bold reforça o caráter ousado. A paleta azul-roxo-ciano remete ao espaço profundo e a telas de alta tecnologia.',
    colors: ['#3D00EF', '#2A00B1', '#00E8FF', '#FFFFFF'],
    order: 2,
    gallery: [
      { imgPath: '/assets/e-horizon/games.png',  caption: 'Aplicação gaming — banner para plataforma de esports, identidade em contexto competitivo', layout: 'full' },
      { imgPath: '/assets/e-horizon/mockup.png', caption: 'Mockup de aplicação — visão geral completa da identidade em uso', layout: 'normal' },
      { imgPath: '/assets/e-horizon/banner.jpg', caption: 'Banner YouTube eSports — identidade aplicada em formato vertical para canal de esports', layout: 'normal' },
    ],
  },
]

const socialPosts = [
  // Neetech
  { title: 'Neetech — Story para Instagram',  tagGroup: 'Tecnologia', client: 'Neetech', portrait: true,  order: 1, imgPath: '/assets/neetech/post3.jpg',
    description: 'Post promocional destacando o diferencial do serviço: tecnologia sem complicações, sem sair de casa. Copy e visual trabalhados em conjunto.',
    process: 'Formato story (9:16) com fundo azul institucional. Ícones simples reforçam a mensagem visual.' },
  { title: 'Neetech — Destaque de Serviço',   tagGroup: 'Tecnologia', client: 'Neetech', portrait: false, order: 2, imgPath: '/assets/neetech/post1.jpg',
    description: 'Post de apresentação dos serviços de suporte técnico. Layout limpo com hierarquia visual clara para comunicar confiabilidade e modernidade ao cliente.',
    process: 'Composição centrada com tipografia bold para chamar atenção no feed. O contraste entre fundo escuro e elementos ciano da marca Neetech garante destaque.' },
  { title: 'Neetech — Post Institucional',     tagGroup: 'Tecnologia', client: 'Neetech', portrait: false, order: 3, imgPath: '/assets/neetech/post2.jpg',
    description: 'Peça de engajamento com identidade visual consistente. Tipografia em escala grande cria impacto imediato no feed.',
    process: 'Uso de grid centralizado e paleta monocromática com acento ciano. Hierarquia tipográfica em 3 níveis guia a leitura naturalmente.' },
  // RMT Esportivo
  { title: 'RMT Esportivo — Story 1', tagGroup: 'Esporte', client: 'RMT Esportivo', portrait: true, order: 1, imgPath: '/assets/rmt_esportivo/post1.jpg',
    description: 'Post dinâmico para marca esportiva. Composição diagonal e contraste alto transmitem movimento, energia e espírito competitivo.',
    process: 'Destaque do atleta através de profundidade e contraste. A tipografia mistura assinatura e fontes robustas. Faixas verticais organizam as imagens de ação do jogador.' },
  { title: 'RMT Esportivo — Story 2', tagGroup: 'Esporte', client: 'RMT Esportivo', portrait: true, order: 2, imgPath: '/assets/rmt_esportivo/post2.jpg',
    description: 'Layout impactante para engajamento.',
    process: 'Contraste e camadas para destacar o atleta. A tipografia mistura a assinatura elegante com uma fonte robusta e inclinada.' },
  { title: 'RMT Esportivo — Story 3', tagGroup: 'Esporte', client: 'RMT Esportivo', portrait: true, order: 3, imgPath: '/assets/rmt_esportivo_2/post1.jpg',
    description: 'Post informativo de jogo de futebol, com jogador, times, local e data.',
    process: 'Organização de informações através de camadas e contraste. Fundo escuro isola os dados da partida, garantindo legibilidade e mantendo a identidade visual.' },
  { title: 'RMT Esportivo — Story 4', tagGroup: 'Esporte', client: 'RMT Esportivo', portrait: true, order: 4, imgPath: '/assets/rmt_esportivo_2/post2.jpg',
    description: 'Post informativo de jogo de futebol, com jogador, times, local e data.',
    process: 'Foto do atleta em ação com profundidade de campo. O jogador principal é posicionado à esquerda, enquanto as informações estão à direita, criando um fluxo de leitura claro.' },
  // RMT Empresarial
  { title: 'RMT Empresarial — Post 1', tagGroup: 'Corporativo', client: 'RMT Empresarial', portrait: false, order: 1, imgPath: '/assets/rmt_empresarial/post1.png',
    description: 'Post institucional com visual sóbrio e profissional.',
    process: 'O post prioriza a conexão emocional e a conscientização. A hierarquia tipográfica destaca a pergunta principal para garantir uma leitura rápida.' },
  { title: 'RMT Empresarial — Post 2', tagGroup: 'Corporativo', client: 'RMT Empresarial', portrait: false, order: 2, imgPath: '/assets/rmt_empresarial/post2.png',
    description: 'Post sobre a importância de manter uma rotina organizada no cuidado com os animais de estimação.',
    process: 'Foco total na identidade visual. A foto da tutora abraçando o gato cria uma sensação de conforto e afeto. A palavra "ROTINA" ganha destaque máximo.' },
  { title: 'RMT Empresarial — Post 3', tagGroup: 'Corporativo', client: 'RMT Empresarial', portrait: false, order: 3, imgPath: '/assets/rmt_empresarial/post3.png',
    description: 'Post produto para linha de e-bikes. Composição com informativo de benefícios e gatilho de vendas em destaque sobre fundo escuro.',
    process: 'Layout dividido por uma linha diagonal criando dinamismo. A lista numerada reforça a sugestão de leitura sobre os diferenciais do produto.' },
  { title: 'RMT Empresarial — Post 4', tagGroup: 'Corporativo', client: 'RMT Empresarial', portrait: false, order: 4, imgPath: '/assets/rmt_empresarial_2/post1.png',
    description: 'Post com abordagem criativa mantendo reconhecimento e o posicionamento em tecnologia da marca.',
    process: 'A imagem do pôr do sol evoca liberdade e modernidade, enquanto o fundo composto pela cidade reforça a ideia de uso urbano.' },
  { title: 'RMT Empresarial — Post 5', tagGroup: 'Corporativo', client: 'RMT Empresarial', portrait: false, order: 5, imgPath: '/assets/rmt_empresarial_2/post2.png',
    description: 'Layout diferenciado para produto específico. Espaço negativo generoso dá respiro à composição e destaque total ao produto.',
    process: 'Fonte leve no topo para a frase de efeito. O texto centralizado é sustentado por uma linha fina, organizando a leitura de forma elegante.' },
]

// ── Execução ──────────────────────────────────────────────────────────────────
async function run() {
  console.log(`\n🌱 Iniciando seed para projeto ${projectId} / ${dataset}\n`)

  // Logos
  console.log('📌 Logofólio...')
  for (const logo of logos) {
    process.stdout.write(`   ${logo.name}... `)
    const image = await uploadImage(logo.imgPath)
    await client.create({ _type: 'logo', name: logo.name, category: logo.category, year: logo.year, glowColor: logo.glowColor, order: logo.order, description: logo.description, ...(image ? { image } : {}) })
    console.log('✅')
  }

  // Identidades Visuais
  console.log('\n🎨 Identidade Visual...')
  for (const iv of identidades) {
    process.stdout.write(`   ${iv.title}... `)
    const coverImage = await uploadImage(iv.coverImgPath)
    const gallery = []
    for (const g of iv.gallery) {
      const gImage = await uploadImage(g.imgPath)
      if (gImage) gallery.push({ _type: 'object', _key: Math.random().toString(36).slice(2), image: gImage, caption: g.caption, layout: g.layout })
    }
    await client.create({
      _type: 'identidadeVisual',
      title: iv.title, tag: iv.tag, brief: iv.brief,
      attributes: iv.attributes,
      ...(coverImage ? { coverImage } : {}),
      gallery,
      conceptLabel: iv.conceptLabel, conceptText: iv.conceptText, processText: iv.processText,
      colors: iv.colors.map(hex => ({ _type: 'object', _key: Math.random().toString(36).slice(2), hex })),
      order: iv.order,
    })
    console.log('✅')
  }

  // Social Media
  console.log('\n📱 Social Media...')
  for (const post of socialPosts) {
    process.stdout.write(`   ${post.title}... `)
    const image = await uploadImage(post.imgPath)
    await client.create({
      _type: 'socialMediaPost',
      title: post.title, tagGroup: post.tagGroup, client: post.client,
      portrait: post.portrait, order: post.order,
      description: post.description, process: post.process,
      ...(image ? { image } : {}),
    })
    console.log('✅')
  }

  console.log('\n🎉 Seed concluído! Acesse o Studio para conferir.\n')
}

run().catch(err => { console.error('\n❌ Erro:', err.message); process.exit(1) })
