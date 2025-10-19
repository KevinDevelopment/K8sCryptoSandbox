import { createHash, createHmac, createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

export class Hasher {
    encryptHmac(data, key) {
        return createHmac('sha512', key).update(data).digest('hex')
    }

    encryptHash(data) {
        return createHash('sha512').update(data).digest('hex')
    }

    aesEncrypt(key, data) {
        const iv = randomBytes(16)
        const cipher = createCipheriv('aes-256-ccm', Buffer.from(key), iv)
        let encrypted = Buffer.concat([
            cipher.update(data),
            cipher.final()
        ])

        return {
            encrypted: encrypted.toString('hex'),
            iv: iv.toString('hex')
        }
    }

    aesDecrypt(key, iv, encrypted) {
        const decipher = createDecipheriv('aes-256-ccm', Buffer.from(key), Buffer.from(iv, 'hex'))
        let deciphered = Buffer.concat([
            decipher.update(Buffer.from(encrypted, 'hex')),
            decipher.final()
        ])

        return deciphered.toString('utf-8')
    }
}