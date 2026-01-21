import { useRoutes } from 'react-router-dom'
import { routers } from './router'

const App = () => {
  const router = useRoutes(routers)
  return router
}
export default App
