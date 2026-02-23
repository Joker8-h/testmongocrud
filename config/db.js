//conetcarnos con mongo
import mongoose from 'mongoose'
import 'dotenv/config'

const conectarDB = async () => {
    const dbURI = process.env.NODE_ENV === 'test'
        ? process.env.MONGODB_URI_TEST
        : process.env.MONGODB_URI

    await mongoose.connect(dbURI)
        .then(() => {
            if (process.env.NODE_ENV !== 'test') {
                console.log('MongoDB conectado')
            }
        })
        .catch(err => {
            if (process.env.NODE_ENV === 'test') {
                console.error('Error conectando a MongoDB TEST:', err.message)
            } else {
                console.error('Error conectando a MongoDB:', err)
            }
        })
}


export default conectarDB