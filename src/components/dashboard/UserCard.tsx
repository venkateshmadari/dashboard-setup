import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserStat } from "@/types/stats-types";

const UserCard = ({ data }: { data: UserStat }) => {
  return (
    <Card className="dark:bg-black rounded-3xl">
      <CardHeader>{data?.icon}</CardHeader>
      <CardContent className="space-y-1.5 -mt-2">
        <h1 className="text-2xl ">{data.count}</h1>
        <p className="text-muted-foreground">{data.title}</p>
      </CardContent>
    </Card>
  );
};

export default UserCard;
