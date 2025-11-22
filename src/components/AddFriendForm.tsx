import { useState } from 'react'
import type { FriendType } from '../App'

type AddFriendFormProps = {
  addFriend: (friend: FriendType) => void
}
export default function AddFriendForm({ addFriend }: AddFriendFormProps) {
  // Local state can manage the toggling of Form and Button

  const [isFormOpen, setIsFormOpen] = useState(false)

  const [friendName, setFriendName] = useState('')
  const [img, setImg] = useState('https://i.pravatar.cc/100')

  function handleAddForm(e: React.FormEvent) {
    e.preventDefault()

    if (!friendName.trim() || !img.trim()) return

    const friend = {
      id: Math.random() * 20000,
      friendName,
      img,
      balance: 0
    }

    // Calling the addFriend() method being passed as prop, to add the friend to the list in the Parent
    addFriend(friend)

    setFriendName('')
    setIsFormOpen(false)
  }

  return (
    <>
      {isFormOpen ? (
        <form
          className="bg-amber-200 px-4 py-2 mt-5 flex flex-col gap-4 transition-all duration-300 ease-in"
          onSubmit={handleAddForm}>
          <div className="flex items-center gap-2">
            <label
              htmlFor=""
              className="block space-x-4 flex-1">
              <span>👯</span>
              <span>Friend Name:</span>
            </label>

            <input
              type="text"
              className="bg-white text-gray-900 px-2 py-1"
              value={friendName}
              onChange={e => setFriendName(e.target.value)}
            />
          </div>

          <div className="flex items-center ">
            <label
              htmlFor=""
              className="block space-x-4 flex-1">
              <span>🌅</span>
              <span>Image URL</span>
            </label>

            <input
              type="text"
              className="bg-white text-gray-900 px-2 py-1"
              value={img}
              onChange={e => setImg(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer">
              Add
            </button>
          </div>

          <div className="flex justify-end">
            <button
              className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer"
              type="button"
              onClick={() => setIsFormOpen(false)}>
              Close
            </button>
          </div>
        </form>
      ) : (
        <div className="min-h-25 flex items-end justify-end">
          <button
            className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer"
            onClick={() => setIsFormOpen(true)}>
            Add Friend
          </button>
        </div>
      )}
    </>
  )
}
