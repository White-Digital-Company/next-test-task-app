export const getDate = () => {
  const today = new Date();

  const dayPart = today.toLocaleDateString('en-US', { weekday: 'long' });

  const day = today.getDate();
  const month = today.toLocaleDateString('en-US', { month: 'long' });
  const year = today.getFullYear();

  const datePart = `${day} ${month} ${year}`;

  return {
    dayPart,
    datePart,
  };
};
