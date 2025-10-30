
const sum = (...(args)) => {
    console.log(args);
    let arr = [];
    let sum = 0;
    args.forEach(
        (ele) => {
            console.log(ele);
            sum += ele;

            
        }
    )
    return sum;
    
}
const output=Sum(1, 2, 3, 4, 5, 6, 7, 8, 89, 90, 12);
console.log(output);
