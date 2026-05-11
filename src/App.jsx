import { useState } from 'react'

const defaultData = [[1, 2], [1, 1], [4, 1], [3, 3], [6, 1], [5, 1], [3, 2], [2, 3], [3, 1]]

function App() {
  const [dominoes, setDominoes] = useState(defaultData)
  const [removeTotal, setRemoveTotal] = useState('')

  const countDoubles = () => {
    return dominoes.filter(card => card[0] === card[1]).length
  }

  const sortAsc = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const sumA = a[0] + a[1]
      const sumB = b[0] + b[1]
      if (sumA !== sumB) return sumA - sumB
      return Math.min(...a) - Math.min(...b)
    })
    setDominoes(sorted)
  }

  const sortDesc = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const sumA = a[0] + a[1]
      const sumB = b[0] + b[1]
      if (sumA !== sumB) return sumB - sumA
      return Math.max(...b) - Math.max(...a)
    })
    setDominoes(sorted)
  }

  const removeDuplicates = () => {
    const seen = new Set()
    const unique = dominoes.filter(card => {
      const normalized = [card[0], card[1]].sort().join('-')
      if (seen.has(normalized)) {
        return false
      }
      seen.add(normalized)
      return true
    })
    setDominoes(unique)
  }

  const flipCards = () => {
    const flipped = dominoes.map(card => [card[1], card[0]])
    setDominoes(flipped)
  }

  const removeByTotal = () => {
    const total = parseInt(removeTotal)
    if (!isNaN(total)) {
      const filtered = dominoes.filter(card => (card[0] + card[1]) !== total)
      setDominoes(filtered)
      setRemoveTotal('')
    }
  }

  const resetData = () => {
    setDominoes(defaultData)
    setRemoveTotal('')
  }

  const renderDominoCard = (card, index) => {
    return (
      <div key={index} className="inline-block border-2 border-gray-800 rounded bg-white p-2 mx-1 my-1">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">{card[0]}</span>
          <span className="text-2xl font-bold text-gray-400">|</span>
          <span className="text-2xl font-bold">{card[1]}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">
            Dominoes
          </h1>
        </div>

        {/* Source Section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-black mb-2">Source</h2>
          <div className="border-2 border-gray-300 rounded p-4 bg-gray-50">
            <p className="text-black font-mono">
              {dominoes.map(card => `[${card[0]}, ${card[1]}]`).join(' ')}
            </p>
          </div>
        </div>

        {/* Double Numbers Section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-black mb-2">Double Numbers</h2>
          <div className="border-2 border-gray-300 rounded p-4 bg-gray-50">
            <p className="text-black font-bold text-2xl">{countDoubles()}</p>
          </div>
        </div>

        {/* Domino Cards Display */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-black mb-2">Domino Cards</h2>
          <div className="border-2 border-gray-300 rounded p-4 bg-gray-50 min-h-[100px]">
            {dominoes.length === 0 ? (
              <p className="text-black text-center">No cards to display</p>
            ) : (
              <div className="flex flex-wrap justify-center">
                {dominoes.map((card, index) => renderDominoCard(card, index))}
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="mb-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
            <button
              onClick={sortAsc}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Sort (ASC)
            </button>
            <button
              onClick={sortDesc}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Sort (DESC)
            </button>
            <button
              onClick={flipCards}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Flip
            </button>
            <button
              onClick={removeDuplicates}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Remove Dup
            </button>
            <button
              onClick={resetData}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Reset
            </button>
          </div>

          {/* Remove by Total */}
          <div className="flex gap-3">
            <input
              type="number"
              value={removeTotal}
              onChange={(e) => setRemoveTotal(e.target.value)}
              placeholder="Input Number"
              className="flex-1 border-2 border-gray-300 rounded px-4 py-2 text-black"
            />
            <button
              onClick={removeByTotal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
