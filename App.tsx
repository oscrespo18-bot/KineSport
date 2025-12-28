
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { SelectionScreen } from './components/SelectionScreen';
import { PlayerForm } from './components/PlayerForm';
import { RecoveryResult } from './components/RecoveryResult';
import { AnatomyScreen } from './components/AnatomyScreen';
import { HealthScreen } from './components/HealthScreen';
import { generateRecoveryPlan, generateIllnessPlan } from './services/geminiService';
import { PlayerData, InjuryData, IllnessData, RecoveryPlan } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'selection' | 'injury' | 'illness' | 'anatomy' | 'health'>('selection');
  const [plan, setPlan] = useState<RecoveryPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcessData = async (player: PlayerData, data: InjuryData | IllnessData) => {
    setLoading(true);
    setError(null);
    try {
      let result;
      if (mode === 'injury') {
        result = await generateRecoveryPlan(player, data as InjuryData);
      } else {
        result = await generateIllnessPlan(player, data as IllnessData);
      }
      setPlan(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError('Hubo un error al procesar los datos. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setMode('selection');
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (mode === 'anatomy') {
    return <AnatomyScreen onBack={() => setMode('selection')} />;
  }

  if (mode === 'health') {
    return <HealthScreen onBack={() => setMode('selection')} />;
  }

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          {plan 
            ? (plan.type === 'injury' ? 'Tu Plan de Rehabilitación' : 'Guía de Recuperación Médica') 
            : mode === 'selection' ? 'Bienvenido a KineSport Pro' : (mode === 'injury' ? 'Reporte de Lesión' : 'Reporte de Enfermedad')}
        </h2>
        <p className="text-slate-500 text-sm">
          {plan 
            ? 'Sigue estas recomendaciones para una vuelta segura al deporte.' 
            : mode === 'selection' ? 'Cuidamos tu salud para que sigas en la cancha.' : 'Completa los datos para obtener un análisis detallado.'}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100 flex items-center gap-2 animate-in fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      {plan ? (
        <RecoveryResult plan={plan} onReset={handleReset} />
      ) : mode === 'selection' ? (
        <SelectionScreen onSelect={setMode} />
      ) : (
        <PlayerForm 
          mode={mode as 'injury' | 'illness'} 
          onSubmit={handleProcessData} 
          loading={loading} 
          onBack={() => setMode('selection')}
        />
      )}
    </Layout>
  );
};

export default App;
