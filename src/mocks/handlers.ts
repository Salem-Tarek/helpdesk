// const modules = import.meta.glob('../app/(dashboard)/(modules)/tickets/_mock/handler', { eager: true });
// console.log("modulesssssss")
// console.log(modules)
import { handlers as ticketHandlers } from '@/app/(dashboard)/(modules)/tickets/_mock/handler'
import { handlers as customerHandlers } from '@/app/(dashboard)/(modules)/customers/_mock/handler'
export const handlers = [
    ...ticketHandlers,
    ...customerHandlers
]
