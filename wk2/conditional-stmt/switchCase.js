/**
 * Switch Case
 * 
 * 
 */

let browser = "chrome"

switch (browser) {
    case "chrome":
        console.log('Launch the chrome browser')
        break
    case "firefox":
        console.log('Launch the firefox browser')
        break
    case "edge":
        console.log('Launch the edge browser')
        break
    default:
        console.log('No valid browser: ${browser} is provided')
}
