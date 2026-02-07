import { useState } from "react"

export function useAuthForm() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const validValue = name === 'username' ? value.replace(/\s/g, '') : value

    setForm(prev => ({
      ...prev,
      [name]: validValue
    }));
  }

  const isPasswordMismatch = () => form.password !== form.confirmPassword;

  return {
    ...form,
    handleChange,
    isPasswordMismatch
  };

}