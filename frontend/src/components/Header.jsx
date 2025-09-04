export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold">HealthBot Dashboard</h1>
      <button className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200">
        Logout
      </button>
    </header>
  )
}
