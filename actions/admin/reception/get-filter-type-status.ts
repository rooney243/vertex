export const getFilterTypeStatus=async(type :string, statusSmal:string)=>{

const statusCap=statusSmal?.toUpperCase()


let    wheree={
        targetType: type,
        status:{in:[ "REJECTED" , "APPROVED" , "PENDING"]}    
      }


 if(statusCap === "ARCHIVED" || statusCap==='PENDING') {
   wheree =
  statusCap === "ARCHIVED"
    ? {
        targetType: type,
        status: {
          in: [ "REJECTED","APPROVED"],
        },
      }
    : {
        targetType: type,
        status:{in:["PENDING"]},
      };
}




return wheree
}