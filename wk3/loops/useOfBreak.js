/**
 * Use case 3: Use of break statement
 * @scenario:
 * Switch to a specific window
 * 
 */

let windows = ["Google", "Amazon", "Youtube"]
for (let i=0; i<windows.length; i++) {
    let window = windows[i]
    if (window === "Amazon") {
        // write code to switch to this window
        console.log(`Switching to ${window} window`);
        break;
    }   
    console.log(window); 
}