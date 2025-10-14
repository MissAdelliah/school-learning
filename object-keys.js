const userSubmission = {
username: 'TestUser',
// The 'email' field is missing!
password: 'password123',
};

const requiredFields = ['username', 'email', 'password'];
const submittedKeys = Object.keys(userSubmission);

requiredFields.forEach((field) => {
if (!submittedKeys.includes(field)) {
console.log('Error: Missing required field -', field);
}
});