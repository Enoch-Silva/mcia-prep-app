import { BANK } from '../data/bank';
import { colorVars, VIEW_COLORS } from '../lib/colors';
import { Art, UiIcon } from '../components/Icons';
import PageHead from '../components/PageHead';

export default function ExamSetup({ onStart }: { onStart: (k: 'pdf' | 'mix') => void }) {
  return (
    <>
      <PageHead
        title="Simulado"
        lead="60 perguntas em 120 minutos. Precisas de 70% (42 certas) para passar. As respostas só aparecem no fim."
        color={VIEW_COLORS.exam}
        art={<Art name="exam" size={84} />}
      />
      <section className="wrap page">
        <div className="picks">
          <div className="card pick" style={colorVars('#2457F5', '#FFFFFF')}>
            <Art name="paper" size={72} />
            <div>
              <h3>Exame de prática oficial</h3>
              <p>As 60 perguntas do PDF, em ordem aleatória e com as opções baralhadas.</p>
            </div>
            <button className="btn" onClick={() => onStart('pdf')}>
              Começar · 120 min <UiIcon name="arrow" size={18} />
            </button>
          </div>
          <div className="card pick" style={colorVars('#FF6FA8', '#161A2B')}>
            <Art name="shuffle" size={72} />
            <div>
              <h3>Exame misto</h3>
              <p>60 perguntas sorteadas do banco completo, com tantas por secção como no exame real ({BANK.sections.map((s) => s.w).join(', ')}).</p>
            </div>
            <button className="btn" onClick={() => onStart('mix')}>
              Começar · 120 min <UiIcon name="arrow" size={18} />
            </button>
          </div>
        </div>
        <p className="fine">
          No PDF original a resposta certa é sempre a primeira opção, por isso aqui as opções são baralhadas em cada tentativa. Perguntas de escolha
          múltipla só contam se acertares em todas as opções.
        </p>
      </section>
    </>
  );
}
