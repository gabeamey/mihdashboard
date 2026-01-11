import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getNotionPageContent } from '@/lib/notion/get-page-content'
import { isEmailAllowed } from '@/lib/auth/check-access'
import { signOut } from './actions'
import ReactMarkdown from 'react-markdown'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Double-check email is still allowed (in case it was removed)
  const allowed = await isEmailAllowed(user.email!)

  if (!allowed) {
    await supabase.auth.signOut()
    redirect('/access-denied')
  }

  // Fetch Notion content
  const pageId = process.env.NOTION_PAGE_ID!
  const { content, error } = await getNotionPageContent(pageId)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">MIH Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {user.email}</p>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-red-900 mb-2">
              Error Loading Content
            </h2>
            <p className="text-sm text-red-700">{error}</p>
            <p className="text-sm text-red-600 mt-2">
              Please check your Notion configuration and ensure:
            </p>
            <ul className="list-disc list-inside text-sm text-red-600 mt-1 ml-4">
              <li>NOTION_TOKEN is set correctly</li>
              <li>NOTION_PAGE_ID is valid</li>
              <li>The integration has access to the page</li>
            </ul>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-8">
            <article className="prose prose-slate max-w-none">
              <ReactMarkdown>{content}</ReactMarkdown>
            </article>
          </div>
        )}
      </main>
    </div>
  )
}
