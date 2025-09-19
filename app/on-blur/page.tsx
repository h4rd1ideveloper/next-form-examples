'use client';
import { useState } from 'react';
import { RenderCounter } from '../components/RenderCounter';

export default function OnBlurForm() {
  const [formData, setFormData] = useState({ name: '', email: '' });

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  return (
    <form>
      <RenderCounter />
      <input name="name" onBlur={handleBlur} />
      <input name="email" onBlur={handleBlur} />
    </form>
  );
}