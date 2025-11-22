import type { FriendType } from '../App'
import FriendCard from './FriendCard'

export default function FriendList({ friends }: { friends: FriendType[] }) {
  return (
    <div className="flex flex-col gap-4">
      {friends.map(friend => (
        <FriendCard
          key={friend.friendName}
          friend={friend}
        />
      ))}

      {/* Friend */}
    </div>
  )
}
