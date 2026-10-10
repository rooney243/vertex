export const formatDateInTimezone = (
  date: Date | string,
  timezone: string | null
) => {

  
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone ?? '',
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(date))
}