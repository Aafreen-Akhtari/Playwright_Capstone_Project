
import users from '../testdata/users.json';


export type UserData = typeof users.newUserTemplate & { email: string };


export function generateUniqueEmail(): string {
  const timePart = Date.now();                       
  const randomPart = Math.floor(Math.random() * 10000); 
  return `qa_user_${timePart}_${randomPart}@example.com`;
}


export function createNewUser(): UserData {
  return { ...users.newUserTemplate, email: generateUniqueEmail() };
}
