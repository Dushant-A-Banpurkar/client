import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'



interface LoginResponse {
  user: {
    id: string
    role: 'ADMIN' | 'USER'
    email: string
  }
  message: string
}

const sigin = async (data: any) => {
const url = import.meta.env.VITE_SIGNIN_URL || 'http://localhost:7000/api/auth/sigin'
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const errorData = await res.json()
    throw new Error(errorData.error || 'Failed to Login')
  }

  return res.json()
}

export const useLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const queryClient=useQueryClient();
  const navigate=useNavigate();
  const mutation = useMutation({
    mutationFn: sigin,
    onError: (errors: any) => {
      setErrors({ general: errors.message })
      toast.error('Failed to login')
    },
    onSuccess: (data:LoginResponse) => {
      // localStorage.setItem('token',data.token),
      queryClient.setQueryData(['authUser'],data.user)
      toast.success('Login Successfully')
      if (data.user.role === 'ADMIN') {
        navigate({to:'/admindashboard'});
      } else {
        navigate({to:'/userdashboard'});
      }
    },
  });
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    try {
      mutation.mutate(formData)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return [mutation, formData, errors, handleInputChange, handleSubmit] as const
}
