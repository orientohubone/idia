import React, { useEffect, useRef, useState } from 'react'
import Galaxy from './Galaxy.jsx'

const asset = (name) => `/assets/${name}`

const courseTopics = [
  'Identidade visual',
  'Estratégia de marca',
  'Direção criativa',
  'Referências visuais',
  'Design com IA',
  'Criação de prompts',
  'Mockups',
  'Refinamento visual',
]

function CourseBand() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="course-band">
      <button
        type="button"
        className="course-band-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Retomar animação da faixa' : 'Pausar animação da faixa'}
      >
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      </button>
      <div className="course-band-window">
        <div className="course-band-track" data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul className="course-band-list" key={String(duplicate)} aria-hidden={duplicate || undefined} role="list">
              {courseTopics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

const modules = [
  { number: '01', title: 'Fundamentos da identidade visual', cover: 'modulo-01.png', paragraphs: [<>Entenda a diferença entre marca, identidade visual e logotipo, e conheça os elementos que constroem uma comunicação visual consistente.</>, <><b>Entrega prática:</b> análise de uma marca e identificação dos elementos que formam sua identidade.</>] },
  { number: '02', title: 'Briefing e estratégia de marca', cover: 'modulo-02.png', paragraphs: [<>Aprenda a interpretar objetivos, público e posicionamento para transformar um briefing em uma direção criativa clara.</>, <><b>Entrega prática:</b> síntese estratégica do briefing do seu projeto.</>] },
  { number: '03', title: 'Curadoria de elementos visuais', paragraphs: [<>Selecione cores, formas, tipografia e imagens que expressem a personalidade da marca e mantenham unidade entre as aplicações.</>, <><b>Entrega prática:</b> seleção comentada de elementos visuais.</>] },
  { number: '04', title: 'Referências visuais', paragraphs: [<>Pesquise referências com intenção, organize repertório e construa um painel visual que ajude a comunicar sua direção criativa.</>, <><b>Entrega prática:</b> painel de referências comentado.</>] },
  { number: '05', title: 'Como distinguir referência de cópia', paragraphs: [<>Use referências como ponto de partida sem reproduzir soluções de outras marcas. Desenvolva critérios para criar uma identidade original.</>, <><b>Entrega prática:</b> análise de referências e definição do que evitar.</>] },
  { number: '06', title: 'Ferramentas de IA', paragraphs: [<>Conheça possibilidades de uso da inteligência artificial no processo criativo e escolha ferramentas adequadas para cada etapa.</>, <><b>Entrega prática:</b> exploração de alternativas visuais com IA.</>] },
  { number: '07', title: 'Criação de prompts', paragraphs: [<>Estruture instruções claras, contextualizadas e específicas para orientar a geração de propostas visuais com inteligência artificial.</>, <><b>Entrega prática:</b> um prompt-base e duas variações com objetivos distintos.</>] },
  { number: '08', title: 'Primeira versão e refinamento', paragraphs: [<>Compare possibilidades, selecione uma direção e refine a proposta com critérios de consistência, legibilidade e aplicação.</>, <><b>Entrega prática:</b> comparação entre a primeira versão e a proposta revisada.</>] },
]

const questions = [
  ['O curso começa pelos fundamentos?', 'Sim. Os primeiros módulos apresentam os fundamentos da identidade visual e ajudam a construir uma direção estratégica antes de avançar para as ferramentas.'],
  ['Em que momento vou usar IA?', 'Os módulos 06, 07 e 08 abordam a escolha de ferramentas, a criação de prompts e o refinamento das alternativas geradas.'],
  ['O que vou desenvolver ao longo do curso?', 'Você vai desenvolver uma proposta de identidade visual, da seleção de referências à primeira versão refinada, com um teste de aplicação.'],
]

function Brand() {
  return <img src={asset('idia-assinatura.png')} width="557" height="224" alt="idia" />
}

function ModuleCard({ module, featured = false }) {
  return <details className={`module${featured ? ' module-featured' : ''}`}><summary>{module.cover && <img className="module-cover" src={asset(module.cover)} alt={`Capa do módulo ${module.number}`} width="1280" height="720" loading="lazy" />}<span className="module-number">{module.number}</span><strong>{module.title}</strong><span className="expand-marker" aria-hidden="true" /></summary><div className="module-body">{module.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></details>
}

export default function App() {
  const checkoutUrl = import.meta.env.VITE_CHECKOUT_URL?.trim()
  const mainRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const targets = mainRef.current.querySelectorAll(
      '.overview-main, .path li, .program-head, .module, .practice-grid > div, .deliverables li, .investment-heading, .investment-card, .faq h2, .faq-list details, .founder-panel'
    )
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        entry.target.classList.add('has-entered')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -6% 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header className="site-header" id="inicio"><div className="wrap nav"><a className="academy" href="#inicio" aria-label="Oriento Academy, início"><b>ORIENTO</b> <span>ACADEMY</span></a><nav className="nav-links" aria-label="Navegação principal"><a href="#formacao">A formação</a><a href="#modulos">Módulos</a><a className="nav-faq" href="#perguntas">Dúvidas</a><a className="nav-cta" href="#investimento">Investimento</a></nav></div></header>
    <main id="conteudo" ref={mainRef}>
      <section className="hero" aria-labelledby="titulo"><img className="hero-photo" src={asset('fernando-estudio.webp')} width="1536" height="864" alt="" fetchPriority="high" />
        <div className="hero-seal">
          <img src={asset('selo_idia_transparente.png')} width="962" height="962" alt="" />
        </div>
        <div className="wrap hero-content"><p className="eyebrow">FORMAÇÃO COMPLETA · ORIENTO ACADEMY</p><h1 id="titulo"><span className="hero-title-line">IDENTIDADE</span>{' '}<span className="hero-title-line">VISUAL <span className="accent">COM IA</span></span></h1><p className="hero-description">Domine a criação de marcas profissionais e identidades visuais de alto impacto utilizando inteligência artificial. Do conceito estratégico ao design final.</p><div className="hero-action"><a className="button" href="#investimento">QUERO COMEÇAR AGORA</a><p className="hero-meta">8 módulos · Do zero ao avançado</p></div><div className="hero-brand"><Brand /><span>Identidade Visual com IA</span></div></div></section>
      <CourseBand />
      <section className="section overview" id="formacao" aria-labelledby="formacao-titulo"><div className="wrap"><div className="overview-main"><h2 id="formacao-titulo">Do conceito à <em>identidade visual.</em></h2><p>Ao longo de oito módulos, você desenvolve uma proposta de identidade visual e usa a inteligência artificial para explorar alternativas e refinar o resultado.</p></div><ul className="path"><li><h3>Entenda os fundamentos</h3><p>Identifique o papel do logotipo e os elementos que dão consistência à marca.</p></li><li><h3>Defina a direção criativa</h3><p>Selecione cores, formas, tipos e imagens com critérios claros a partir do briefing.</p></li><li><h3>Crie e refine com IA</h3><p>Transforme a direção em prompts, compare alternativas e refine a primeira proposta.</p></li></ul></div></section>
      <section className="section program" id="modulos" aria-labelledby="modulos-titulo"><div className="wrap"><div className="program-head"><h2 id="modulos-titulo">O que você vai <em>aprender</em></h2><p>Abra cada módulo para ver seu conteúdo e a entrega prática.</p></div><div className="module-grid featured">{modules.slice(0, 2).map(module => <ModuleCard key={module.number} module={module} featured />)}</div><div className="module-grid remaining">{modules.slice(2).map(module => <ModuleCard key={module.number} module={module} />)}</div></div></section>
      <section className="section practice" id="projeto" aria-labelledby="projeto-titulo"><div className="wrap practice-grid"><div><h2 id="projeto-titulo">Seu projeto <em>na prática.</em></h2><p>Você parte do briefing e chega a uma primeira proposta refinada, com um teste de aplicação da identidade visual.</p></div><ul className="deliverables"><li><strong>Direção visual</strong><span>Seleção de elementos e painel de referências comentado.</span></li><li><strong>Prompts</strong><span>Um prompt-base e duas variações com objetivos distintos.</span></li><li><strong>Proposta refinada</strong><span>Comparação entre a primeira versão e a proposta revisada.</span></li></ul></div></section>
      <section className="section investment" id="investimento" aria-labelledby="investimento-titulo">
        <div className="wrap">
          <div className="investment-heading">
            <p className="eyebrow">Investimento</p>
            <h2 id="investimento-titulo">Crie sua próxima <em>identidade visual.</em></h2>
          </div>
          <div className="investment-card">
            <div className="investment-details">
              <div className="investment-guarantee">
                <img
                  src={asset('selo_7_dias_garantia_transparente.png')}
                  width="964"
                  height="962"
                  alt="Garantia de 7 dias"
                  loading="lazy"
                />
              </div>
              <div className="investment-brand">
                <Brand />
                <h3>Identidade Visual com IA</h3>
              </div>
              <ul className="investment-includes" role="list">
                <li>8 módulos, dos fundamentos ao refinamento</li>
                <li>Curadoria e painel de referências visuais</li>
                <li>Criação de prompts para explorar soluções com IA</li>
                <li>Projeto prático com teste de aplicação</li>
              </ul>
            </div>
            <div className="investment-offer">
              <p className="investment-payment">Valor à vista</p>
              <p className="investment-price"><span className="currency">R$</span> <strong className="amount">147,00</strong></p>
              <p className="investment-installments">Ou parcele em até <strong>12x</strong></p>
              {!checkoutUrl && <p className="investment-status">Inscrições em breve.</p>}
              <a className="button investment-cta" href={checkoutUrl || '#modulos'}>
                {checkoutUrl ? 'Quero começar agora' : 'Ver módulos da formação'} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="founder-and-faq">
        <div className="section-galaxy" aria-hidden="true">
          <Galaxy
            starColors={['#8961ec', '#b88df1', '#efb7ed', '#f8dfff']}
            density={1.65}
            glowIntensity={0.15}
            flareIntensity={0.2}
            twinkleIntensity={0.08}
            starSpeed={0.23}
            speed={0.38}
            opacity={0.5}
            layers={2}
            mouseInteraction={false}
            intro={false}
            clickWarp={false}
            dpr={0.7}
          />
        </div>
        <section className="section faq" id="perguntas" aria-labelledby="faq-titulo"><div className="wrap faq-inner"><h2 id="faq-titulo">Perguntas <em>frequentes</em></h2><div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span className="expand-marker" aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>
        <section className="section founder" id="fundador" aria-labelledby="fundador-titulo">
          <div className="wrap founder-panel">
            <div className="founder-portrait">
              <img
                className="founder-photo"
                src={asset('founder.jpg')}
                width="960"
                height="1280"
                alt="Fernando Ramalho, fundador da Orientohub"
                loading="lazy"
              />
            </div>
            <div className="founder-band" aria-hidden="true">
              <span>Orientohub</span>
              <span>Oriento Academy</span>
              <span>IDIA</span>
            </div>
            <div className="founder-copy">
              <div className="founder-seal">
                <img src={asset('selo_idia_transparente.png')} width="962" height="962" alt="" loading="lazy" />
              </div>
              <p className="eyebrow">Por trás do IDIA</p>
              <h2 id="fundador-titulo">Fernando Ramalho</h2>
              <p className="founder-role">Fundador da Orientohub e da Oriento Academy</p>
              <div className="founder-description">
                <p>Fernando criou o IDIA para ensinar como usar inteligência artificial em projetos de identidade visual.</p>
                <p>Na formação, você parte do briefing, define a direção visual e refina sua proposta com um teste de aplicação.</p>
              </div>
              <a className="button founder-link" href="https://orientohub.com.br">
                Conhecer a Orientohub
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
    <footer className="footer"><div className="wrap"><span className="academy"><b>ORIENTO</b> <span>ACADEMY</span></span><a href="#inicio">Voltar ao início</a></div></footer>
  </>
}
