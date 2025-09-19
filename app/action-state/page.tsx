'use client';
import { useActionState } from 'react';
import { RenderCounter } from '../components/RenderCounter';

type FormState = {
  status: string;
  data: {
    name: FormDataEntryValue | null;
    email: FormDataEntryValue | null;
  };
};

const initialState: FormState = {
  status: 'idle',
  data: {
    name: null,
    email: null,
  },
};

async function submitAction(
  state: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get('name');
  const email = formData.get('email');

  return {
    status: 'success',
    data: { name, email },
  };
}

export default function ActionStateForm() {
  const [state, action] = useActionState<FormState, FormData>(
    submitAction,
    initialState
  );

  return (
    <form action={action}>
      <RenderCounter />
      <input name="name" />
      <input name="email" />
      <button type="submit">Enviar</button>
      {state.status === 'success' && (
        <div>
          <p>Nome: {String(state.data.name)}</p>
          <p>Email: {String(state.data.email)}</p>
        </div>
      )}
    </form>
  );
}
