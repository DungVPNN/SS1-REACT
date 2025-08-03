function kiemTraChanLe(so) {
    if (typeof so !== "number" || isNaN(so)) {
        return "Không phải số";
    }
    if (!Number.isInteger(so)) {
        return "Không phải số nguyên";
    }
    return so % 2 === 0 ? `${so} là số chẵn` : `${so} là số lẻ`;
}

console.log(kiemTraChanLe(4));    
console.log(kiemTraChanLe(7));    
console.log(kiemTraChanLe("abc")); 
console.log(kiemTraChanLe(3.5));   