import { handlers as ticketHandlers } from '@/app/(dashboard)/(modules)/tickets/_mock/handler'
import { handlers as customerHandlers } from '@/app/(dashboard)/(modules)/customers/_mock/handler'
import { handlers as agentHandlers } from '@/app/(dashboard)/(modules)/agents/_mock/handler'
import { handlers as teamHandlers } from '@/app/(dashboard)/(modules)/teams/_mock/handler'

export const handlers = [
    ...ticketHandlers,
    ...customerHandlers,
    ...agentHandlers,
    ...teamHandlers,
]
