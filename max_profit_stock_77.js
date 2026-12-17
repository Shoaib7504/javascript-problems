// Find the maximum profit from buying and selling a stock once, given daily prices
const maxProfit = (prices) => {
    let minPrice = prices[0];
    let bestProfit = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        } else if (prices[i] - minPrice > bestProfit) {
            bestProfit = prices[i] - minPrice;
        }
    }

    return console.log(`Max profit for prices [${prices}]: ${bestProfit}`);
}

maxProfit([7, 1, 5, 3, 6, 4]);
maxProfit([7, 6, 4, 3, 1]);
maxProfit([2, 4, 1, 7]);
maxProfit([3, 3, 3]);
