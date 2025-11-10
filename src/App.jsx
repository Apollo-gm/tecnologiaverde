import React from 'react'
import { motion } from 'framer-motion'

export default function App() {
  const energySavings = (watt, hours, costPerKWh) => {
    const kWh = (watt * hours) / 1000
    const cost = kWh * costPerKWh
    return { kWh: Number(kWh.toFixed(3)), cost: Number(cost.toFixed(2)) }
  }

  const [form, setForm] = React.useState({ watt: 60, hours: 4, cost: 0.8 })
  const [result, setResult] = React.useState(energySavings(form.watt, form.hours, form.cost))

  const handleCalculate = (e) => {
    e.preventDefault()
    setResult(energySavings(Number(form.watt), Number(form.hours), Number(form.cost)))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 text-slate-800 antialiased">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center shadow-lg">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2v20" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 12h14" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-xl">Tecnologia Verde</h1>
            <p className="text-sm text-slate-600">Soluções digitais para um cotidiano mais sustentável</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#sobre" className="hover:underline">Sobre</a>
          <a href="#solucoes" className="hover:underline">Soluções</a>
          <a href="#calc" className="hover:underline">Calculadora</a>
          <a href="#acao" className="hover:underline">Ação</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <section id="hero" className="grid md:grid-cols-2 gap-8 items-center mt-6">
          <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Pequenas escolhas. Grande impacto.</h2>
            <p className="mt-4 text-slate-700">Aprenda ações práticas e digitais para reduzir consumo de energia, descartar corretamente o lixo eletrônico e fomentar o consumo consciente na sua comunidade.</p>
            <div className="mt-6 flex gap-3">
              <a href="#calc" className="px-5 py-3 rounded-lg bg-green-600 text-white font-semibold shadow hover:brightness-105">Calcule sua economia</a>
              <a href="#acao" className="px-5 py-3 rounded-lg border border-green-300 text-green-700 font-semibold">Como agir</a>
            </div>
          </motion.div>

          <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" alt="nature tech" className="w-full h-72 object-cover" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4 bg-white/80 backdrop-blur-sm shadow">
                <h4 className="font-bold">Descarte de Eletrônicos</h4>
                <p className="text-sm text-slate-600">Pontos de coleta, reciclagem e procedimentos seguros.</p>
              </div>
              <div className="rounded-xl p-4 bg-white/80 backdrop-blur-sm shadow">
                <h4 className="font-bold">Consumo Consciente</h4>
                <p className="text-sm text-slate-600">Dicas para reduzir desperdício e prolongar vida útil.</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="solucoes" className="mt-16">
          <h3 className="text-2xl font-bold">Soluções Digitais</h3>
          <p className="mt-2 text-slate-700">Ideias simples que podem virar projetos de extensão.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <motion.article initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold text-lg">Site informativo</h4>
              <p className="mt-2 text-sm text-slate-600">Portal com locais de descarte, guias passo a passo e eventos da comunidade.</p>
            </motion.article>

            <motion.article initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold text-lg">Calculadora de energia</h4>
              <p className="mt-2 text-sm text-slate-600">Estimativa de consumo e custo para aparelhos domésticos.</p>
            </motion.article>

            <motion.article initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold text-lg">Cartilha digital</h4>
              <p className="mt-2 text-sm text-slate-600">PDFs e posts prontos para redes com linguagem acessível.</p>
            </motion.article>
          </div>
        </section>

        <section id="calc" className="mt-12 grid md:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl p-6 bg-white shadow">
            <h3 className="text-xl font-bold">Calculadora: Consumo de Energia</h3>
            <p className="mt-2 text-sm text-slate-600">Estimativa rápida para entender quanto um aparelho gasta por dia.</p>

            <form onSubmit={handleCalculate} className="mt-4 grid gap-3">
              <label className="text-sm">Potência do aparelho (W)</label>
              <input value={form.watt} onChange={(e) => setForm({ ...form, watt: e.target.value })} type="number" className="p-3 rounded-lg border" />

              <label className="text-sm">Horas de uso por dia</label>
              <input value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} type="number" className="p-3 rounded-lg border" />

              <label className="text-sm">Custo por kWh (R$)</label>
              <input value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} type="number" step="0.01" className="p-3 rounded-lg border" />

              <div className="flex gap-3 mt-3">
                <button className="px-5 py-3 rounded-lg bg-green-600 text-white font-semibold">Calcular</button>
                <button type="button" onClick={() => { setForm({ watt: 60, hours: 4, cost: 0.8 }); setResult(energySavings(60, 4, 0.8)); }} className="px-5 py-3 rounded-lg border">Reset</button>
              </div>
            </form>

            <div className="mt-4 p-4 rounded-lg bg-green-50 border">
              <p className="text-sm">Consumo estimado por dia: <strong>{result.kWh} kWh</strong></p>
              <p className="text-sm">Custo estimado por dia: <strong>R$ {result.cost}</strong></p>
              <p className="mt-2 text-xs text-slate-600">Para reduzir, experimente diminuir o tempo de uso, trocar por modelos mais eficientes ou usar temporizadores.</p>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-white shadow">
            <h3 className="text-xl font-bold">Recursos rápidos</h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              <li><a href="https://g1.globo.com/natureza/" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">G1 - Natureza e Meio Ambiente</a></li>
              <li><a href="https://www.bbc.com/portuguese/topics/cq23pdgvgm1t" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">BBC Brasil - Sustentabilidade</a></li>
              <li><a href="https://www.greenpeace.org/brasil/" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">Greenpeace Brasil</a></li>
              <li><a href="https://www.wwf.org.br/" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">WWF Brasil</a></li>
              <li><a href="https://nacoesunidas.org/tema/sustentabilidade/" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">ONU - Sustentabilidade</a></li>
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a 
                href="/Cartilha Sustentabilidade.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="rounded-lg p-3 bg-green-600 text-white text-center font-semibold"
              >
                Baixar Cartilha (PDF)
              </a>
              <a href="#" className="rounded-lg p-3 border text-center">Ver Modelo de Post</a>
            </div>
          </div>
        </section>

        <section id="acao" className="mt-16">
          <h3 className="text-2xl font-bold">Como levar à comunidade</h3>
          <p className="mt-2 text-slate-700">Sugestões práticas para apresentação em escolas, associações e feiras.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold">Oficinas curtas</h4>
              <p className="text-sm text-slate-600 mt-2">Atividades de 30 a 60 minutos com demonstrações e materiais impressos.</p>
            </div>

            <div className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold">Feira local</h4>
              <p className="text-sm text-slate-600 mt-2">Estande com pontos de coleta e cartões com QR codes para o site.</p>
            </div>

            <div className="rounded-2xl p-6 bg-white shadow">
              <h4 className="font-semibold">Parcerias</h4>
              <p className="text-sm text-slate-600 mt-2">Contate ONGs, prefeituras e lojas locais para aumentar o alcance.</p>
            </div>
          </div>
        </section>

        <footer className="mt-16 p-6 rounded-2xl bg-white shadow flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold">Tecnologia Verde</h4>
            <p className="text-sm text-slate-600">Projeto de extensão. Compartilhe com sua comunidade.</p>
          </div>
          <div className="flex gap-4 items-center">
            <a href="https://github.com/apollo-gm/tecnologia-verde" target="_blank" rel="noreferrer" className="text-sm font-semibold">GitHub</a>
            <a href="https://www.linkedin.com/in/apollo-gm" target="_blank" rel="noreferrer" className="text-sm font-semibold">LinkedIn</a>
          </div>
        </footer>
      </main>
    </div>
  )
}
