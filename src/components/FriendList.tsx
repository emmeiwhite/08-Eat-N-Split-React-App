import type { FriendType } from '../App'
import FriendCard from './FriendCard'

type FriendListProps = {
  friends: FriendType[]
  handleFriendSelected: (friend: FriendType) => void
}

export default function FriendList({ friends, handleFriendSelected }: FriendListProps) {
  return (
    <div className="flex flex-col gap-4">
      {friends.map(friend => (
        <FriendCard
          key={friend.friendName}
          friend={friend}
          handleFriendSelected={handleFriendSelected}
        />
      ))}

      {/* Friend */}
    </div>
  )
}
