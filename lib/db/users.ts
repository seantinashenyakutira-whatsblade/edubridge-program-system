// In-memory user storage (temporary - will be replaced with database)
export const usersDb: Map<string, any> = new Map()

export function addUser(email: string, user: any) {
  usersDb.set(email, user)
  if (user.eduBridgeId) {
    usersDb.set(user.eduBridgeId, user)
  }
}

export function findUserByEmail(email: string) {
  return usersDb.get(email)
}

export function findUserByEduBridgeId(eduBridgeId: string) {
  return usersDb.get(eduBridgeId)
}

export function userExists(email: string) {
  return usersDb.has(email)
}
