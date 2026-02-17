import { api } from "./API"

const article = defineEventHandler(async (event) => {
  const article: any = await api.get('/articles/')
  return {
    data: article,
  }
})

export default article