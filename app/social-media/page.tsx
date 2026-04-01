import Link from 'next/link'
import RevealObserver from '@/components/RevealObserver'
import SubpageFooter from '@/components/SubpageFooter'
import SocialMediaGrid, { Post } from '@/components/SocialMediaGrid'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

const hardcodedPosts: Post[] = [
  { src: '/assets/neetech/post3.jpg', tag: 'Tecnologia', title: 'Neetech — Story para Instagram', portrait: true,
    desc: 'Post promocional destacando o diferencial do serviço: tecnologia sem complicações, sem sair de casa.',
    process: 'Formato story (9:16) com fundo azul institucional. Ícones simples reforçam a mensagem visual.' },
  { src: '/assets/neetech/post1.jpg', tag: 'Tecnologia', title: 'Neetech — Destaque de Serviço',
    desc: 'Post de apresentação dos serviços de suporte técnico.',
    process: 'Composição centrada com tipografia bold para chamar atenção no feed.' },
  { src: '/assets/neetech/post2.jpg', tag: 'Tecnologia', title: 'Neetech — Post Institucional',
    desc: 'Peça de engajamento com identidade visual consistente.',
    process: 'Uso de grid centralizado e paleta monocromática com acento ciano.' },
  { src: '/assets/rmt_esportivo/post1.jpg', tag: 'Esporte', title: 'RMT Esportivo — Story 1', portrait: true,
    desc: 'Post dinâmico para marca esportiva.',
    process: 'Destaque do atleta através de profundidade e contraste.' },
  { src: '/assets/rmt_esportivo/post2.jpg', tag: 'Esporte', title: 'RMT Esportivo — Story 2', portrait: true,
    desc: 'Layout impactante para engajamento.',
    process: 'Contraste e camadas para destacar o atleta.' },
  { src: '/assets/rmt_esportivo_2/post1.jpg', tag: 'Esporte', title: 'RMT Esportivo — Story 3', portrait: true,
    desc: 'Post informativo de jogo de futebol, com jogador, times, local e data.',
    process: 'Organização de informações através de camadas e contraste.' },
  { src: '/assets/rmt_esportivo_2/post2.jpg', tag: 'Esporte', title: 'RMT Esportivo — Story 4', portrait: true,
    desc: 'Post informativo de jogo de futebol, com jogador, times, local e data.',
    process: 'Foto do atleta em ação com profundidade de campo.' },
  { src: '/assets/rmt_empresarial/post1.png', tag: 'Corporativo', title: 'RMT Empresarial — Post 1',
    desc: 'Post institucional com visual sóbrio e profissional.',
    process: 'A hierarquia tipográfica destaca a pergunta principal para garantir uma leitura rápida.' },
  { src: '/assets/rmt_empresarial/post2.png', tag: 'Corporativo', title: 'RMT Empresarial — Post 2',
    desc: 'Post sobre a importância de manter uma rotina organizada.',
    process: 'A palavra "ROTINA" ganha destaque máximo.' },
  { src: '/assets/rmt_empresarial/post3.png', tag: 'Corporativo', title: 'RMT Empresarial — Post 3',
    desc: 'Post produto para linha de e-bikes.',
    process: 'Layout dividido por uma linha diagonal criando dinamismo.' },
  { src: '/assets/rmt_empresarial_2/post1.png', tag: 'Corporativo', title: 'RMT Empresarial — Post 4',
    desc: 'Post com abordagem criativa mantendo reconhecimento da marca.',
    process: 'A imagem do pôr do sol evoca liberdade e modernidade.' },
  { src: '/assets/rmt_empresarial_2/post2.png', tag: 'Corporativo', title: 'RMT Empresarial — Post 5',
    desc: 'Layout diferenciado para produto específico.',
    process: 'Fonte leve no topo para a frase de efeito.' },
]

const hardcodedSections = [
  { tag: 'Tecnologia',  count: '3 peças · Neetech',         startIdx: 0, posts: hardcodedPosts.slice(0, 3) },
  { tag: 'Esporte',     count: '4 peças · RMT Esportivo',   startIdx: 3, posts: hardcodedPosts.slice(3, 7) },
  { tag: 'Corporativo', count: '5 peças · RMT Empresarial', startIdx: 7, posts: hardcodedPosts.slice(7, 12) },
]

async function getData() {
  try {
    const posts = await client.fetch(
      `*[_type == "socialMediaPost"] | order(tagGroup asc, order asc)`
    )
    return posts || []
  } catch {
    return []
  }
}

export default async function SocialMediaPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sanityPosts: any[] = await getData()

  let allPosts: Post[]
  let sections: { tag: string; count: string; posts: Post[]; startIdx: number }[]

  if (sanityPosts.length > 0) {
    allPosts = sanityPosts.map((p) => ({
      src: p.image ? urlFor(p.image).width(900).url() : '',
      tag: p.tagGroup || 'Outros',
      title: p.title || '',
      desc: p.description || '',
      process: p.process || '',
      portrait: p.portrait || false,
    }))

    const groupMap: Record<string, { posts: Post[]; startIdx: number; clients: string[] }> = {}
    allPosts.forEach((post, i) => {
      const key = post.tag
      if (!groupMap[key]) groupMap[key] = { posts: [], startIdx: i, clients: [] }
      groupMap[key].posts.push(post)
      const clientName = sanityPosts[i]?.client
      if (clientName && !groupMap[key].clients.includes(clientName)) groupMap[key].clients.push(clientName)
    })

    sections = Object.entries(groupMap).map(([tag, { posts, startIdx, clients }]) => ({
      tag,
      count: `${posts.length} ${posts.length === 1 ? 'peça' : 'peças'}${clients.length > 0 ? ' · ' + clients.join(', ') : ''}`,
      posts,
      startIdx,
    }))
  } else {
    allPosts = hardcodedPosts
    sections = hardcodedSections
  }

  return (
    <>
      <RevealObserver threshold={0.08} />
      <div className="page-header">
        <div className="orb orb-1" style={{ background: 'radial-gradient(circle,#f26b50 0%,transparent 70%)' }}></div>
        <div className="orb orb-2" style={{ background: 'radial-gradient(circle,#f5a623 0%,transparent 70%)' }}></div>
        <div className="orb orb-3"></div>
        <p className="page-breadcrumb">
          <Link href="/">Home</Link> &nbsp;/&nbsp; Social Media
        </p>
        <h1 className="page-title">Social <em>Media</em></h1>
        <p className="page-subtitle">
          Conteúdo visual para redes sociais. Clique para ver o post em tamanho original e informações de produção.
        </p>
      </div>
      <div className="page-content">
        <SocialMediaGrid sections={sections} allPosts={allPosts} />
      </div>
      <SubpageFooter />
    </>
  )
}
