export function generateVerificationCode(){
    return Math.floor(10000 + Math.random() *900000).toString()
}