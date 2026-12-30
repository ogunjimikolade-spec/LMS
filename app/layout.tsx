import './globals.css'
import { AuthProvider } from '@/context/AuthContext'
export const metadata = {
  title: "LMS - Learning Management System",
  description: "School project LMS with student, teacher and admin roles",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </head>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
