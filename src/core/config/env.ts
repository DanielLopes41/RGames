interface EnvVars {
  JWT_SECRET: string
  CLOUDINARY_CLOUD_NAME: string
  CLOUDINARY_API_KEY: string
  CLOUDINARY_API_SECRET: string
}

function getEnvVar(key: keyof EnvVars): string {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Env var ${key} is not defined`)
  }
  return value
}

export const env: EnvVars = {
  JWT_SECRET: getEnvVar('JWT_SECRET'),
  CLOUDINARY_CLOUD_NAME: getEnvVar('CLOUDINARY_CLOUD_NAME'),
  CLOUDINARY_API_KEY: getEnvVar('CLOUDINARY_API_KEY'),
  CLOUDINARY_API_SECRET: getEnvVar('CLOUDINARY_API_SECRET'),
}
