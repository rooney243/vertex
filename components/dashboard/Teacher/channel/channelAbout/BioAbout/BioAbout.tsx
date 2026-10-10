import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import FormBio from "./FormBio"

interface bioAboutPropsType{

instructor:{
  id:string
  bio:string
  specialization:string | null
}

}
const BioAbout = ({instructor}:bioAboutPropsType) => {


  return (
    
    <Card className=' basis-1/2 ring-0 shadow-none'>
      <CardHeader className="flex items-center justify-between ">
  <CardTitle className="text-md font-medium">Profile Information</CardTitle>
  <CardAction className="hover:bg-slate-100 p-2 rounded-full ">
     <FormBio instructor={instructor} /> 
  </CardAction>
</CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-1">
            <p className="text-sm font-medium">Bio</p>
            <p className="text-sm text-muted-foreground">{instructor?.bio}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium">Specialization</p>
            <p className="text-sm text-muted-foreground">{instructor?.specialization}</p>
          </div>
        </CardContent>

    </Card>
  )
}

export default BioAbout