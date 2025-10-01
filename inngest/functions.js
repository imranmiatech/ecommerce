import { inngest } from "./client";
import prisma from "@/lib/prisma";
// export const helloWorld = inngest.createFunction(
//   { id: "hello-world" },
//   { event: "test/hello.world" },
//   async ({ event, step }) => {
//     await step.sleep("wait-a-moment", "1s");
//     return { message: `Hello ${event.data.email}!` };
//   },
// );

export const syncUserCreation = inngest.createFunction(
    {id: 'sync-user-create'},
    {event: 'clerk/user.created'},
    async({event}) =>{
        const {data} = event
        await prisma.user.create({
            data: {
                id: data.id,
                email: data.email_addresses[0].email_addresses,
                name: `${data.first_name} ${data.first_name} ${data.last_name}`,
                image: data.image_url,
            }
        })
    }
)

export const syncUserUpdation = inngest.createFunction(
      {id: 'sync-user-update'},
    {event: 'clerk/user.updated'},
    async({event}) =>{
        const {data} = event
        await prisma.user.update({
            where: { id: data.id },
             data: {
                email: data.email_addresses[0].email_addresses,
                name: `${data.first_name} ${data.first_name} ${data.last_name}`,
                image: data.image_url,
            }
            
        })
    }
)

export const syncUserDeletion = inngest.createFunction(
      {id: 'sync-user-delete'},
    {event: 'clerk/user.deleted'},
    async({event}) =>{
        const {data} = event
        await prisma.user.delete({
            where: { id: data.id }
            
            
        })
    }
)