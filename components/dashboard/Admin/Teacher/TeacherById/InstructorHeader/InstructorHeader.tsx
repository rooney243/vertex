import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import HeaderActions from "./HeaderActions";
import { formatDateInTimezone } from "@/lib/formatedDateInTimezone";


interface InstructorHeaderPropsType{
instructor:{
  image:string
  name:string
  email:string
  accountStatus:"ACTIVE" |"DISABLE"
  cvFile:string
  createdAt:Date
  aprrovalDate:Date


}

timezone:string |null
}
export default function InstructorHeader({ instructor ,timezone }:InstructorHeaderPropsType) {

  
  return (
    <div className="space-y-3">

      {/* TOP ROW */}
      <div className="flex items-start justify-between gap-4">

        {/* LEFT: IDENTITY */}
        <div className="flex items-start gap-3">

            <Avatar>
                <AvatarImage src={instructor?.image} alt="@shadcn" />
                <AvatarFallback>{instructor?.name[0]}</AvatarFallback>
                <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                {/* you have to study the case of being online or not */}
            </Avatar>
          <div>
            <h1 className="text-lg font-semibold leading-none">
              {instructor?.name}
            </h1>

            <p className="text-xs text-muted-foreground mt-1">
              {instructor?.email}
            </p>
          </div>

          <Badge variant="secondary" className={`text-[10px] ${instructor?.accountStatus==='ACTIVE'?'bg-green-500 text-white' :''}`}>
            {instructor?.accountStatus}
          </Badge>

        </div>

        {/* RIGHT: ACTIONS */}
       <HeaderActions cvFile={instructor?.cvFile} accountStatus={instructor?.accountStatus} />
      </div>

      <Separator />

      {/* META ROW */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">

        <div className="flex items-center gap-3">

          <span>
            Created:{" "}
            <span className="text-foreground">
              {formatDateInTimezone(instructor?.createdAt,timezone)}
            </span>
          </span>

          {instructor?.aprrovalDate && (
            <span>
              Approved:{" "}
              <span className="text-foreground">
                {formatDateInTimezone(instructor?.aprrovalDate,timezone)}
              </span>
            </span>
          )}

        </div>

      </div>

    </div>
  );
}