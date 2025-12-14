import {Hono} from "hono"
import { db } from "../db/client"
import { employeesHierarchy } from "../db/schema"
import { eq } from "drizzle-orm";
import { createEmployeeSchema, updateEmployeeSchema } from "../validations/employeeHierarchy";
import { zValidator } from "@hono/zod-validator";

const router=new Hono()

//get all
router.get("/",async (c)=>{
    const all =await db.select().from(employeesHierarchy)
    return c.json(all)
});
//create employee
router.post('/',zValidator('json',createEmployeeSchema),async (c)=>{
    
        const body= await c.req.valid('json');

        console.log('creating hierarchy',body)
     const [employee]=await db.insert(employeesHierarchy).values({
            name: body.name,
            description: body.description,
            parentId: body.parentId || null,
            createdAt: new Date(),
            updatedAt: new Date()
        }).returning();
        return c.json({success:true,data:employee},201)
    
})

router.patch("/:id",zValidator('json',updateEmployeeSchema),
   async (c)=>{
     const id= c.req.param("id");
    const body= c.req.valid('json'); 
   
   
    const [hierarchy]=await db.select().from(employeesHierarchy).where(
        eq(employeesHierarchy.id,id)
    )
    

    //updating
    const [updated]=await db.update(employeesHierarchy).set({
        name:body.name,
        description:body.description,
        parentId:body.parentId,
        updatedAt:new Date(),
    }).where(
        eq(employeesHierarchy.id,id)).returning();
        return c.json({ success:true, data:updated })
});

router.delete('/:id',async (c)=>{
    try{
        const id=await c.req.param('id');
        console.log(id)
        const [employee]=await db.select().from(employeesHierarchy).where(
            eq(employeesHierarchy.id,id)
        );
        if(!employee){
            return c.json({error:'employee not found'})
        }

        const [deleteEmployee]=(await db.delete(employeesHierarchy).
         where(eq(employeesHierarchy.id,id)).returning());

         return c.json({success:true,
            message:"Hierarchy Deleted Successfully",
            data:deleteEmployee
         })
       
    }catch(error:any){
        console.error('Delete error',error.message)
        return c.json({ error: 'Failed to delete employee', details: error.message }, 500);
    }
})
export default router;