import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Tambahkan logika tambahan jika diperlukan
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Proteksi route admin
        if (req.nextUrl.pathname.startsWith('/admin')) {
          return token?.role === 'admin'
        }
        // Proteksi route user
        if (req.nextUrl.pathname.startsWith('/user')) {
          return !!token
        }
        return true
      },
    },
  }
)

export const config = {
  matcher: ['/admin/:path*', '/user/:path*']
}