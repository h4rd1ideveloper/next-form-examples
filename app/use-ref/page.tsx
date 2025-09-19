'use client';
import { useRef } from 'react';
import { RenderCounter } from '../components/RenderCounter';

export default function UseRefForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = {
      name: nameRef.current?.value,
      email: emailRef.current?.value,
    };
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit}>
      <RenderCounter />
      <input name="name" ref={nameRef} />
      <input name="email" ref={emailRef} />
      <button type="submit">Enviar</button>
    </form>
  );
}