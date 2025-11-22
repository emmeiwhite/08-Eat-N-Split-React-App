import type { FriendType } from '../App'

type FriendProps = {
  friend: FriendType
  handleFriendSelected: (friend: FriendType) => void
}

export default function FriendCard({ friend, handleFriendSelected }: FriendProps) {
  const { img, friendName } = friend
  return (
    <div className="flex items-center  p-1 gap-4">
      <div className="w-15 h-15 rounded-full bg-orange-500">
        <img
          src={img}
          alt="human"
          className="w-full h-full rounded-full"
        />
      </div>

      <div className="flex-1">
        <h2 className="text-xl font-semibold">{friendName}</h2>
        <p>You and {friendName} are even</p>
      </div>
      <button
        className="bg-orange-400 font-semibold rounded-2xl px-5 cursor-pointer py-1 self-end"
        onClick={() => handleFriendSelected(friend)}>
        Select
      </button>
    </div>
  )
}
