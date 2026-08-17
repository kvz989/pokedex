export function cleanInput(input: string): string[] {
    const outputArr: string[] = input.trim().split(/\s+/);
    for (let element of outputArr) {
        element = element.toLowerCase();
    }
    return outputArr;
}
