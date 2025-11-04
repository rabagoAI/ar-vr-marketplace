export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const validatePrice = (price) => {
  const num = parseFloat(price)
  return !isNaN(num) && num > 0
}

export const validateFileName = (fileName) => {
  const validExtensions = ['.glb', '.gltf']
  return validExtensions.some(ext => fileName.toLowerCase().endsWith(ext))
}

export const validateFileSize = (fileSize, maxSizeMB = 100) => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return fileSize <= maxSizeBytes
}

export const validateURL = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}
