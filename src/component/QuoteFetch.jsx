import { useEffect,useState } from "react";

function Quote() {
  const [state, setState] = useState([])
  const [isLoading, setLaoding] = useState(false)
  const [isError, setError] = useState(false)


  useEffect(() => {
    setLaoding(true)
    setError(false)
    let fetchedData = async () => {
      try {
        let res = await fetch("https://dummyjson.com/quotes")
        let data = await res.json()
        setState(data.quotes)
      } catch (e) {
        setError(true)
      }
      finally {
        setLaoding(false)
      }

    }
    fetchedData()

  }, [])
 
  let tenQuote=state.filter((quote)=>quote.id<=10)
   let quote = tenQuote.map((item) => <h1 style={{backgroundColor:"lightblue", color:"black"}}>"{item.quote}"</h1>)

  if (isLoading) {
    return (
      <div><h1>The Page is Loading</h1></div>
    )
  }
  if (isError) {
    return (
      <div><h1 style={{color:"red"}}>The Page is Contains Error</h1></div>
    )
  }
  return (
    <>
      <div>
        {quote}
      </div>
    </>
  )
}

export default Quote