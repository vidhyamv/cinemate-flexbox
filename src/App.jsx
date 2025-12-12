import './App.css'
import { Header, Footer} from './components'
import AllRoutes from './routes/AllRoutes'

function App() {
  return (
    <>
      <div className="App">
        {/* <div className="dark:bg-slate-800"> */}
        <div className="dark:bg-darkBg">
          <Header />
          <AllRoutes />
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
