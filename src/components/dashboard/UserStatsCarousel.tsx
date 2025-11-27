import { useRef } from "react";
import UserCard from "./UserCard";
import { UserCardProps, UserStat } from "@/types/stats-types";

export default function UserStatsCarousel({
  usersStatsData,
}: {
  usersStatsData: UserCardProps;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="-mt-3 mb-4">
      <div className="hidden md:grid md:grid-cols-4 md:gap-4">
        {usersStatsData.map((user: UserStat) => (
          <UserCard key={user.id} data={user} />
        ))}
      </div>

      <div className="md:hidden overflow-hidden">
        <div
          ref={scrollRef}
          className="overflow-x-auto snap-x snap-mandatory scrollbar-hide pl-4"
          style={{ scrollSnapType: "x mandatory" }}
          onTouchStart={(e) => e.currentTarget.focus()}
        >
          <div className="flex gap-4 py-2">
            {usersStatsData.map((user) => (
              <div key={user.id} className="flex-shrink-0 w-[90%] snap-start">
                <UserCard data={user} />
              </div>
            ))}
            <div className="w-4 flex-shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
