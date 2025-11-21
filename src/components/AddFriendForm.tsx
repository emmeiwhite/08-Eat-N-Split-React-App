import { useState } from 'react'

export default function AddFriendForm() {
  // Local state can manage the toggling of Form and Button

  const [isFormOpen, setIsFormOpen] = useState(false)
  return (
    <>
      {isFormOpen ? (
        <form className="bg-amber-200 px-4 py-2 mt-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <label
              htmlFor=""
              className="block space-x-4 flex-1">
              <span>👯</span>
              <span>Friend Name:</span>
            </label>

            <input
              type="text"
              className="bg-white text-gray-900"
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
              className="bg-white text-gray-900"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer">
              Add
            </button>
          </div>
        </form>
      ) : (
        <div className="min-h-25 flex items-end justify-end">
          <button className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer">
            Add Friend
          </button>
        </div>
      )}
    </>
  )
}
