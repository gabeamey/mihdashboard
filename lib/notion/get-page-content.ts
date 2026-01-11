import { Client } from '@notionhq/client'
import { NotionToMarkdown } from 'notion-to-md'
import { cache } from 'react'

// Initialize Notion client
const notion = new Client({
  auth: process.env.NOTION_TOKEN,
})

// Convert Notion blocks to markdown
const n2m = new NotionToMarkdown({ notionClient: notion })

/**
 * Fetch and render Notion page content
 * This is cached per request to avoid duplicate API calls
 */
export const getNotionPageContent = cache(async (pageId: string) => {
  try {
    // Fetch the page metadata
    const page = await notion.pages.retrieve({ page_id: pageId })

    // Fetch the page blocks and convert to markdown
    const mdblocks = await n2m.pageToMarkdown(pageId)
    const mdString = n2m.toMarkdownString(mdblocks)

    return {
      content: mdString.parent || '',
      page,
      error: null,
    }
  } catch (error) {
    console.error('Error fetching Notion page:', error)
    return {
      content: '',
      page: null,
      error: error instanceof Error ? error.message : 'Failed to fetch content',
    }
  }
})
