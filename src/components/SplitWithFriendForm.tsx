import { useState } from 'react'
import type { FriendType } from '../App'

export default function SplitWithFriendForm({ friendSelected }: { friendSelected: FriendType }) {
  const [billValue, setBillValue] = useState<string>('')
  const [yourExpense, setYourExpense] = useState<number>()
  const [friendExpense, setFriendExpense] = useState<number>()

  function handleYourExpense(e: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(e.target.value)
    setYourExpense(value)

    setFriendExpense(Number(billValue) - value)
  }
  return (
    <div className="max-w-3/5 bg-amber-200 py-3 px-6">
      <h3 className="text-2xl font-semibold text-center mb-4">
        Split the bill with you and {friendSelected.friendName || 'John'}
      </h3>

      <form className="grid grid-cols-3 gap-y-6">
        <div className="col-span-2">💰 Bill Value</div>
        <input
          type="text"
          className="bg-white text-gray-900 px-3 py-1"
          onChange={e => setBillValue(e.target.value)}
        />

        <div className="col-span-2">🧍‍♂️ Your Expense</div>
        <input
          type="text"
          className="bg-white text-gray-900 px-3 py-1"
          onChange={handleYourExpense}
        />

        <div className="col-span-2">🧍‍♂️ {friendSelected.friendName} Expense</div>
        <input
          type="text"
          className="bg-white text-gray-900 px-3 py-1"
          value={friendExpense}
        />

        <div className="col-span-2"> 🤑 Who is paying the bill?</div>
        <select className="bg-white text-gray-900">
          <option value="You">You</option>
          <option value="Rafia">Rafia</option>
        </select>

        <div className="col-span-2"></div>
        <button className="bg-orange-400 font-semibold rounded-2xl px-5 cursor-pointer py-1">
          Split Bill
        </button>
      </form>
    </div>
  )
}
