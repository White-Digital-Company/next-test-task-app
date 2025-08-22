import { fakeUsers } from '../constants/fakeUsers';

export const getFakeUser = () => {
  const randomIndex = Math.floor(Math.random() * fakeUsers.length);

  return fakeUsers[randomIndex];
};
