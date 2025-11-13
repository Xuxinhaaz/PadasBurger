import type { Config } from 'drizzle-kit'

const config: Config =  {
  schema: './src/DB/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: './local.db',
  },
} 

export default config
