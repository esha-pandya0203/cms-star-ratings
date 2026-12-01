import './App.css'
import Header from './components/header'
import Breakdown from './components/breakdown'
import Comparison from './components/comparison'
import Safety from './components/safety'
import Explorer from './components/explorer'
import Footer from './components/footer'

function App() {
  return (
    <div className='app-container'>
      <Header />
      <Breakdown />
      <Comparison /> 
      <Safety /> 
      <Explorer /> 
      <Footer /> 
    </div>
  )
}

export default App
