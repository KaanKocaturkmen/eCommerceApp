import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import RouterConfig from './config/RouterConfig'
import PageContainer from './container/PageContainer'
import { BrowserRouter } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className="w-full h-full min-w-0 flex flex-col">
        <Header className=" flex justify-between items-center flex-row" />
        <PageContainer>
          <RouterConfig />
        </PageContainer>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App