import TitleSection from '../components/Elements/Title';

const HomePage = () => (
  <>
    <TitleSection
      title="Bem-vindo"
      description="Substitui esta pagina pelo conteudo da tua tool."
    />

    <div className="flex flex-col gap-8 w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {['Card 1', 'Card 2', 'Card 3'].map((label) => (
          <div key={label} className="rounded-lg p-5" style={{ background: '#1a1a1a', border: '1px solid #303030' }}>
            <p className="text-sm text-[#959595]">{label}</p>
            <p className="text-2xl font-semibold text-white mt-1">0</p>
          </div>
        ))}
      </div>

      <hr className="border-gray-700 opacity-30 my-2" />

      <p className="text-sm text-[#575757]">
        Usa o TitleSection no topo, Forms com Ant Design, e Tailwind para layout.
        Ve o IMPORTRUST-BLUEPRINT.md para referencia completa.
      </p>
    </div>
  </>
);

export default HomePage;
