import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../store';
import { Button, Card, Field, Input } from '../components/ui';

export default function SignIn() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { signIn } = useStore();
  const [mode, setMode] = useState<'signin' | 'signup'>(
    params.get('mode') === 'signup' ? 'signup' : 'signin',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const next = params.get('next') ?? '/dashboard';

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    signIn(email, name || email.split('@')[0]);
    navigate(next);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-md items-center px-4 py-10">
      <Card className="w-full">
        <h1 className="font-display text-3xl text-slate-900">
          {mode === 'signup' ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {mode === 'signup'
            ? 'Free for students. Your profile is saved to your browser.'
            : 'Sign in to continue your applications.'}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <Field label="Full name" required>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Lee" />
            </Field>
          )}
          <Field label="Email" required>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@school.edu" />
          </Field>
          <Field label="Password" required>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </Field>
          <Button className="w-full" size="lg" type="submit">
            {mode === 'signup' ? 'Create account' : 'Sign in'}
          </Button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-600">
          {mode === 'signup' ? (
            <>
              Already have an account?{' '}
              <button type="button" onClick={() => setMode('signin')} className="font-medium text-brand-700 hover:underline">
                Sign in
              </button>
            </>
          ) : (
            <>
              New to ScholarHub?{' '}
              <button type="button" onClick={() => setMode('signup')} className="font-medium text-brand-700 hover:underline">
                Create an account
              </button>
            </>
          )}
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          Demo project — passwords are not validated. Account is stored locally in your browser.
        </p>

        <div className="mt-4 text-center">
          <Link to="/" className="text-xs text-slate-500 hover:underline">
            ← Back home
          </Link>
        </div>
      </Card>
    </div>
  );
}
