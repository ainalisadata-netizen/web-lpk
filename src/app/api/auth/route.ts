import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { supabase } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        // Cek di tabel users
        const { data: user, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', credentials.email)
          .single()

        if (user && await bcrypt.compare(credentials.password, user.password_hash)) {
          return { id: user.id_user, email: user.email, name: user.nama, role: 'user' }
        }

        // Cek di tabel admin
        const { data: admin, error: adminError } = await supabase
          .from('admin')
          .select('*')
          .eq('email', credentials.email)
          .single()

        if (admin && await bcrypt.compare(credentials.password, admin.password_hash)) {
          return { id: admin.id_admin, email: admin.email, name: 'Admin', role: 'admin' }
        }

        return null
      }
    })
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) token.role = user.role
      return token
    },
    session: async ({ session, token }) => {
      session.user.role = token.role
      return session
    }
  },
  pages: {
    signIn: '/login',
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }