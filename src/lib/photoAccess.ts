// 默认密码为 202608。这里只保存摘要，不在前端代码中保存明文密码。
// 修改方式见 README 的「受限照片」章节。
export const PHOTO_PASSWORD_MAX_LENGTH = 6
const PHOTO_PASSWORD_SHA256 = '955c637e5396ba070e1de2b40aff5ba53ea3b917c4a76e81b42df164fe5e34c1'

async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)

  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

export async function verifyPhotoPassword(password: string) {
  return (await sha256(password)) === PHOTO_PASSWORD_SHA256
}
