import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Form, Row, Col, InputNumber, Button } from 'antd';
import TitleSection from '../components/Elements/Title';

const SimuladorPoupancaPage = () => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [result, setResult] = useState(null);

  const handleCalculate = (values) => {
    const { precoEuropeu, precoPortugues } = values;
    const poupanca = precoPortugues - precoEuropeu;
    const percentagem = ((poupanca / precoPortugues) * 100).toFixed(1);

    setResult({ precoEuropeu, precoPortugues, poupanca, percentagem });
  };

  return (
    <>
      <TitleSection
        title={t('simulador_poupanca.titulo')}
        description={t('simulador_poupanca.descricao')}
      />

      <div className="flex flex-col gap-8 w-full">
        <Form form={form} layout="vertical" onFinish={handleCalculate}>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="precoEuropeu"
                label={t('simulador_poupanca.preco_europeu')}
                rules={[{ required: true, message: t('simulador_poupanca.campo_obrigatorio') }]}
              >
                <InputNumber
                  min={0}
                  step={100}
                  addonAfter="€"
                  className="w-full"
                  style={{ background: '#141414', borderColor: '#303030', width: '100%' }}
                  placeholder="0"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="precoPortugues"
                label={t('simulador_poupanca.preco_portugues')}
                rules={[{ required: true, message: t('simulador_poupanca.campo_obrigatorio') }]}
              >
                <InputNumber
                  min={0}
                  step={100}
                  addonAfter="€"
                  className="w-full"
                  style={{ background: '#141414', borderColor: '#303030', width: '100%' }}
                  placeholder="0"
                />
              </Form.Item>
            </Col>
          </Row>

          <Button type="primary" htmlType="submit" className="mt-4">
            {t('simulador_poupanca.calcular')}
          </Button>
        </Form>

        {result && (
          <>
            <hr className="border-gray-700 opacity-30 my-2" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Preço Europeu */}
              <div className="rounded-xl px-5 py-4" style={{ background: '#1C1C1E', border: '1px solid #2A2A2A' }}>
                <p className="text-xs uppercase tracking-wider text-[#929292] mb-1">
                  {t('simulador_poupanca.preco_europeu')}
                </p>
                <p className="text-2xl font-semibold text-white">
                  {result.precoEuropeu.toLocaleString('pt-PT')} €
                </p>
              </div>

              {/* Preço Português */}
              <div className="rounded-xl px-5 py-4" style={{ background: '#1C1C1E', border: '1px solid #2A2A2A' }}>
                <p className="text-xs uppercase tracking-wider text-[#929292] mb-1">
                  {t('simulador_poupanca.preco_portugues')}
                </p>
                <p className="text-2xl font-semibold text-white">
                  {result.precoPortugues.toLocaleString('pt-PT')} €
                </p>
              </div>

              {/* Poupança */}
              <div className="rounded-xl px-5 py-4" style={{ background: '#1B3D1B', border: '1px solid #2A4A2A' }}>
                <p className="text-xs uppercase tracking-wider text-[#4ADE80] mb-1">
                  {t('simulador_poupanca.poupanca')}
                </p>
                <p className="text-2xl font-bold text-[#4ADE80]">
                  {result.poupanca.toLocaleString('pt-PT')} €
                </p>
                <p className="text-sm text-[#4ADE80] mt-1">
                  -{result.percentagem}%
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default SimuladorPoupancaPage;
