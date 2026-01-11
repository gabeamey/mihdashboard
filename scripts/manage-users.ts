#!/usr/bin/env tsx

/**
 * Script to manage allowed users in the MIH Dashboard
 *
 * Usage:
 *   npm run add-user <email>        - Add a user to allowed list
 *   npm run remove-user <email>     - Remove a user from allowed list
 *   npm run list-users              - List all allowed users
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: Missing environment variables')
  console.error('Please ensure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function addUser(email: string) {
  console.log(`Adding user: ${email}`)

  const { data, error } = await supabase
    .from('allowed_users')
    .insert({ email: email.toLowerCase() })
    .select()

  if (error) {
    if (error.code === '23505') {
      console.error(`❌ User ${email} is already in the allowed list`)
    } else {
      console.error('❌ Error adding user:', error.message)
    }
    process.exit(1)
  }

  console.log(`✅ Successfully added ${email} to allowed users`)
  console.log('User details:', data)
}

async function removeUser(email: string) {
  console.log(`Removing user: ${email}`)

  const { error } = await supabase
    .from('allowed_users')
    .delete()
    .eq('email', email.toLowerCase())

  if (error) {
    console.error('❌ Error removing user:', error.message)
    process.exit(1)
  }

  console.log(`✅ Successfully removed ${email} from allowed users`)
}

async function listUsers() {
  console.log('Fetching all allowed users...\n')

  const { data, error } = await supabase
    .from('allowed_users')
    .select('email, created_at, notes')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('❌ Error fetching users:', error.message)
    process.exit(1)
  }

  if (!data || data.length === 0) {
    console.log('No users found in the allowed list')
    return
  }

  console.log(`Found ${data.length} allowed user(s):\n`)
  data.forEach((user, index) => {
    console.log(`${index + 1}. ${user.email}`)
    console.log(`   Added: ${new Date(user.created_at).toLocaleString()}`)
    if (user.notes) {
      console.log(`   Notes: ${user.notes}`)
    }
    console.log()
  })
}

// Main execution
const command = process.argv[2]
const email = process.argv[3]

async function main() {
  switch (command) {
    case 'add':
      if (!email) {
        console.error('❌ Please provide an email address')
        console.error('Usage: npm run add-user <email>')
        process.exit(1)
      }
      await addUser(email)
      break

    case 'remove':
      if (!email) {
        console.error('❌ Please provide an email address')
        console.error('Usage: npm run remove-user <email>')
        process.exit(1)
      }
      await removeUser(email)
      break

    case 'list':
      await listUsers()
      break

    default:
      console.log('MIH Dashboard - User Management')
      console.log('\nAvailable commands:')
      console.log('  npm run add-user <email>     - Add a user to allowed list')
      console.log('  npm run remove-user <email>  - Remove a user from allowed list')
      console.log('  npm run list-users           - List all allowed users')
      process.exit(1)
  }
}

main().catch(console.error)
