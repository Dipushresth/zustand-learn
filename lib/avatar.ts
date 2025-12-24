// lib/avatar.ts
export const avatarColors = [
  "bg-red-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-orange-500",
]

export const getAvatarColor = (name?: string) => {
  if (!name) return avatarColors[0]
  const index = name.length % avatarColors.length
  return avatarColors[index]
}
