import { useSearchParams } from "react-router";

export default function useQueryParams(){
  const [ searchParams, setSearchParams ] = useSearchParams()

  const getQuery = (key: string) => {
    return searchParams.get(key)
  }
  
  const setQuery = (key: string, value: any) => {
    const params = searchParams
    params.set(key, value)
    setSearchParams(params)
  }

  const removeQuery = (key: string) => {
    const params = searchParams
    params.delete(key)
    setSearchParams(params)
  }

  return {
    searchParams,
    setSearchParams,
    get: getQuery,
    setQuery,
    removeQuery
  }
}