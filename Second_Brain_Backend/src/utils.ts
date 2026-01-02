export function randomLink(len: number) {
    let options = "aldshglkjbs32tkjb342563462"
    let length = options.length

    let ans = ""

    for (let i = 0; i<len; i++) {
        ans += options[Math.floor((Math.random() * length))]
    }

    return ans;
}