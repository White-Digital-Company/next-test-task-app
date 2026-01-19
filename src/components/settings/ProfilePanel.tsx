import { CircularProgress } from "../ui/circularProgress";
import { AvatarFallback, AvatarImage, Avatar } from "../ui/avatar";
import { Button } from "../ui/button";
const completion = 75;

export function ProfilePanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between bg-white p-6 h-full">
      <div>
        <p className="font-medium text-xl mb-1">My Profile</p>
        <div className="text-sm text-green-500 mb-8">
          {completion}% completed your profile
        </div>
        <div className="flex flex-col items-center gap-4">
          <CircularProgress value={completion} size={96}>
            <Avatar className="h-20 w-20">
              <AvatarImage src="/avatar.jpg" />
              <AvatarFallback className="bg-gray-300"></AvatarFallback>
            </Avatar>
          </CircularProgress>

          <div className="text-center">
            <p className="font-medium mb-2">User R.</p>
            <p className="text-sm text-muted-foreground">
              Developer at White Digital
            </p>
          </div>
        </div>
      </div>
      <Button className="bg-[#D23D3D] px-10 text-xs">Logout</Button>
    </div>
  );
}
