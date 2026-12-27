import { readFileSync } from 'node:fs'
import pg from 'pg'

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL first.')
const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()
await client.query(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
await client.end()
console.log('enquiries table is ready')
