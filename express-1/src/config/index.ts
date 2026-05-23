
import dotenv from "dotenv"
import path from "node:path"

dotenv.config({
    path: path.join(process.cwd(),".env")
})


export const config={
    connection_string: process.env.connectionString,
    port:process.env.port,
    secret:process.env.JWT_SECRET as string,
    refresh_secret:process.env.JWT_REFRESH as string
}