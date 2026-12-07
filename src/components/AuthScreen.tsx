import { FormEvent, useState } from 'react';
import { UserAccount } from '../types';
import { PetlinkLogo } from './PetlinkLogo';

interface AuthScreenProps {
  onBack: () => void;
  onAuthSuccess: (user: UserAccount) => void;
  onContinueGuest: () => void;
}

export function AuthScreen({
  onBack,
  onAuthSuccess,
  onContinueGuest,
}: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('Pinheiros');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Informe um e-mail válido.');
      return;
    }
    if (password.length < 4) {
      setErrorMsg('A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setErrorMsg('Informe seu nome completo para criar o cadastro.');
      return;
    }

    onAuthSuccess({
      id: `user-${Date.now()}`,
      name:
        mode === 'signup'
          ? name.trim()
          : email.split('@')[0].replace(/[._-]/g, ' '),
      email: email.trim(),
      phone: phone.trim() || '(11) 99123-4567',
      neighborhood: neighborhood.trim() || 'Pinheiros',
      isGuest: false,
    });
  };

  return (
    <div className="min-h-screen w-full bg-surface-container flex flex-col justify-center px-5 py-8">
      <div className="w-full max-w-[440px] mx-auto bg-surface border border-outline-variant rounded-[16px] p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] -ml-2 inline-flex items-center gap-1.5 px-2 rounded-lg text-primary hover:bg-surface-container transition-colors cursor-pointer font-label text-[13px] font-bold"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Voltar</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 overflow-hidden flex items-center justify-center">
              <PetlinkLogo className="w-10 h-10 object-cover object-[50%_46%] scale-[1.35]" />
            </div>
            <span className="font-display text-[15px] font-extrabold tracking-widest text-primary">
              PETLINK
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-[24px] leading-[30px] font-extrabold text-primary">
            {mode === 'login' ? 'Entrar na comunidade' : 'Criar conta gratuita'}
          </h1>
          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
            {mode === 'login'
              ? 'Acesse seus alertas, acompanhe avistamentos e proteja seus pets.'
              : 'Cadastre-se para publicar alertas de busca e receber notificações do seu bairro.'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 bg-surface-container rounded-[12px]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`min-h-[40px] rounded-[8px] font-label text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'login'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
            }}
            className={`min-h-[40px] rounded-[8px] font-label text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'signup'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Criar conta
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          {mode === 'signup' && (
            <>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-bold text-primary">
                  Nome completo
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana Souza"
                  className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
                  required
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-bold text-primary">
                    WhatsApp para contato
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-0000"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-bold text-primary">
                    Bairro principal
                  </span>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Pinheiros"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
                  />
                </label>
              </div>
            </>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              E-mail
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-bold text-primary">
              Senha
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo de 4 caracteres"
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-3.5 text-[14px] text-on-surface focus:border-secondary-deep focus:outline-none"
              required
            />
          </label>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-[10px] bg-error-container px-3.5 py-2.5 text-[13px] font-bold text-on-error-container"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                error
              </span>
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 rounded-[12px] bg-secondary text-on-secondary px-5 py-3 font-label text-[14px] font-bold shadow-sm transition-transform duration-150 ease-out hover:brightness-95 active:scale-[0.98] cursor-pointer"
          >
            <span>{mode === 'login' ? 'Entrar no PETLINK' : 'Concluir cadastro'}</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </form>

        <div className="pt-2 border-t border-outline-variant flex flex-col gap-2">
          <button
            type="button"
            onClick={onContinueGuest}
            className="w-full min-h-[44px] inline-flex items-center justify-center rounded-[12px] font-label text-[13px] font-bold text-primary hover:bg-surface-container transition-colors cursor-pointer"
          >
            Explorar sem login
          </button>
        </div>
      </div>
    </div>
  );
}
