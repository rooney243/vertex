import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


interface selectDemoPropsType{
  data:{
    title:string
    sectionId:string
  }[]
onSelect:React.Dispatch<React.SetStateAction<string>>
}
export function SelectDemo({data , onSelect}:selectDemoPropsType) {
  return (
    <Select
    onValueChange={(value) => onSelect(value)}
    // defaultValue={`${data[0].sectionId}`}
    >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a section" />
      </SelectTrigger>
      <SelectContent >
        <SelectGroup >
          <SelectLabel>Sections</SelectLabel>
         {data?.map((i,index)=>{return (
            <SelectItem value={i.sectionId} key={index}>{i.title}</SelectItem>
         )
         })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
