'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import MaintenanceSetting from './MaintenanceSetting'
import { toast } from 'sonner'
import { editMaintenance } from '@/actions/admin/settings/maintenance/edit-maintenance'
import { formatDateTimeLocal } from '@/lib/formatDateTimeLocal'

interface maintenancePropsType{
  initialData:{
    id:string
    enabled:boolean,
    message:string,
    endTime:Date | null
    
  }|null
}
const Maintenance = ({ initialData }:maintenancePropsType) => {
  const [editing, setEditing] = useState<string | null>(null)

  const [enabled, setEnabled] = useState(initialData?.enabled ?? false)
  const [message, setMessage] = useState(initialData?.message ?? '')

  const [endTime, setEndTime] = useState(
    initialData?.endTime
      ?formatDateTimeLocal(initialData.endTime)
      : ''
  )

  const handleSave = async () => {
    const result = await editMaintenance({
      id: initialData?.id ?? '' , 
      enabled,
      message,
      endTime: new Date(endTime) ,
    })

    if (result.status) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="w-full p-6 max-w-5xl space-y-6">

        <div>
      <h1 className="text-2xl font-semibold">Maintenance</h1>
      <p className="text-sm text-muted-foreground">
        Manage platform maintenance mode and related settings.
      </p>
    </div>
    
      <MaintenanceSetting
        title="Maintenance Mode"
        description="Temporarily disable access for regular users."
        value={enabled ? 'Enabled' : 'Disabled'}
        editing={editing === 'enabled'}
        input={
          <Switch
            checked={enabled}
            onCheckedChange={setEnabled}
          />
        }
        onEdit={() => setEditing('enabled')}
        onDone={() => setEditing(null)}
      />

      <MaintenanceSetting
        title="Maintenance Message"
        description="Message shown to users during maintenance."
        value={message}
        editing={editing === 'message'}
        input={
          <Input
            value={message }
            onChange={(e) => setMessage(e.target.value)}
            className="w-80"
          />
        }
        onEdit={() => setEditing('message')}
        onDone={() => setEditing(null)}
      />

      <MaintenanceSetting
        title="Maintenance End Time"
        description="Optional expected maintenance end time."
        value={
          endTime
            ? new Date(endTime).toLocaleString()
            : 'Not scheduled'
        }
        editing={editing === 'endTime'}
        input={
          <Input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        }
        onEdit={() => setEditing('endTime')}
        onDone={() => setEditing(null)}
      />

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          Save Changes
        </Button>
      </div>
    </div>
  )
}

export default Maintenance