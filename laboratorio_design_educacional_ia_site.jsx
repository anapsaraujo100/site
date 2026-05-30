import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Accessibility,
  BarChart3,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  ExternalLink,
  Lightbulb,
  Presentation,
  QrCode,
  Rocket,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const colors = {
  petrol: '#0D3B4C',
  orange: '#FF7A00',
  light: '#F5F7F8',
};

const problemSituations = [
  {
    title: 'Situação 1 – Novo Ensino Médio',
    summary: 'Escola investiu em tecnologia, mas continua enfrentando baixo engajamento.',
    question: 'A IA é realmente a solução?',
    icon: Brain,
  },
  {
    title: 'Situação 2 – Indústria de Calçados',
    summary: 'Treinamentos acontecem, mas erros operacionais continuam.',
    question: 'O problema está no conteúdo ou na transferência da aprendizagem?',
    icon: ClipboardCheck,
  },
  {
    title: 'Situação 3 – Curso Técnico em Enfermagem',
    summary: 'Os estudantes dominam a teoria, mas apresentam dificuldades práticas.',
    question: 'Como transformar conhecimento em prática?',
    icon: Users,
  },
  {
    title: 'Situação 4 – Assistente Administrativo',
    summary: 'Aprendizes apresentam dificuldades de organização e gestão do tempo.',
    question: 'Como desenvolver autonomia e protagonismo?',
    icon: Target,
  },
];

const analysisQuestions = [
  'Qual é o sintoma?',
  'Qual parece ser a causa raiz?',
  'Como aprendemos de verdade nesse contexto?',
  'Como a IA pode apoiar?',
  'Quais recursos de acessibilidade são necessários?',
  'Como medir se a solução funcionou?',
  'Qual seria o primeiro passo utilizando o ADDIE?',
];

const checklistItems = [
  'Objetivos de Aprendizagem',
  'Estratégias Educacionais',
  'Ferramentas de IA',
  'Recursos de Acessibilidade',
  'Indicadores de Sucesso',
  'Plano de Implementação',
];

const pitchStructure = ['Problema', 'Diagnóstico', 'Solução', 'Uso da IA', 'Resultados esperados'];

const materialItems = [
  'E-book de Gamificação',
  'Slides da Formação',
  'Agente Catalise',
  'Certificado',
  'Avaliação',
];

const promptText = `AGENTE CATALISE DE DESIGN EDUCACIONAL\n\nVocê é um Designer Educacional Sênior, especialista em Aprendizagem de Adultos, Educação Profissional, Educação Básica, Design Instrucional, Inteligência Artificial aplicada à Educação, Acessibilidade, Learning Analytics e Avaliação da Aprendizagem.\n\nAntes de propor qualquer solução, analise a situação-problema usando o Framework ADDIE. Identifique sintomas, causas raiz, lacunas de conhecimento, lacunas de desempenho, barreiras pedagógicas, tecnológicas, organizacionais, motivacionais e necessidades de acessibilidade.\n\nDepois, proponha uma solução educacional estruturada, incluindo objetivos de aprendizagem, estratégias educacionais, uso estratégico de IA, recursos de acessibilidade, indicadores de sucesso e primeiro passo de implementação.`;

function runSelfTests() {
  const results = [];

  results.push({
    name: 'Deve haver quatro situações-problema',
    pass: problemSituations.length === 4,
  });

  results.push({
    name: 'Deve haver sete perguntas no framework de análise',
    pass: analysisQuestions.length === 7,
  });

  results.push({
    name: 'O prompt deve conter o termo ADDIE',
    pass: promptText.includes('ADDIE'),
  });

  results.push({
    name: 'O checklist deve conter seis itens',
    pass: checklistItems.length === 6,
  });

  return results;
}

async function copyTextWithFallback(text) {
  if (!text || typeof text !== 'string') {
    return { ok: false, method: 'none', message: 'Nenhum texto disponível para copiar.' };
  }

  try {
    if (
      typeof window !== 'undefined' &&
      window.isSecureContext &&
      navigator?.clipboard?.writeText
    ) {
      await navigator.clipboard.writeText(text);
      return { ok: true, method: 'clipboard', message: 'Prompt copiado com sucesso.' };
    }
  } catch (error) {
    // O Clipboard API pode ser bloqueado por Permissions Policy em iframes/sandboxes.
    // Nesse caso, seguimos para o fallback manual sem quebrar a aplicação.
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const successful = document.execCommand?.('copy');
      document.body.removeChild(textarea);

      if (successful) {
        return { ok: true, method: 'execCommand', message: 'Prompt copiado com sucesso.' };
      }
    }
  } catch (error) {
    // Se o fallback antigo também for bloqueado, exibimos o prompt para cópia manual.
  }

  return {
    ok: false,
    method: 'manual',
    message: 'Não foi possível copiar automaticamente. Selecione o texto abaixo e copie manualmente.',
  };
}

export default function LaboratorioDesignEducacionalIA() {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState({});
  const [copyStatus, setCopyStatus] = useState({ state: 'idle', message: '' });
  const [showManualPrompt, setShowManualPrompt] = useState(false);

  const selfTests = useMemo(() => runSelfTests(), []);
  const passedTests = selfTests.every((test) => test.pass);
  const completedItems = Object.values(checked).filter(Boolean).length;

  const handleCopyPrompt = async () => {
    const result = await copyTextWithFallback(promptText);

    if (result.ok) {
      setCopyStatus({ state: 'success', message: result.message });
      setShowManualPrompt(false);
      setTimeout(() => setCopyStatus({ state: 'idle', message: '' }), 2400);
      return;
    }

    setCopyStatus({ state: 'manual', message: result.message });
    setShowManualPrompt(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl" style={{ backgroundColor: colors.petrol }}>
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: colors.petrol }}>Catalise Vision Company</p>
              <p className="text-xs text-slate-500">Tecnologia com propósito. Educação com impacto.</p>
            </div>
          </div>
          <a href="#atividade" className="rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90" style={{ backgroundColor: colors.orange }}>
            Iniciar Atividade
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D3B4C] via-[#123F50] to-[#0D3B4C]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="mb-6 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20">
              Formação presencial • Inteligência Artificial aplicada ao Design Educacional
            </span>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              LABORATÓRIO DE DESIGN EDUCACIONAL COM IA
            </h1>
            <p className="mt-6 text-xl text-white/85">Tecnologia com propósito. Educação com impacto.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#atividade" className="rounded-full px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]" style={{ backgroundColor: colors.orange }}>
                Iniciar Atividade
              </a>
              <a href="#framework" className="rounded-full bg-white px-6 py-3 font-semibold transition hover:scale-[1.02]" style={{ color: colors.petrol }}>
                Ver Framework
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="rounded-[2rem] bg-white/10 p-4 shadow-2xl ring-1 ring-white/20">
            <div className="rounded-[1.5rem] bg-white p-6">
              <div className="grid grid-cols-2 gap-4">
                <Card className="rounded-3xl border-0 bg-slate-50 shadow-sm"><CardContent className="p-5"><Users style={{ color: colors.orange }} /><p className="mt-4 font-semibold">Educadores colaborando</p></CardContent></Card>
                <Card className="rounded-3xl border-0 bg-slate-50 shadow-sm"><CardContent className="p-5"><Brain style={{ color: colors.petrol }} /><p className="mt-4 font-semibold">IA como apoio</p></CardContent></Card>
                <Card className="rounded-3xl border-0 bg-slate-50 shadow-sm"><CardContent className="p-5"><Lightbulb style={{ color: colors.orange }} /><p className="mt-4 font-semibold">Soluções aplicáveis</p></CardContent></Card>
                <Card className="rounded-3xl border-0 bg-slate-50 shadow-sm"><CardContent className="p-5"><BarChart3 style={{ color: colors.petrol }} /><p className="mt-4 font-semibold">Medição de impacto</p></CardContent></Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <main>
        <section className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Boas-vindas ao laboratório</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Hoje você atuará como Designer Educacional. Sua missão não é escolher ferramentas. Sua missão é compreender problemas, desenhar experiências de aprendizagem e propor soluções educacionais com intencionalidade.
          </p>
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border-l-8 bg-slate-50 p-6 text-left text-xl font-semibold" style={{ borderColor: colors.orange, color: colors.petrol }}>
            “A IA gera respostas. O Designer Educacional cria direção.”
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Objetivo da atividade</h2>
              <p className="mt-3 text-slate-600">Transformar diagnóstico em decisão educacional.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-5">
              {[
                ['Diagnosticar problemas', Target],
                ['Identificar causas raiz', Lightbulb],
                ['Aplicar ADDIE', ClipboardCheck],
                ['Utilizar IA estrategicamente', Brain],
                ['Propor soluções educacionais', Rocket],
              ].map(([text, Icon], index) => (
                <Card key={text} className="rounded-3xl border-0 bg-white shadow-sm">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                      <Icon className="h-6 w-6" style={{ color: index % 2 ? colors.orange : colors.petrol }} />
                    </div>
                    <p className="font-semibold">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="atividade" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Escolha sua situação-problema</h2>
              <p className="mt-3 text-slate-600">Clique em um card para orientar a análise da equipe.</p>
            </div>
            {selected !== null && <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold" style={{ color: colors.orange }}>Situação selecionada: {selected + 1}</span>}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {problemSituations.map((item, index) => {
              const Icon = item.icon;
              const active = selected === index;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={active}
                  className={`rounded-3xl border p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-200 ${active ? 'bg-[#0D3B4C] text-white' : 'bg-white'}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${active ? 'bg-white/10' : 'bg-slate-100'}`}>
                      <Icon className="h-6 w-6" style={{ color: active ? colors.orange : colors.petrol }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className={`mt-3 leading-7 ${active ? 'text-white/80' : 'text-slate-600'}`}>{item.summary}</p>
                      <p className="mt-4 font-semibold" style={{ color: active ? colors.orange : colors.petrol }}>{item.question}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section id="framework" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-center text-3xl font-bold" style={{ color: colors.petrol }}>Framework de análise</h2>
            <p className="mt-3 text-center text-slate-600">Antes de escolher tecnologia, investigue o problema. Parece óbvio, mas é aí que muita solução tropeça de salto alto.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {analysisQuestions.map((question, index) => (
                <Card key={question} className="rounded-3xl border-0 bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: index % 2 ? colors.orange : colors.petrol }}>
                      {index + 1}
                    </div>
                    <p className="text-lg font-semibold">{question}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-[2rem] p-8 text-white shadow-xl" style={{ backgroundColor: colors.petrol }}>
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div>
                <h2 className="text-3xl font-bold">🤖 Utilize o Agente Catalise</h2>
                <p className="mt-4 text-white/80">Utilize o agente para aprofundar sua análise e construir soluções educacionais com base em evidências, acessibilidade, ADDIE e impacto mensurável.</p>
                {copyStatus.message && (
                  <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-medium ${copyStatus.state === 'success' ? 'bg-white/15 text-white' : 'bg-orange-500/20 text-orange-50'}`} role="status">
                    {copyStatus.message}
                  </p>
                )}
              </div>
              <Button onClick={handleCopyPrompt} className="rounded-full py-6 text-base font-semibold text-white hover:opacity-90" style={{ backgroundColor: colors.orange }}>
                {copyStatus.state === 'success' ? <CheckCircle2 className="mr-2 h-5 w-5" /> : <Copy className="mr-2 h-5 w-5" />}
                {copyStatus.state === 'success' ? 'Prompt copiado' : 'Copiar Prompt'}
              </Button>
            </div>

            {showManualPrompt && (
              <div className="mt-6 rounded-3xl bg-white p-4 text-slate-900">
                <label htmlFor="manual-prompt" className="mb-2 block text-sm font-semibold" style={{ color: colors.petrol }}>
                  Prompt para copiar manualmente
                </label>
                <textarea
                  id="manual-prompt"
                  className="h-48 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none focus:ring-4 focus:ring-orange-100"
                  value={promptText}
                  readOnly
                  onFocus={(event) => event.currentTarget.select()}
                />
                <p className="mt-2 text-xs text-slate-500">Dica: clique dentro da caixa, pressione Ctrl+A e depois Ctrl+C.</p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Construção da solução</h2>
                <p className="mt-3 text-slate-600">Marque os elementos concluídos pela equipe.</p>
              </div>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                {completedItems}/{checklistItems.length} itens concluídos
              </span>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {checklistItems.map((item) => (
                <label key={item} className="flex cursor-pointer items-center gap-4 rounded-3xl bg-white p-5 shadow-sm transition hover:shadow-md">
                  <input type="checkbox" className="h-5 w-5 accent-[#FF7A00]" checked={!!checked[item]} onChange={() => setChecked({ ...checked, [item]: !checked[item] })} />
                  <span className="font-semibold">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-[2rem] border-0 bg-white shadow-lg ring-1 ring-slate-100">
              <CardContent className="p-8">
                <Presentation className="mb-4 h-8 w-8" style={{ color: colors.orange }} />
                <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Pitch da equipe</h2>
                <div className="mt-6 space-y-3 text-slate-700">
                  <p><Clock className="mr-2 inline h-5 w-5" />Tempo de preparação: <strong>10 minutos</strong></p>
                  <p><Clock className="mr-2 inline h-5 w-5" />Tempo de apresentação: <strong>3 minutos</strong></p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-0 bg-slate-50 shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold" style={{ color: colors.petrol }}>Estrutura sugerida</h3>
                <ol className="mt-5 space-y-3 text-slate-700">
                  {pitchStructure.map((item, i) => (
                    <li key={item} className="flex gap-3"><span className="font-bold" style={{ color: colors.orange }}>{i + 1}.</span>{item}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="bg-[#0D3B4C] py-20 text-white">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <h2 className="text-3xl font-bold">Reflexão final</h2>
            <p className="mx-auto mt-6 max-w-3xl text-2xl font-semibold leading-10 text-white/90">
              “O problema era realmente a falta de tecnologia ou o desenho da experiência de aprendizagem?”
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Materiais complementares</h2>
          <p className="mt-3 text-slate-600">Espaço reservado para QR Codes e links da formação.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-5">
            {materialItems.map((item) => (
              <Card key={item} className="rounded-3xl border-0 bg-slate-50 shadow-sm">
                <CardContent className="p-6 text-center">
                  <QrCode className="mx-auto h-12 w-12 text-slate-400" />
                  <p className="mt-4 font-semibold">{item}</p>
                  <p className="mt-2 text-xs text-slate-500">Inserir QR Code</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <Accessibility className="mx-auto mb-5 h-10 w-10" style={{ color: colors.orange }} />
            <h2 className="text-3xl font-bold" style={{ color: colors.petrol }}>Avaliação da formação</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Sua opinião é fundamental para aprimorarmos futuras experiências de aprendizagem.</p>
            <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]" style={{ backgroundColor: colors.orange }}>
              Responder Avaliação <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-12">
          <details className="rounded-3xl bg-slate-50 p-6 text-sm text-slate-600">
            <summary className="cursor-pointer font-semibold" style={{ color: colors.petrol }}>
              Verificação técnica do protótipo
            </summary>
            <div className="mt-4 space-y-2">
              {selfTests.map((test) => (
                <p key={test.name} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${test.pass ? 'bg-green-500' : 'bg-red-500'}`} />
                  {test.name}: <strong>{test.pass ? 'ok' : 'verificar'}</strong>
                </p>
              ))}
              <p className="mt-3 font-semibold">Status geral: {passedTests ? 'protótipo consistente' : 'há itens para revisar'}</p>
            </div>
          </details>
        </section>
      </main>

      <footer className="border-t bg-white px-6 py-8 text-center">
        <p className="font-bold" style={{ color: colors.petrol }}>Catalise Vision Company</p>
        <p className="mt-2 text-sm text-slate-500">Tecnologia com propósito. Educação com impacto.</p>
      </footer>
    </div>
  );
}
