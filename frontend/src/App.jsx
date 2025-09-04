import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Card from './components/Card'
import Chart from './components/Chart'

const sampleData = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 50 },
  { name: 'Mar', value: 40 },
]

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex flex-wrap justify-center mt-6">
          <Card title="Patients" value={120} />
          <Card title="Appointments" value={45} />
          <Card title="Doctors" value={10} />
        </div>
        <div className="flex justify-center mt-6">
          <Chart data={sampleData} />
        </div>
      </div>
    </div>
  )
}



