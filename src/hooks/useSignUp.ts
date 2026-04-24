/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";





interface signUpForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role:string;
}

const signup = async (data: signUpForm) => {
  const url=import.meta.env.VITE_SIGNUP_URL || "http://localhost:7000/api/auth/signup";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials:"include",
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to Create Account");
  }
  return res.json();
};

export const useSignUp = (initialRole:"USER"|"ADMIN") => {
  const [formData, setFormData] = useState<signUpForm>({
    firstName: "",
    lastName: "",
    role: initialRole,
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation: UseMutationResult<string, Error, signUpForm> = useMutation({
    mutationFn: signup,
    onError: (error: any) => {
      setErrors({ general: error.message });
      toast.error("Failed To Create Account");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Account Created Successfully");
      if(initialRole==="ADMIN"){
        navigate({to:'/admindashboard'})
      }else{
        navigate({to:'/userdashboard'})
      }
    },
  } as UseMutationOptions<string, Error, signUpForm>);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    try {
      mutation.mutate(formData);
    } catch (error: any) {
      toast.error(error.message);
    }
  };
  
  return [formData, errors, handleInputChange, handleSubmit, mutation] as const;
};
