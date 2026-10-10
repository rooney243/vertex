export default function InstructorInfo({
  bio,
  specialization,
  courseCount,
}: {
    bio:string,
    specialization:string | null,
    courseCount:number
}) {
  return (
    <div className="grid grid-cols-3 gap-2 text-sm">

      {/* BIO */}
      <div className="col-span-2 border rounded p-2">
        <p className="text-xs text-muted-foreground">Bio</p>
        <p>{bio}</p>
      </div>

      {/* COURSES */}
      <div className="border rounded p-2 text-center">
        <p className="text-xs text-muted-foreground">Courses</p>
        <p className="text-lg font-bold">{courseCount}</p>
      </div>

      {/* SPECIALIZATION */}
      <div className="col-span-3 border rounded p-2">
        <p className="text-xs text-muted-foreground">Specialization</p>
        <p>{specialization || "N/A"}</p>
      </div>

    </div>
  );
}