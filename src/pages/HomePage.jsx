import TitleSection from '../components/Elements/Title';

const HomePage = () => {
  const steps = [
    {
      number: '1',
      title: 'Abre o terminal e pede o que precisas',
      description: 'Usa o Claude ou o Codex para criar páginas, tabelas, formulários. Ele já sabe as regras do projeto.',
    },
    {
      number: '2',
      title: 'As páginas ficam em src/pages/',
      description: 'Cada página nova deve ser registada no ficheiro Routes.jsx para aparecer no menu.',
    },
    {
      number: '3',
      title: 'Segue o visual do Dashboard',
      description: 'O template já vem com o mesmo tema escuro, cores e componentes que usamos no dashboard.',
    },
  ];

  return (
    <>
      <TitleSection
        title="Bem-vindo"
        description="Gerador de ferramentas internas da Importrust"
      />

      <div className="flex flex-col gap-6 w-full">
        <div className="rounded-lg p-6" style={{ background: '#1a1a1a', border: '1px solid #303030' }}>
          <p className="text-white text-base font-medium mb-2">
            Este é o ponto de partida para criar ferramentas internas.
          </p>
          <p className="text-[#959595] text-sm m-0">
            Já está tudo configurado com o mesmo visual do Dashboard.
            Só precisas de pedir ao teu assistente AI o que queres construir e ele trata do resto.
          </p>
        </div>

        <hr className="border-gray-700 opacity-30 my-2" />

        <div>
          <p className="text-white text-base font-medium mb-4">Como começar</p>
          <div className="grid gap-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-4 items-start rounded-lg p-4"
                style={{ background: '#1a1a1a', border: '1px solid #303030' }}
              >
                <div
                  className="flex items-center justify-center rounded-full text-white text-sm font-bold flex-shrink-0"
                  style={{ width: 32, height: 32, background: '#0d9f57' }}
                >
                  {step.number}
                </div>
                <div>
                  <p className="text-white text-sm font-medium m-0">{step.title}</p>
                  <p className="text-[#959595] text-xs mt-1 m-0">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-gray-700 opacity-30 my-2" />

        <div className="rounded-lg p-5" style={{ background: '#1a1a1a', border: '1px solid #303030' }}>
          <p className="text-[#959595] text-sm m-0">
            Alguma dúvida? Fala com o <span className="text-white font-medium">Carlos</span> ou o <span className="text-white font-medium">Sérgio</span>, eles ajudam com o que for preciso.
          </p>
        </div>
      </div>
    </>
  );
};

export default HomePage;
