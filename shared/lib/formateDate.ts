export const formateDate = (fullDate: string) => {
  const date = new Date(fullDate);

  const formattedDate = date
    .toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
    })
    .split(' ')
    .reverse()
    .join(' ');

  return formattedDate;
};
