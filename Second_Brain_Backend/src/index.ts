import express, { request } from "express"
import mongoose from "mongoose"
import jwt from "jsonwebtoken"
import z from "zod"
import bcrypt from "bcrypt"
import { ContentModel, LinkModel, UserModel } from "./db.js"
import { JWT_PASSWORD } from "./config.js"
import { userMiddleware } from "./middleware.js"
import { randomLink } from "./utils.js"
import cors from "cors"

declare global {
    namespace Express {
        export interface Request {
            userId?: string;
        }
    }
}

const app = express()
app.use(express.json())
app.use(cors())

app.post("/api/v1/signup",async (req, res) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
    const requirebody = z.object({
        username: z.string().min(3).max(100),
        password: z.string().regex(passwordRegex),
    })

    const parsedDatawithsuccess = requirebody.safeParse(req.body)

    if (!parsedDatawithsuccess.success){
        res.status(400).json({
            message: "Password must include an uppercase letter, lowercase letter, number.",
            error: parsedDatawithsuccess.error.name
        })
        return
    }


    const {username, password} = req.body
    const hashedpassword = await bcrypt.hash(password, 5)

try {
    await UserModel.create({
    username: username,
    password: hashedpassword
})

res.json({
    message: "User signed up"
})
} catch (error) {
    res.status(409).json({
        message: "User already exists"
    })
    
}

})

app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

      const existingUser = await UserModel
  .findOne({ username })
  .select("+password");

    if (!existingUser) {
         res.status(403).json({
            message: "User does not exist"
        })
        return
    } 

    const passwordMatch = await bcrypt.compare(password, existingUser.password)

    if (passwordMatch) {
            const token = jwt.sign({
            id: existingUser._id
        }, JWT_PASSWORD)
        res.json({
            token
        }) 
    } else {
         res.status(403).json({
            message: "Invaild password"
        })
        return
    }
})

app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const title = req.body.title;
    const type = req.body.type;
    const link = req.body.link;
     await ContentModel.create({
        title: title,
        type: type,
        link: link,
        userId: new mongoose.Types.ObjectId(req.userId),
        tags: [] as mongoose.Types.ObjectId[]
})
return res.json({
    message: "Content Added"
})
})

app.get("/api/v1/content",userMiddleware, async (req, res) => {

const userId = req.userId;

const content = await ContentModel.find({
    userId: new mongoose.Types.ObjectId(req.userId)
}).populate("userId", "username") as any
res.json({
    content
})
    
})

app.delete("/api/v1/content", userMiddleware, async (req, res) => {
    const contentId = req.body.contentId;

    await ContentModel.deleteOne({
        _id: contentId,
        userId: new mongoose.Types.ObjectId(req.userId)
    })
    res.json({
        message: "Deleted"
    })
})

app.post("/api/v1/brain/share",userMiddleware, async (req, res) => {
    const share = req.body.share

    if(share) {

        const existingUser = await LinkModel.findOne({
            userId: new mongoose.Types.ObjectId(req.userId) 
        })

        if (existingUser) {
            res.json({
                hash: existingUser.hash
            })
            return
        }

        const hash= randomLink(10)

        await LinkModel.create({
            userId: new mongoose.Types.ObjectId(req.userId),
            hash: hash
        })
        res.json({
            message: hash
        })
    } else {

        await LinkModel.deleteOne({
            userId: new mongoose.Types.ObjectId(req.userId)
        })

        res.json({
            message: "Removed link"
        })
    }
})

app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink

    const link = await LinkModel.findOne({
        hash
    })

    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input"
        })
        return
    }

    const content = await ContentModel.find({
        userId: link.userId
    })

    const user = await UserModel.findOne({
        _id: link.userId
    })

    if (!user) {
        res.status(411).json({
            message: "User not found"
        })
        return
    }

    res.json({
        username: user.username,
        content: content
    })
})


app.listen(3000);