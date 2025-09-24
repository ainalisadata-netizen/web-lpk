import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'User Dashboard - LPK Kabayan',
}

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  )
}