export const getKeyByValue = (obj, value) => {
  return Object.keys(obj).find((key) => obj[key].includes(value));
};