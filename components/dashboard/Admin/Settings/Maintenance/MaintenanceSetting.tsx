import React from 'react'
import { Button } from '@/components/ui/button'

interface MaintenanceSettingProps {
  title: string
  description: string
  value: React.ReactNode
  editing: boolean
  input: React.ReactNode
  onEdit: () => void
  onDone: () => void
}

const MaintenanceSetting = ({
  title,
  description,
  value,
  editing,
  input,
  onEdit,
  onDone,
}: MaintenanceSettingProps) => {
  return (
    <div className="flex items-center justify-between border-b pb-6">
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="flex items-center gap-4">
        {editing ? (
          <>
            {input}

            <Button variant="outline" size="sm" onClick={onDone}>
              Done
            </Button>
          </>
        ) : (
          <>
            <span className="text-sm text-muted-foreground">{value}</span>

            <Button variant="outline" size="sm" onClick={onEdit}>
              Edit
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

export default MaintenanceSetting