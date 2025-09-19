export const formatNumberWithSpaces = (value: number) =>
    value.toLocaleString("en-US").replace(/,/g, " ");
