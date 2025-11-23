import { useState } from 'react'
import type { FriendType } from '../App'

type SplitWithFriendFormType = {
  friendSelected: FriendType | null

  onBillSubmit: (friend: FriendType) => void
}

export default function SplitWithFriendForm({
  friendSelected,
  onBillSubmit
}: SplitWithFriendFormType) {
  const [billValue, setBillValue] = useState<string>('')
  const [yourExpense, setYourExpense] = useState<number>()
  const [friendExpense, setFriendExpense] = useState<number>()
  const [payer, setPayer] = useState<string>('you')

  function handleYourExpense(e: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(e.target.value)
    setYourExpense(value)

    setFriendExpense(Number(billValue) - value)
  }

  /** Once the form is submitted, we will send the updated Friend details to the App with onBillSubmit */
  function handleBillSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!friendSelected || !yourExpense || !friendExpense || !billValue || !payer) return

    const updatedBalance =
      payer === 'you'
        ? friendSelected.balance - friendExpense // friend owes you + means friend has to pay. For example (+30 means friend owes me 30 rupees)
        : friendSelected.balance + yourExpense

    const udpatedFriend = {
      ...friendSelected,
      balance: updatedBalance
    }

    onBillSubmit(udpatedFriend)
  }

  return (
    <div className="max-w-3/5 bg-amber-200 py-3 px-6">
      <h3 className="text-2xl font-semibold text-center mb-4">
        Split the bill with you and {friendSelected?.friendName || 'John'}
      </h3>

      <form
        className="grid grid-cols-3 gap-y-6"
        onSubmit={handleBillSubmit}>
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

        <div className="col-span-2">🧍‍♂️ {friendSelected?.friendName} Expense</div>
        <input
          type="text"
          className="bg-white text-gray-900 px-3 py-1"
          value={friendExpense}
        />

        <div className="col-span-2"> 🤑 Who is paying the bill?</div>
        <select
          className="bg-white text-gray-900"
          onChange={e => setPayer(e.target.value)}>
          <option value="you">You</option>
          <option value="friend">{friendSelected?.friendName}</option>
        </select>

        <div className="col-span-2"></div>
        <button className="bg-orange-400 font-semibold rounded-2xl px-5 cursor-pointer py-1">
          Split Bill
        </button>
      </form>
    </div>
  )
}
