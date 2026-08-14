import Landing from "@/pages/Landing"
import NotFound from "@/pages/NotFound"

const App = () => {

  const path = window.location.pathname

  if (path !== "/") {
    return <NotFound/>
  }
  return <Landing/>
  
}

export default App