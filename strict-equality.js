const userRole = 'admin';
const visitorRole = 'visitor';

const canAccessAdminPanel = userRole === 'admin';
console.log('Can User access panel?', canAccessAdminPanel); // Output: true

const canVisitorAccessAdminPanel = visitorRole === 'admin';
console.log('Can Visitor access panel?', canVisitorAccessAdminPanel); // Output: false