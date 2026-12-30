"use client"
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useRouter } from 'next/navigation'

const users = [
    {email: 'student@lms.com', password: 'student12345', name: 'Student Demo', role: 'student'},
    {email: 'teacher@lms.com', password: 'teacher12345', name: 'Teacher Demo', role: 'teacher'},
    {email: 'admin@lms.com', password: 'admin12345', name: 'Admin Demo', role: 'admin'},
]

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const router = useRouter()

    const submit  = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const user = users.find(u => u.email === email && u.password === password)
        if (!user) return setError('Invalid email or password')
            login(user, 'Demo-token')
            router.push(`/dashboard`)
}

    return (
        <main className='min-h-screen flex items-center justify-center p-6'>
            <form onSubmit={submit} className='w-full max-w-sm space-y-4 border rounded-x1 p-6 shadow-md'>
                <h1 className='text-2x1 font-bold'>LMS Login</h1>
                <input className='w-full border rounded p-3' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} />
                <input type='password' className='w-full border rounded p-3' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} />
                {error && <p className='text-red-600'>{error}</p>}
                <button className='w-full bg-blue-600 text-white rounded p-3'>Login</button>
                <p className='text-sm'>Demo: student@lms.com/12345</p>
            </form>
        </main>
    )
}