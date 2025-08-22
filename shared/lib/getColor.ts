export const getColor = (value: number) => {
  if (value <= 25) return 'red';
  if (value <= 50) return 'orange';
  if (value <= 75) return '#ecc94b';
  
  return 'green';
};
