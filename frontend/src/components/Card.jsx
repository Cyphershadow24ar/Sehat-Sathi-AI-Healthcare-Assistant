export default function Card({ title, value }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-48 m-2">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}
