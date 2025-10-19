import Express from "express";
import { Hasher } from "./hasher.js";
const app = new Express()
const hasher = new Hasher()

class CreateHandler {
    static execute(algorithm) {
        return async (req, res) => {
            const { key, iv, decrypt } = req.query
            const { data } = req.params

            if (algorithm === 'aes') {
                if (!key) return res.status(400).json({ error: 'key is missing' })
                if (key.length !== 32) return res.status(400).json({ error: 'key should be 32 chars long' })
                if (!!decrypt && !iv) return res.status(400).json({ error: 'IV is missing' })
                if (!!decrypt && iv) return res.status(200).json({ response: hasher.aesDecrypt(key, iv, data) })
                return res.json(hasher.aesEncrypt(key, data))
            }

            if (key) return res.json({ hash: hasher.encryptHmac(data, key) })
            return res.json({ hash: hasher.encryptHash(data) })
        }
    }

    static healthyServer() {
        return async (req, res) => {
            return res.json({ response: 'ealthy server' })
        }
    }
}

app.get('/hash/:data', CreateHandler.execute('sha512'))
app.get('/aes/:data', CreateHandler.execute('aes'))
app.get('/', CreateHandler.healthyServer())

const PORT = process.env.port || 4567
app.listen(PORT, () => console.log(`Server ready on port ${PORT}`))